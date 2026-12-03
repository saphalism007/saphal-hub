// Content pipeline. Turns content/**/*.md into:
//   virtual:content-manifest  small list of every article's metadata (eager)
//   *.md imports               { html, toc } per article, one lazy chunk each
//   virtual:search-index       prebuilt MiniSearch index (lazy chunk, loaded on first search)
//   virtual:changelog          parsed CHANGELOG.md plus the package version
// Everything happens at build time, so the browser never parses Markdown.

import fs from 'node:fs';
import path from 'node:path';
import fg from 'fast-glob';
import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';
import anchor from 'markdown-it-anchor';
import { katex } from '@mdit/plugin-katex';
import MiniSearch from 'minisearch';
import { SEARCH_OPTIONS } from '../src/lib/search-options.js';

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, 'content');
const IDS = ['virtual:content-manifest', 'virtual:search-index', 'virtual:changelog', 'virtual:version'];

export const slugify = (s) =>
  String(s).toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9\s]/g, '').trim().replace(/\s+/g, '-').slice(0, 64);

function makeMd() {
  const md = new MarkdownIt({ html: true, linkify: true, typographer: false });
  md.use(anchor, { level: [2, 3], slugify, tabIndex: false });
  md.use(katex, { output: 'html', throwOnError: false });
  // Wrap tables so they scroll sideways on a phone instead of breaking the layout.
  md.renderer.rules.table_open = () => '<div class="table-wrap" tabindex="0"><table>\n';
  md.renderer.rules.table_close = () => '</table></div>\n';
  // External links open in a new tab.
  const defaultLink = md.renderer.rules.link_open || ((t, i, o, e, s) => s.renderToken(t, i, o));
  md.renderer.rules.link_open = (tokens, idx, opts, env, self) => {
    const href = tokens[idx].attrGet('href') || '';
    if (/^https?:/.test(href)) {
      tokens[idx].attrSet('target', '_blank');
      tokens[idx].attrSet('rel', 'noopener');
    }
    return defaultLink(tokens, idx, opts, env, self);
  };
  return md;
}
const md = makeMd();

// :::tip Title  ...  :::   becomes a callout box. Kinds: tip, mistake, note, example, verify, template.
// Inside :::template blocks every line break is kept, so letters keep their address and signature layout.
function keepTemplateBreaks(src) {
  return src.replace(/^:::template[^\n]*\n([\s\S]*?)^:::[ \t]*$/gm, (block, body) =>
    block.replace(body, body.replace(/^(?!\|)(.*\S)[ \t]*$/gm, '$1  ')));
}

function preprocess(src) {
  return keepTemplateBreaks(src)
    .replace(/^:::(tip|mistake|note|example|verify|template)[ \t]*(.*)$/gm, (_, kind, title) =>
      `<div class="callout callout-${kind}"><p class="callout-title">${title || ''}</p>\n`)
    .replace(/^:::[ \t]*$/gm, '\n</div>')
    .replace(/\{\{verify\}\}/g, '<span class="flag flag-verify" title="Not yet confirmed from an official source">Verify</span>')
    .replace(/\{\{updated\}\}/g, '<span class="flag flag-updated">Updated in FY 2083/84</span>');
}

function toc(html) {
  const out = [];
  const re = /<h([23]) id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g;
  let m;
  while ((m = re.exec(html))) out.push({ level: +m[1], id: m[2], text: m[3].replace(/<[^>]+>/g, '').trim() });
  return out;
}

const plain = (html) => html.replace(/<span class="katex[\s\S]*?<\/span><\/span><\/span>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();

const toDate = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v ? String(v) : null);

function idFor(file) {
  return path.relative(CONTENT, file).replace(/\\/g, '/').replace(/\.md$/, '');
}

function parseArticle(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const { data, content } = matter(raw);
  const id = idFor(file);
  const [module, section] = id.split('/');
  const html = md.render(preprocess(content))
    // Checklist items written as "- [ ] text" render with a printable box.
    .replace(/<li>\[ \] /g, '<li class="task"><span class="task-box" aria-hidden="true"></span>');
  const text = plain(html);
  const meta = {
    id,
    module: data.module || module,
    section: data.section || section,
    title: data.title || id,
    summary: data.summary || '',
    order: data.order ?? 999,
    act: data.act || data.standard || '',
    refs: data.refs || [],
    last_updated: toDate(data.last_updated),
    last_verified: toDate(data.last_verified),
    updated_fy: data.updated_fy || null,
    verify: !!data.verify || /flag-verify/.test(html),
    template: !!data.template,
    sample: !!data.sample,
    tags: data.tags || [],
    related: data.related || [],
    penalties: data.penalties || [],
    sources: data.sources || [],
    minutes: Math.max(1, Math.round(text.split(' ').length / 220)),
  };
  return { meta, html, toc: toc(html), text };
}

function allArticles() {
  return fg.sync('**/*.md', { cwd: CONTENT, absolute: true }).sort().map(parseArticle);
}

function buildSearch(articles) {
  const ms = new MiniSearch(SEARCH_OPTIONS);
  ms.addAll(
    articles.map(({ meta, toc: t, text }) => ({
      id: meta.id,
      title: meta.title,
      summary: meta.summary,
      headings: t.map((h) => h.text).join(' '),
      tags: [...meta.tags, meta.act, ...meta.refs].join(' '),
      body: text,
      module: meta.module,
      section: meta.section,
    })),
  );
  return JSON.stringify(ms);
}

function parseChangelog() {
  const file = path.join(ROOT, 'CHANGELOG.md');
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  if (!fs.existsSync(file)) return { version: pkg.version, entries: [] };
  const src = fs.readFileSync(file, 'utf8');
  const parts = src.split(/^## (?=v\d)/m).slice(1);
  const entries = parts.map((p) => {
    const nl = p.indexOf('\n');
    const head = p.slice(0, nl).trim();
    const body = p.slice(nl + 1).trim();
    const [version, ...rest] = head.split(',');
    const summaryMatch = body.match(/^Summary:\s*([\s\S]*?)(?:\n\s*\n|$)/m);
    return {
      version: version.trim().replace(/^v/, ''),
      date: rest.join(',').trim(),
      summary: summaryMatch ? summaryMatch[1].trim() : '',
      html: md.render(body.replace(/^Summary:\s*/m, '')),
    };
  });
  return { version: pkg.version, entries };
}

export default function contentPlugin() {
  let server;
  return {
    name: 'saphal-content',
    resolveId(id) {
      if (IDS.includes(id)) return '\0' + id;
    },
    load(id) {
      if (id === '\0virtual:content-manifest') {
        // Kept small because it loads with the app: related, penalties and sources travel with each article body.
        const list = allArticles().map((a) => { const { related, penalties, sources, ...m } = a.meta; return m; });
        return `export default ${JSON.stringify(list)};`;
      }
      if (id === '\0virtual:search-index') {
        return `export default ${JSON.stringify(buildSearch(allArticles()))};`;
      }
      if (id === '\0virtual:changelog') {
        return `export default ${JSON.stringify(parseChangelog())};`;
      }
      if (id === '\0virtual:version') {
        const c = parseChangelog();
        return `export default ${JSON.stringify({ version: c.version, date: c.entries[0]?.version === c.version ? c.entries[0].date : '' })};`;
      }
    },
    // version.json: the live site's release, read by every installed copy to show whether it is tallied.
    generateBundle() {
      const c = parseChangelog();
      this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ version: c.version, date: c.entries[0]?.date || '', builtAt: new Date().toISOString() }) });
    },
    transform(code, id) {
      if (!id.endsWith('.md') || !id.startsWith(CONTENT)) return;
      const a = parseArticle(id.split('?')[0]);
      return { code: `export default ${JSON.stringify({ html: a.html, toc: a.toc, related: a.meta.related || [], penalties: a.meta.penalties || [], sources: a.meta.sources || [] })};`, map: null };
    },
    configureServer(s) {
      server = s;
      // The dev server answers version.json too, so the tally also works when testing over Wi Fi.
      s.middlewares.use((req, res, next) => {
        if (!req.url || !/\/version\.json(\?|$)/.test(req.url)) return next();
        const c = parseChangelog();
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-store');
        res.end(JSON.stringify({ version: c.version, date: c.entries[0]?.date || '', builtAt: 'dev' }));
      });
      const reload = (file) => {
        if (!file.startsWith(CONTENT) && !file.endsWith('CHANGELOG.md') && !file.endsWith('package.json')) return;
        for (const v of IDS) {
          const mod = server.moduleGraph.getModuleById('\0' + v);
          if (mod) server.moduleGraph.invalidateModule(mod);
        }
        server.ws.send({ type: 'full-reload' });
      };
      s.watcher.add([CONTENT, path.join(ROOT, 'CHANGELOG.md')]);
      s.watcher.on('add', reload);
      s.watcher.on('change', reload);
      s.watcher.on('unlink', reload);
    },
  };
}
