import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { marked } from 'marked';
import hljs from 'highlight.js';
import { posix } from 'node:path';

const read = file => readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const chapterFiles = readdirSync('chapters').filter(f => /^\d{2}-.+\.md$/.test(f)).sort();
const labels = ['JavaScript & TypeScript prerequisites','Components & bootstrap','Templates & signals','State & arithmetic engine','Inputs & outputs','Display & data flow','Services & DI','History & pipes','Directives & lifecycle','Effects & persistence','Component architecture','Rendering & performance','Testing & refactoring'];
const rootLinks = (markdown, file) => markdown.replace(/(\]\()([^\s)]+)(\))/g, (match, start, href, end) => /^[a-z][a-z+.-]*:|^#/i.test(href) ? match : start + posix.normalize(posix.join(posix.dirname(file), href)) + end);
const pages = [
  { id:'home', label:'Your learning adventure', file:'README.md', icon:'✦', markdown:read('README.md').split('<!-- reader-body -->')[1] },
  { id:'series', label:'The four-book roadmap', file:'series-roadmap.md', icon:'↗', markdown:read('series-roadmap.md') },
  ...chapterFiles.map(f => { const number = f.slice(0,2); return { id:`chapter-${number}`, label:labels[Number(number)], icon:number, chapter:true, file:`chapters/${f}`, markdown:rootLinks(read(`chapters/${f}`), `chapters/${f}`) }; }),
  { id:'field-guide', label:'Interview field guide', icon:'↗', file:'interview-field-guide.md', markdown:read('interview-field-guide.md') },
  { id:'gallery', label:'Screenshot gallery', icon:'◉', file:'visual-gallery.md', markdown:read('visual-gallery.md') },
  { id:'verification', label:'Verification record', icon:'✓', file:'verification.md', markdown:read('verification.md') },
  { id:'credits', label:'Visual credits', icon:'✧', file:'assets/README.md', markdown:read('assets/README.md') },
];
const routes = new Map(pages.map(p => [p.file, '#'+p.id]));
const chapterCount = chapterFiles.length;
const infographicCount = readdirSync('assets/infographics').filter(f => f.endsWith('.svg')).length;
function render(page) {
  let toc = []; let headingIndex = 0;
  const renderer = new marked.Renderer();
  renderer.heading = function({tokens, depth}) {
    const content = this.parser.parseInline(tokens);
    const id = `${page.id}-h${headingIndex++}`;
    if (depth === 2) toc.push({id,content});
    return `<h${depth} id="${id}">${content}</h${depth}>\n`;
  };
  renderer.code = ({text,lang}) => {
    const language = (lang ?? '').split(' ')[0];
    const highlighted = hljs.getLanguage(language) ? hljs.highlight(text,{language}).value : esc(text);
    return `<div class="code-frame"><span class="code-label">${esc(language || 'text')}</span><button type="button" class="copy-code" aria-label="Copy ${esc(language || 'code')} example">Copy</button><pre><code>${highlighted}</code></pre></div>`;
  };
  renderer.link = function({href,title,tokens}) {
    const route = routes.get(href) ?? href;
    return `<a href="${esc(route)}"${title?` title="${esc(title)}"`:''}>${this.parser.parseInline(tokens)}</a>`;
  };
  renderer.image = ({href,text,title}) => `<a class="visual-link" href="${esc(href)}" target="_blank" rel="noopener"><img src="${esc(href)}" alt="${esc(text)}" loading="lazy"${title?` title="${esc(title)}"`:''}></a><span class="visual-caption">Open visual at full size ↗</span>`;
  let html = marked.parse(page.markdown,{ renderer, gfm:true });
  html = html.replaceAll('<table>','<div class="table-scroll"><table>').replaceAll('</table>','</table></div>');
  const contents = toc.length ? `<details class="lesson-toc"><summary>On this page · ${toc.length} stops</summary><ol>${toc.map(h=>`<li><a href="#${h.id}">${h.content}</a></li>`).join('')}</ol></details>` : '';
  return { html, contents };
}
const hero = `<div class="hero"><div><div class="eyebrow">WEB FRONTEND FUNDAMENTALS · BOOK 1 OF 4</div><h1>JavaScript.<br>TypeScript.<br><span>Angular foundations.</span></h1><p>Build a calculator. Understand the language behind the framework. Learn through worked examples, visual workflows and interview practice.</p><a class="primary-button" href="#chapter-00">Start with prerequisites →</a><a class="outline-button" href="#series">Explore the four-book series ↗</a><p class="hero-small">Illustrated interview edition · Standalone Angular 21 · Read offline</p></div><img class="hero-art" src="assets/images/angular-workshop.png" alt="A joyful conceptual workshop assembling a calculator from colorful component blocks" width="1536" height="1024"></div><div class="stats"><div class="stat"><strong>${chapterCount}</strong><span>chapters<br>prerequisites + 12 milestones</span></div><div class="stat"><strong>${infographicCount}</strong><span>visual maps<br>to connect the ideas</span></div><div class="stat"><strong>4</strong><span>books in the series<br>Book 1 included here</span></div></div><div class="trail"><a href="#chapter-00"><strong>00 · Learn the language</strong><span>JavaScript behavior, TypeScript contracts and a runnable lab.</span></a><a href="#chapter-01"><strong>01—06 · Build Angular foundations</strong><span>Components, signals, state, contracts, ownership and DI.</span></a><a href="#chapter-07"><strong>07—12 · Explain your decisions</strong><span>Identity, lifetime, persistence, composition, performance and tests.</span></a></div>`;
const nav = pages.map(p=>`${p.id==='chapter-00'?'<div class="nav-label">LANGUAGE FOUNDATIONS</div>':''}${p.id==='chapter-01'?'<div class="nav-label">THE CALCULATOR CHAPTERS</div>':''}${p.id==='field-guide'?'<div class="nav-label">EXPAND YOUR HORIZONS</div>':''}<a class="nav-link" href="#${p.id}"><span class="nav-number">${p.icon}</span><span>${esc(p.label)}</span></a>`).join('');
const content = pages.map((p,i) => {
  const {html,contents} = render(p);
  const meta = p.id === 'home' ? '' : `<div class="page-meta"><span>${p.chapter?'BUILD · UNDERSTAND · REHEARSE':'YOUR COMPANION FIELD NOTES'}</span><a href="${p.file}">Markdown source ↗</a></div>`;
  const footer = `<div class="lesson-footer">${i>0?`<a href="#${pages[i-1].id}">← ${esc(pages[i-1].label)}</a>`:''}${p.chapter?`<button type="button" class="complete-button" data-chapter="${p.id}" aria-pressed="false">Mark chapter complete</button>`:''}${i<pages.length-1?`<a class="next" href="#${pages[i+1].id}">${esc(pages[i+1].label)} →</a>`:''}</div>`;
  return `<section id="${p.id}" class="lesson${i===0?' active':''}" data-label="${esc(p.label)}"${p.chapter?' data-chapter="true"':''}>${p.id==='home'?hero:''}${meta}${contents}<article class="prose">${html}</article>${footer}</section>`;
}).join('\n');
const css = read('scripts/reader.css'); const js = read('scripts/reader.js');
writeFileSync('index.html', `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Web Frontend Fundamentals, Book 1 of 4: JavaScript and TypeScript prerequisites, twelve Angular calculator chapters, visual workflows and interview practice."><title>Web Frontend Fundamentals - Book 1</title><style>${css}</style></head><body><a class="skip" href="#main">Skip to reading</a><aside class="sidebar" id="chapter-sidebar" aria-label="Book navigation"><a class="brand" href="#home"><span class="brand-mark" aria-hidden="true">F</span>Frontend Fundamentals</a><div class="edition">Book 1 of 4 - Angular foundations</div><label class="search-wrap"><span aria-hidden="true">⌕</span><input id="search" type="search" placeholder="Find a concept…" aria-label="Search all book pages" aria-describedby="search-status"></label><div id="search-status" role="status">Search every chapter and the field guide</div><nav class="chapter-nav" aria-label="Chapters and companions">${nav}</nav><div class="progress-card"><div class="progress-row"><span>Your journey</span><strong id="progress-count">0 / ${chapterCount}</strong></div><progress id="course-progress" max="${chapterCount}" value="0" aria-label="Chapters marked complete"></progress><p>One idea at a time. Progress is yours to mark.</p></div></aside><div class="workspace"><header class="topbar"><button id="menu-button" type="button" aria-controls="chapter-sidebar" aria-expanded="false">☰ Chapters</button><span class="breadcrumb" id="breadcrumb">Your learning adventure</span><button type="button" id="answers-button">Open answers</button><button type="button" id="theme-button" aria-pressed="false">☾ Dark</button><button type="button" id="print-button">Print</button></header><main id="main" tabindex="-1">${content}</main></div><div id="toast" role="status" aria-live="polite"></div><noscript><p>JavaScript is disabled. All book pages appear in sequence; progress and search need JavaScript.</p></noscript><script>${js}</script></body></html>`);
const combined = ['# Web Frontend Fundamentals - Book 1: JavaScript, TypeScript and Angular Foundations\n\n![Conceptual Angular workshop](assets/images/angular-workshop.png)\n\nBook 1 of a planned four-book series. Includes language prerequisites and twelve Angular calculator milestones.\n\nAn offline companion to the individual chapters. Sources are maintained in chapters/*.md and the companion Markdown files. Regenerate with npm run build:book.\n', ...pages.filter(p=>p.id!=='credits').map(p=>p.markdown)].join('\n\n---\n\n');
writeFileSync('Web-Frontend-Fundamentals-Book-1.md', combined);
writeFileSync('Angular-Mastery-Project-1.md', combined);
console.log(`Built ${pages.length} reader pages and the combined book. No runtime CDN or fetch dependency.`);
