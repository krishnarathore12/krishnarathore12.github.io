import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));

const projects = [
  ['Sutra', 'sutra.png', 'Run Claude Code and Codex in one Mac workspace.', 'https://sutra-for-mac.vercel.app/'],
  ['Overflowstack', 'overflowstack.svg', 'A full-stack starter that checks the code your AI agents write.', 'https://overflowstack.vercel.app/'],
  ['Atman', 'atman.svg', 'On-device AI for tasks like redacting private details in PDFs.', 'https://www.atman.ml/'],
  ['Myself', 'myself.svg', 'Share files, links and notes between your devices over Wi-Fi.', 'https://get-myself.vercel.app/'],
];
const roles = [
  ['Windflow.ai','AI Engineer','May 2026 – Present','I led development of a system that helps reviewers decide which health insurance claims to pay. It’s processed over 100,000 claims. I also built Bench to test our AI agents and cut the cost of extracting claim details by 68%.'],
  ['myHQ by ANAROCK','Software Engineering Intern','May – Oct 2025','I documented 65+ UI component examples in Storybook and fixed errors that were blocking the move from Razorpay to Cashfree.'],
  ['IIT Patna','BS in Mathematics and Computing','2022 – 2026','I co-founded Vision, a navigation project for people with visual impairments, and worked on using neural networks to solve differential equations.'],
];
const archive = JSON.parse(readFileSync('_src/archive.json','utf8'));
const posts = ['but-what-after-agi', 'hello-world'].map(slug => {
  const [title, date, ...body] = readFileSync('_src/blog/'+slug+'.txt','utf8').split('\n');
  return {slug, title, date, body: body.filter(Boolean)};
});
const email = 'krishnarathore393@gmail.com';
const github = 'https://github.com/krishnarathore12';
const linkedin = 'https://www.linkedin.com/in/kr005/';
const svg = (content,cls='') => `<svg aria-hidden="true" class="${cls}" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
const external = svg('<path d="M5 19 19 5M6 5h13v13"/>','out');
const arrow = svg('<path d="M4 12h16m-7-7 7 7-7 7"/>','arrow');
const mailIcon = svg('<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>');
const githubIcon = svg('<path fill="currentColor" stroke="none" d="M12 .9A11.2 11.2 0 0 0 8.46 22.73c.56.1.76-.24.76-.54v-2.08c-3.12.68-3.78-1.32-3.78-1.32-.5-1.3-1.24-1.64-1.24-1.64-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.15 1.72 1.15 1 1.72 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.49-.28-5.11-1.24-5.11-5.54 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.42.11-2.97 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.61 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.69.11 2.97.72.79 1.16 1.79 1.16 3.02 0 4.31-2.63 5.25-5.13 5.53.4.35.76 1.03.76 2.08v3.07c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .9Z"/>');
const linkedIcon = svg('<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M4 2h16q2 0 2 2v16q0 2-2 2H4q-2 0-2-2V4q0-2 2-2m1 7v10h3V9zm1.5-4.8a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 1 0 0-3.5M10 9v10h3v-5.1c0-3 3.2-3.1 3.2 0V19h3v-5.8c0-5.1-4-5.2-6.2-3V9z"/>');
const social = `<div class="social">
  <a href="mailto:${email}">${mailIcon}Email</a>
  <a href="${github}">${githubIcon}GitHub</a>
  <a href="${linkedin}">${linkedIcon}LinkedIn</a>
</div>`;
const escape = str => str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const base = 'https://krishnarathore12.github.io/';
function page(route, title, body) {
  const root = route ? '../'.repeat(route.split('/').length) : './';
  const output = route ? route + '/' : '';
  if (output) mkdirSync(output, {recursive:true});
  const heading = title ? title + ' · Krishna Rathore' : 'Krishna Rathore — AI Engineer';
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
      <a href="${route ? root : ''}#projects">Projects</a>
      <a href="${route ? root : ''}#experience">Experience</a>
      <a href="${route ? root : ''}#writing">Writing</a>
      <a href="${root}Krishna-Rathore.pdf" target="_blank" rel="noopener" aria-label="Résumé (PDF, opens in new tab)">Résumé ${external}</a>
    </nav>
  </header>
  <main id="content"${route ? ' class="subpage"' : ''}>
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
page('', '', `<div class="hero">
  <div class="intro">
    <h1>Krishna Rathore</h1>
    <p>I’m an AI engineer at <a href="https://windflow.ai/">Windflow.ai</a> in Gurgaon, India. Outside work, I build developer tools and see how far I can push AI on my own laptop.</p>
    ${social}
  </div>
  <img class="scene" src="assets/foothills.webp" alt="" width="1536" height="1024" fetchpriority="high">
</div>
<section id="projects">
  <div class="heading"><h2>Selected projects</h2><a href="projects/">All projects ${arrow}</a></div>
  ${projectList}
</section>
<section id="experience">
  <h2>Experience &amp; education</h2>
  <ul class="lines roles">${roles.map(([org,role,date,text])=>`
    <li><div><strong>${org}</strong><span>${date}</span></div>
    <div><strong>${role}</strong><p>${text}</p></div></li>`).join('')}
  </ul>
  <p class="note">I’ve also contributed to <a href="https://github.com/browser-use/browser-use/pulls?q=is%3Apr+author%3Akrishnarathore12+is%3Amerged">browser-use</a> and <a href="https://github.com/agno-agi/agno/pull/5307">Agno</a>.</p>
</section>
<section id="writing">
  <h2>Writing &amp; research</h2>
  ${writing}
</section>`);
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
