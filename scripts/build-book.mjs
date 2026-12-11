import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { marked } from 'marked';
import hljs from 'highlight.js';

const read = file => readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const chapterFiles = readdirSync('chapters').filter(f => /^\d{2}-.+\.md$/.test(f)).sort();
const labels = ['Components & bootstrap','Templates & signals','State & arithmetic engine','Inputs & outputs','Display & data flow','Services & DI','History & pipes','Directives & lifecycle','Effects & persistence','Component architecture','Rendering & performance','Testing & refactoring'];
const pages = [
  { id:'home', label:'Your learning adventure', file:'README.md', icon:'✦', markdown:read('README.md').split('<!-- reader-body -->')[1] },
  ...chapterFiles.map((f,i) => ({ id:`chapter-${String(i+1).padStart(2,'0')}`, label:labels[i], icon:String(i+1).padStart(2,'0'), chapter:true, file:`chapters/${f}`, markdown:read(`chapters/${f}`).replaceAll('../assets/','assets/').replaceAll('../verification.md','verification.md').replaceAll('../visual-gallery.md','visual-gallery.md') })),
  { id:'field-guide', label:'Interview field guide', icon:'↗', file:'interview-field-guide.md', markdown:read('interview-field-guide.md') },
  { id:'gallery', label:'Screenshot gallery', icon:'◉', file:'visual-gallery.md', markdown:read('visual-gallery.md') },
  { id:'verification', label:'Verification record', icon:'✓', file:'verification.md', markdown:read('verification.md') },
  { id:'credits', label:'Visual credits', icon:'✧', file:'assets/README.md', markdown:read('assets/README.md') },
];
const routes = new Map(pages.map(p => [p.file, '#'+p.id]));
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
const hero = `<div class="hero"><div><div class="eyebrow">THE ILLUSTRATED INTERVIEW EDITION</div><h1>Small app.<br>Big Angular ideas.<br><span>A little more joy.</span></h1><p>A colorful journey from Angular fundamentals to the questions that make you think. Build, explore, break things, and make the ideas yours.</p><a class="primary-button" href="#chapter-01">Begin the adventure →</a><a class="outline-button" href="#field-guide">Interview field guide ↗</a><p class="hero-small">Standalone Angular 21 · Learn at your pace · Read offline</p></div><img class="hero-art" src="assets/images/angular-workshop.png" alt="A joyful conceptual workshop assembling a calculator from colorful component blocks" width="1536" height="1024"></div><div class="stats"><div class="stat"><strong>12</strong><span>core chapters<br>preserved & deepened</span></div><div class="stat"><strong>14</strong><span>visual maps<br>to connect the ideas</span></div><div class="stat"><strong>50</strong><span>extra interview prompts<br>in your field guide</span></div></div><div class="trail"><a href="#chapter-01"><strong>01—04 · Build your foundation</strong><span>Components, signals, safe state and clear contracts.</span></a><a href="#chapter-05"><strong>05—08 · Think in boundaries</strong><span>Ownership, dependency scope, identity and lifetime.</span></a><a href="#chapter-09"><strong>09—12 · Engineer with confidence</strong><span>Persistence, composition, performance and tests.</span></a></div>`;
const nav = pages.map((p,i)=>`${i===1?'<div class="nav-label">THE CALCULATOR CHAPTERS</div>':''}${i===13?'<div class="nav-label">EXPAND YOUR HORIZONS</div>':''}<a class="nav-link" href="#${p.id}"><span class="nav-number">${p.icon}</span><span>${esc(p.label)}</span></a>`).join('');
const content = pages.map((p,i) => {
  const {html,contents} = render(p);
  const meta = p.id === 'home' ? '' : `<div class="page-meta"><span>${p.chapter?'BUILD · UNDERSTAND · REHEARSE':'YOUR COMPANION FIELD NOTES'}</span><a href="${p.file}">Markdown source ↗</a></div>`;
  const footer = `<div class="lesson-footer">${i>0?`<a href="#${pages[i-1].id}">← ${esc(pages[i-1].label)}</a>`:''}${p.chapter?`<button type="button" class="complete-button" data-chapter="${p.id}" aria-pressed="false">Mark chapter complete</button>`:''}${i<pages.length-1?`<a class="next" href="#${pages[i+1].id}">${esc(pages[i+1].label)} →</a>`:''}</div>`;
  return `<section id="${p.id}" class="lesson${i===0?' active':''}" data-label="${esc(p.label)}"${p.chapter?' data-chapter="true"':''}>${p.id==='home'?hero:''}${meta}${contents}<article class="prose">${html}</article>${footer}</section>`;
}).join('\n');
const css = read('scripts/reader.css'); const js = read('scripts/reader.js');
writeFileSync('index.html', `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="An illustrated Angular course: twelve calculator chapters, senior workshops, infographics and an interview field guide."><title>Angular Mastery · Illustrated Interview Edition</title><style>${css}</style></head><body><a class="skip" href="#main">Skip to reading</a><aside class="sidebar" id="chapter-sidebar" aria-label="Book navigation"><a class="brand" href="#home"><span class="brand-mark" aria-hidden="true">A</span>Angular Mastery</a><div class="edition">The illustrated interview edition</div><label class="search-wrap"><span aria-hidden="true">⌕</span><input id="search" type="search" placeholder="Find a concept…" aria-label="Search all book pages" aria-describedby="search-status"></label><div id="search-status" role="status">Search every chapter and the field guide</div><nav class="chapter-nav" aria-label="Chapters and companions">${nav}</nav><div class="progress-card"><div class="progress-row"><span>Your journey</span><strong id="progress-count">0 / 12</strong></div><progress id="course-progress" max="12" value="0" aria-label="Chapters marked complete"></progress><p>One idea at a time. Progress is yours to mark.</p></div></aside><div class="workspace"><header class="topbar"><button id="menu-button" type="button" aria-controls="chapter-sidebar" aria-expanded="false">☰ Chapters</button><span class="breadcrumb" id="breadcrumb">Your learning adventure</span><button type="button" id="answers-button">Open answers</button><button type="button" id="theme-button" aria-pressed="false">☾ Dark</button><button type="button" id="print-button">Print</button></header><main id="main" tabindex="-1">${content}</main></div><div id="toast" role="status" aria-live="polite"></div><noscript><p>JavaScript is disabled. All book pages appear in sequence; progress and search need JavaScript.</p></noscript><script>${js}</script></body></html>`);
const combined = ['# Angular Mastery — Illustrated Interview Edition\n\n![Conceptual Angular workshop](assets/images/angular-workshop.png)\n\nAn offline companion to the individual chapters. Sources are maintained in chapters/*.md and the companion Markdown files. Regenerate with npm run build:book.\n', ...pages.filter(p=>p.id!=='home' && p.id!=='credits').map(p=>p.markdown)].join('\n\n---\n\n');
writeFileSync('Angular-Mastery-Project-1.md', combined);
console.log(`Built ${pages.length} reader pages and the combined book. No runtime CDN or fetch dependency.`);
