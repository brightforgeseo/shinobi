// Rules agreed after the December 2026 content audit. These read the content
// modules directly, so a page that breaks a rule fails before it is built.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import './ts-hooks.mjs';
const { default: removed } = await import('../netlify/redirect-map.js');
const { redirectBlock } = await import('./sync-redirects.mjs');
const { buildNoteList } = await import('./sync-note-list.mjs');
const { expected: livePaths } = await import('./technical-inventory.mjs');
const { industryPages } = await import('../src/content/industries/index.ts');
const { fieldNotes } = await import('../src/content/notes/index.ts');
const { developmentPage } = await import('../src/content/development.ts');
const { servicePages, visibleServiceFaqs } = await import('../src/lib/service-pages.ts');
const { noteList } = await import('../src/lib/note-list.ts');
const { parseArticle, inlineSegments } = await import('../src/lib/blog-markdown.ts');

const root = new URL('..', import.meta.url).pathname;
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const walk = (dir) => fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((entry) =>
  entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]);
const sources = [...walk('src/content'), ...walk('src/routes'), ...walk('src/components'), 'src/lib/site-data.ts', 'src/lib/service-pages.ts', 'src/lib/note-list.ts']
  .filter((file) => /\.tsx?$/.test(file) && !file.includes('routeTree'));

const notes = fieldNotes.map((note) => ({ ...note, article: parseArticle(note.markdown) }));
const metas = [
  ...industryPages.map((p) => ({ path: `/industries/${p.slug}`, title: p.title, description: p.description })),
  ...servicePages.map((p) => ({ path: `/seo-services/${p.slug}`, title: p.seoTitle, description: p.metaDescription })),
  ...notes.map((n) => ({ path: `/blog/${n.slug}`, title: n.article.metaTitle, description: n.article.metaDescription })),
  { path: '/development', title: developmentPage.title, description: developmentPage.description },
  // Hubs and standalone pages keep their metadata in the route file.
  ...['index.tsx', 'about.tsx', 'contact.tsx', 'cases/index.tsx', 'blog/index.tsx', 'industries/index.tsx', 'seo-services/index.tsx'].map((file) => {
    const text = read(`src/routes/${file}`);
    return { path: file, title: text.match(/title: "([^"]+)"/)[1], description: text.match(/content:\s*"([^"]+)"/)[1] };
  }),
];

test('every page has a 50 to 60 character title and a 150 to 160 character description, all unique', () => {
  for (const meta of metas) {
    assert.ok(meta.title.length >= 50 && meta.title.length <= 60, `${meta.path} title is ${meta.title.length}: ${meta.title}`);
    assert.ok(meta.description.length >= 150 && meta.description.length <= 160, `${meta.path} description is ${meta.description.length}`);
  }
  assert.equal(new Set(metas.map((m) => m.title)).size, metas.length, 'duplicate title');
  assert.equal(new Set(metas.map((m) => m.description)).size, metas.length, 'duplicate description');
});

test('no title targets the Philippines or generic agency searches', () => {
  for (const meta of metas) assert.doesNotMatch(meta.title, /Philippines|SEO Agency|SEO Company/i, meta.path);
});

test('no dash is used as punctuation and no page claims a reviewer', () => {
  for (const file of sources) {
    const text = read(file).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    assert.doesNotMatch(text, /[–—]/, `${file} contains an en or em dash`);
    assert.doesNotMatch(text, /\s\.\s[a-z]/, `${file} has a stray " . "`);
    assert.doesNotMatch(text, /Reviewed by/i, `${file} claims a reviewer`);
    assert.doesNotMatch(text, /netlify\.app/, `${file} links to the Netlify host`);
  }
});

test('removed URLs redirect once, to a live page', () => {
  const live = new Set(livePaths);
  for (const [from, to] of Object.entries(removed)) {
    assert.ok(!live.has(from), `${from} is live and also redirected`);
    assert.ok(live.has(to), `${from} redirects to ${to}, which is not a live page`);
    assert.ok(!(to in removed), `${from} redirects to ${to}, which redirects again`);
  }
  assert.ok(read('netlify.toml').includes(redirectBlock()), 'netlify.toml is stale: run node scripts/sync-redirects.mjs');
});

function linksIn(text) {
  return inlineSegments(text).filter((segment) => segment.href).map((segment) => segment.href);
}
function strings(value) {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings);
  return [];
}

test('every internal link in page copy points at a live page', () => {
  const live = new Set(livePaths);
  const all = [
    ...industryPages.flatMap((p) => strings(p).map((s) => [`/industries/${p.slug}`, s])),
    ...servicePages.flatMap((p) => strings(p).map((s) => [`/seo-services/${p.slug}`, s])),
    ...strings(developmentPage).map((s) => ['/development', s]),
    ...notes.flatMap((n) => [n.markdown, ...n.seeAlso.map((l) => `[x](${l.href})`)].map((s) => [`/blog/${n.slug}`, s])),
  ];
  let internal = 0;
  for (const [page, text] of all) {
    for (const href of linksIn(text)) {
      if (!href.startsWith('/')) continue;
      internal += 1;
      assert.ok(live.has(href.split('#')[0]), `${page} links to ${href}, which is not a live page`);
    }
    assert.doesNotMatch(text, /\]\(\s*(?!https:\/\/|\/)/, `${page} has a link the renderer will not turn into an anchor`);
  }
  assert.ok(internal > 40, `only ${internal} internal links found in copy`);
});

test('industry pages are written per sector, not from one template', () => {
  assert.equal(industryPages.length, 9);
  const headings = industryPages.flatMap((p) => p.sections.map((s) => s.heading));
  assert.equal(new Set(headings).size, headings.length, 'a section heading is repeated across industry pages');
  const shapes = new Set(industryPages.map((p) => p.sections.map((s) => s.kind).join('>')));
  assert.ok(shapes.size >= 7, `only ${shapes.size} distinct page structures`);
  for (const page of industryPages) {
    assert.ok(page.sections.length >= 3, page.slug);
    for (const slug of page.relatedNotes) assert.ok(fieldNotes.some((n) => n.slug === slug), `${page.slug}: unknown note ${slug}`);
    for (const slug of page.relatedServices) assert.ok(servicePages.some((s) => s.slug === slug), `${page.slug}: unknown service ${slug}`);
    for (const section of page.sections) if (section.kind === 'table') for (const row of section.rows) assert.equal(row.length, section.columns.length, `${page.slug}: ragged table`);
  }
});

test('service FAQs are unique to each page', () => {
  const questions = servicePages.flatMap((p) => visibleServiceFaqs(p).map((f) => f.q));
  assert.equal(new Set(questions).size, questions.length);
  for (const page of servicePages) assert.ok(visibleServiceFaqs(page).length <= 4);
});

test('field notes carry real dates, render every heading and match the generated list', () => {
  assert.deepEqual(noteList, buildNoteList(), 'note-list.ts is stale: run node scripts/sync-note-list.mjs');
  for (const note of notes) {
    assert.match(note.published, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(note.updated, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(note.updated >= note.published);
    const blocks = [...note.article.introduction, ...note.article.sections.flatMap((s) => s.blocks)];
    for (const block of blocks) for (const text of block.kind === 'list' ? block.items : [block.text]) {
      assert.doesNotMatch(text, /^#|\n#/, `${note.slug}: raw Markdown heading inside a paragraph`);
    }
    assert.ok(note.article.sections.length >= 3, note.slug);
    for (const slug of note.related) assert.ok(fieldNotes.some((n) => n.slug === slug && slug !== note.slug), `${note.slug}: bad related ${slug}`);
  }
});

test('a heading with no blank line around it still renders as a heading', () => {
  const parsed = parseArticle('# Title\n\nIntro.\n## Squashed Heading\nBody text.\n\nMeta title: T\n\nMeta description: D\n');
  assert.deepEqual(parsed.sections.map((s) => s.heading), ['Squashed Heading']);
  assert.deepEqual(parsed.introduction, [{ kind: 'paragraph', text: 'Intro.' }]);
  assert.deepEqual(parsed.sections[0].blocks, [{ kind: 'paragraph', text: 'Body text.' }]);
});

test('only attributed testimonials are published, and proof lives in one file', () => {
  const proof = read('src/content/proof-and-people.ts');
  assert.match(proof, /export const creativeCases: CreativeCase\[\] = \[\];/);
  const home = read('src/components/home/HomePage.tsx');
  assert.match(home, /testimonials\.filter\(\(q\) => q\.published\)/);
  assert.doesNotMatch(read('src/lib/site-data.ts'), /export const quotes|Operations lead|Growth lead/);
});

test('the hero video is not requested until the page has loaded', () => {
  const home = read('src/components/home/HomePage.tsx');
  assert.match(home, /preload="none"/);
  assert.doesNotMatch(home, /autoPlay/);
  assert.doesNotMatch(home, /<source/);
  assert.match(home, /poster=\{media\.heroPoster\}/);
  assert.match(home, /addEventListener\("load", start/);
});
