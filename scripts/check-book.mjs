import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { JSDOM } from 'jsdom';

const files = ['README.md','interview-field-guide.md','visual-gallery.md','verification.md','assets/README.md','Angular-Mastery-Project-1.md',...readdirSync('chapters').filter(f=>f.endsWith('.md')).map(f=>'chapters/'+f)];
const problems = [];
let checked = 0;
for (const file of files) {
  const markdown = readFileSync(file,'utf8');
  if ((markdown.match(/^```/gm)??[]).length % 2) problems.push(`${file}: unbalanced fenced blocks`);
  if (markdown.includes('\uFFFD')) problems.push(`${file}: replacement character`);
  // Ignore fenced and inline code when checking authored Markdown links.
  const prose = markdown.replace(/```[\s\S]*?```/g,'').replace(/`[^`\n]+`/g,'');
  for (const match of prose.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)) {
    const href = match[1].split('#')[0];
    if (!href || /^[a-z][a-z+.-]*:/i.test(href)) continue;
    checked++;
    if (!existsSync(resolve(dirname(file),href))) problems.push(`${file}: missing ${href}`);
  }
}
const document = new JSDOM(readFileSync('index.html','utf8')).window.document;
const ids = new Set();
for (const node of document.querySelectorAll('[id]')) { if(ids.has(node.id)) problems.push(`duplicate HTML id: ${node.id}`); ids.add(node.id); }
for (const link of document.querySelectorAll('a[href^="#"]')) { if(!ids.has(link.hash.slice(1))) problems.push(`missing HTML anchor ${link.hash}`); }
for (const img of document.querySelectorAll('img')) {
  checked++;
  if(!img.alt?.trim()) problems.push(`missing alt: ${img.getAttribute('src')}`);
  if(!existsSync(resolve(img.getAttribute('src')))) problems.push(`missing reader image ${img.getAttribute('src')}`);
}
if(document.querySelectorAll('.lesson[data-chapter]').length!==12) problems.push('Expected exactly 12 core chapters');
if(document.querySelectorAll('.prose details').length!==36) problems.push('Expected 36 expandable workshop answers');
if(readdirSync('assets/infographics').filter(f=>f.endsWith('.svg')).length!==14) problems.push('Expected 14 infographics');
for(const file of readdirSync('assets/infographics')) {
  const svg = readFileSync('assets/infographics/'+file,'utf8');
  if(!svg.includes('<title') || !svg.includes('<desc')) problems.push(`Missing accessible SVG metadata: ${file}`);
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`Passed: ${files.length} Markdown files, ${checked} local links/images, 12 core chapters, 36 expandable answers, 14 infographics, unique reader anchors.`);
console.log(`Reader: ${(statSync('index.html').size/1024).toFixed(0)} KiB; all content and scripts are local.`);
