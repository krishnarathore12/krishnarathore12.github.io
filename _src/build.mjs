import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));

const projects = [
  ['Sutra', 'sutra.png', 'Run Claude Code and Codex in one Mac workspace.', 'https://sutra-for-mac.vercel.app/'],
  ['Overflowstack', 'overflowstack.svg', 'A full-stack starter that checks the code your AI agents write.', 'https://overflowstack.vercel.app/'],
  ['Atman', 'atman.svg', 'On-device AI for tasks like redacting private details in PDFs.', 'https://www.atman.ml/'],
  ['Myself', 'myself.svg', 'Share files, links and notes between your devices over Wi-Fi.', 'https://get-myself.vercel.app/'],
];
const archive = JSON.parse(readFileSync('_src/archive.json','utf8'));
const posts = ['but-what-after-agi', 'hello-world'].map(slug => {
  const [title, date, ...body] = readFileSync('_src/blog/'+slug+'.txt','utf8').split('\n');
  return {slug, title, date, body: body.filter(Boolean)};
});
const email = 'krishnarathore393@gmail.com';
const xProfile = 'https://x.com/Krishna20903684';
const linkedin = 'https://www.linkedin.com/in/kr005/';
const svg = (content,cls='') => `<svg aria-hidden="true" class="${cls}" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
const external = svg('<path d="M5 19 19 5M6 5h13v13"/>','out');
const arrow = svg('<path d="M4 12h16m-7-7 7 7-7 7"/>','arrow');
const mailIcon = svg('<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>');
const linkedIcon = svg('<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M4 2h16q2 0 2 2v16q0 2-2 2H4q-2 0-2-2V4q0-2 2-2m1 7v10h3V9zm1.5-4.8a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 1 0 0-3.5M10 9v10h3v-5.1c0-3 3.2-3.1 3.2 0V19h3v-5.8c0-5.1-4-5.2-6.2-3V9z"/>');
const social = `<div class="social">
  <a href="mailto:${email}">${mailIcon}Email</a>
  <a href="${xProfile}">x.com ${external}</a>
  <a href="${linkedin}">${linkedIcon}LinkedIn</a>
</div>`;
const escape = str => str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const base = 'https://krishnarathore12.github.io/';
function page(route, title, body) {
  const root = '../'.repeat(route.split('/').length);
  const output = route + '/';
  mkdirSync(output, {recursive:true});
  const heading = title + ' · Krishna Rathore';
  const description = posts.find(p => route === 'blog/'+p.slug)?.body[0] ??
    'AI engineer at Windflow.ai in Gurgaon, India. Projects, writing and research by Krishna Rathore.';
  writeFileSync(output+'index.html', `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${heading}</title>
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#faf9f5">
  <link rel="canonical" href="${base+output}">
  <meta property="og:title" content="${heading}">
  <meta property="og:image" content="${base}assets/foothills.webp">
  <link rel="icon" href="${root}assets/kr.svg">
  <link rel="preload" href="${root}assets/Newsreader.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${root}style.css">
</head>
<body id="top">
  <a class="skip" href="#content">Skip to content</a>
  <header>
    <a class="signature" href="${root}" aria-label="Krishna Rathore home"><img src="${root}assets/kr.svg" width="63" height="40" alt=""></a>
    <nav aria-label="Main">
      <a href="${root}projects/">Projects</a>
      <a href="${root}#experience">Experience</a>
      <a href="${root}blog/">Writing</a>
      <a href="${root}Krishna-Rathore.pdf" target="_blank" rel="noopener" aria-label="Résumé (PDF, opens in new tab)">Résumé ${external}</a>
    </nav>
  </header>
  <main id="content" class="subpage">
    ${body.replaceAll('$root/', root)}
  </main>
  <footer>
    <a href="mailto:${email}">${mailIcon}${email}</a>
    <a href="#top">Back to top ${svg('<path d="M12 20V4m-7 7 7-7 7 7"/>')}</a>
  </footer>
</body>
</html>
`);
}
const projectList = `<ul class="lines projects">${projects.map(([name, icon, text, url]) => `
  <li><a href="${url}" target="_blank" rel="noopener">
    <img alt="" width="40" height="40" src="$root/assets/${icon}">
    <strong>${name}</strong><span>${text}</span>${external}
  </a></li>`).join('')}
</ul>`;
const writing = `<ul class="lines writing">${posts.map(({slug,title,date}) => `
  <li><a href="$root/blog/${slug}/"><strong>${title}</strong><span>${date}</span>${arrow}</a></li>`).join('')}
  <li><a href="https://doi.org/10.1007/s41478-026-01120-x"><strong>TI-PerPINN</strong><span>The Journal of Analysis, 2026</span>${external}</a></li>
</ul>`;
page('projects','Projects', `<h1>Projects</h1>${projectList}
<section><h2>Earlier projects</h2>
  <ul class="lines roles">${archive.map(({title,desc,link,github})=>`
    <li><strong>${title}</strong><div><p>${escape(desc)}</p>
    <div class="links"><a href="${link}">Demo ${external}</a>${github ? `<a href="${github}">GitHub ${external}</a>` : ''}</div></div></li>`).join('')}
  </ul>
</section>`);
page('contact','Contact',`<h1>Contact</h1><p>Write to me at <a href="mailto:${email}">${email}</a>.</p>${social}`);
page('blog','Writing',`<h1>Writing &amp; research</h1>${writing}`);
for (const {slug,title,date,body} of posts) {
  page('blog/'+slug,title,`<article><a href="../">← All writing</a>
    <h1>${title}</h1><time>${date}</time>
    ${body.map(line=>'<p>'+escape(line)+'</p>').join('\n    ')}
  </article>`);
}
