// Check the generated HTML. Other sites stay out of the build, so a deployment
// never depends on them being reachable.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { parse } from 'parse5';
import { site } from './url.mjs';

const anchors = new Map();
const headings = new Map();
const links = [];
const problems = new Set();
const text = (node) => node.value ?? (node.childNodes ?? []).map(text).join('');

function inspect(node, page) {
  const attrs = Object.fromEntries((node.attrs ?? []).map(({ name, value }) => [name, value]));
  const level = /^h([1-6])$/.exec(node.tagName ?? '')?.[1];
  if (level) headings.get(page).push([Number(level), text(node).trim()]);
  if (node.tagName === 'img' && attrs.alt === undefined) problems.add(page + ' has an image without alt');
  if (attrs.property === 'og:image' || attrs.name === 'twitter:image') links.push([page, attrs.content]);
  if (attrs.id) {
    if (anchors.get(page).has(attrs.id)) problems.add(page + ' repeats the id ' + attrs.id);
    anchors.get(page).add(attrs.id);
  }
  for (const href of [attrs.href, attrs.src]) if (href !== undefined) links.push([page, href]);
  for (const candidate of attrs.srcset?.split(',') ?? []) links.push([page, candidate.trim().split(/\s+/)[0]]);
  for (const child of node.childNodes ?? []) inspect(child, page);
}

for (const file of readdirSync('dist', { recursive: true })) {
  if (!file.endsWith('.html')) continue;
  const page = new URL(file.replace(/index\.html$/, ''), site).href;
  anchors.set(page, new Set());
  headings.set(page, []);
  inspect(parse(readFileSync('dist/' + file, 'utf8')), page);
}

for (const page of ['/', '/404.html']) {
  if (!anchors.has(new URL(page, site).href)) problems.add('Missing page ' + page);
}
for (const [page, list] of headings) {
  if (list.filter(([level]) => level === 1).length !== 1) problems.add(page + ' needs one h1');
  list.forEach(([level, title], i) => {
    if (!title) problems.add(page + ' has an empty heading');
    if (level > (list[i - 1]?.[0] ?? 0) + 1) problems.add(page + ' skips a heading level at ' + title);
  });
}
for (const [page, href] of links) {
  const url = new URL(href, page);
  if (url.origin !== site.origin) continue;
  const fragment = decodeURIComponent(url.hash.slice(1));
  url.hash = url.search = '';
  const ids = anchors.get(url.href);
  const file = 'dist' + decodeURIComponent(url.pathname);
  if (ids ? fragment && !ids.has(fragment) : !statSync(file, { throwIfNoEntry: false })?.isFile()) {
    problems.add(page + ' → ' + href);
  }
}
if (problems.size) throw new Error('Problems in the generated site\n' + [...problems].join('\n'));
console.log('Checked links, anchors and headings in ' + anchors.size + ' pages.');
