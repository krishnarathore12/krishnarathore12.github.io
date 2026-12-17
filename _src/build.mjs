import { stampBook } from './stamps.mjs';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));

const text = file => readFileSync('_src/'+file,'utf8').trimEnd();
const revision = file => createHash('sha256').update(readFileSync(file)).digest('hex').slice(0,10);
const escape = str => str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const base = 'https://krishnarathore12.github.io/';
const email = 'krishnarathore393@gmail.com';
const x = 'https://x.com/Krishna20903684';
const linkedin = 'https://www.linkedin.com/in/kr005/';
const posts = [
  ['but-what-after-agi', 'If every job were automated, who would pay for the life that machines could give us?'],
  ['hello-world', 'A first note about why I started this little corner of the internet.']
].map(([slug,summary]) => {
  const [title, originalDate, ...lines] = text('blog/'+slug+'.txt').split('\n');
  const published = new Date(originalDate+' UTC');
  const date = published.toLocaleDateString('en-GB',{dateStyle:'long',timeZone:'UTC'});
  const iso = published.toISOString().slice(0,10);
  const minutes = Math.ceil(lines.join(' ').trim().split(/\s+/).length/220);
  const meta = `<time datetime="${iso}">${date}</time> · ${minutes} min read`;
  return {slug,title,summary,meta,body:lines.filter(Boolean)};
});

const icon = name => `<img src="$root/assets/${name}.svg" alt="">`;
const out = icon('arrow-up-right');

const preview = text('preview.html');

function page(route, title, description, body, post) {
  const root = route ? '../'.repeat(route.split('/').length) : './';
  const output = route ? route+'/' : '';
  if (route) mkdirSync(output,{recursive:true});
  const heading = route ? title+' · Krishna Rathore' : title;
  const back = post ? ['blog/','All writing'] : ['','Back to my letter'];
  const dateline = route
    ? `<a class="back" href="$root/${back[0]}">${icon('arrow-left')}${back[1]}</a><br>${post ? post.meta : 'Krishna Rathore'}`
    : 'Gurgaon, India<br><time datetime="2026-12-18">18 December 2026</time>';
  const {button,dialog} = stampBook(route);
  const section = post ? 'blog' : route;
  const directory = [
    ['', 'Letter'], ['projects','Projects'], ['#experience','Experience'],
    ['blog','Writing'], ['contact','Contact']
  ].map(([key,label])=>{
    const path = key && !key.startsWith('#') ? key+'/' : key;
    const current = key===section ? ' aria-current="'+(post?'true':'page')+'"' : '';
    return `      <a href="$root/${path}"${current}>${label}</a>`;
  }).join('\n');
  const photos = !route || route==='projects';
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(heading)}</title>
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#faf8f2">
  <link rel="canonical" href="${base+output}">
  <meta property="og:title" content="${escape(heading)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${base+output}">
  <meta property="og:type" content="${post?'article':'website'}">
  <link rel="icon" type="image/png" sizes="32x32" href="$root/assets/favicon-32.png?v=chakra">
  <link rel="icon" type="image/svg+xml" sizes="any" href="$root/favicon.svg?v=chakra">
  <link rel="apple-touch-icon" href="$root/assets/apple-touch-icon.png?v=chakra">
  <link rel="stylesheet" href="$root/letter.css?v=${revision('letter.css')}">
  <script defer src="$root/postcard.js?v=${revision('postcard.js')}"></script>
  <script defer src="$root/letter.js?v=${revision('letter.js')}"></script>
</head>
<body id="top">
  <main id="content">
    <article${post ? ' class="essay"' : ''} aria-label="${escape(title)}">
      <header>
        <div class="dateline">${dateline}</div>
        ${button}
      </header>
${body}
    </article>
    <nav class="directory" aria-label="Site">
${directory}
    </nav>
    <footer>
      <div class="sender"><strong>Krishna Rathore</strong>
        <div class="email"><a href="mailto:${email}">${email}</a>
        <button class="copy" type="button" aria-label="Copy email address" title="Copy email address" hidden><img width="15" height="15" src="$root/assets/copy.svg" alt=""></button><span role="status"></span></div>
      </div>
      <nav aria-label="More about Krishna">
        <a target="_blank" rel="noopener" href="$root/Krishna-Rathore.pdf">${icon('paperclip')}Résumé</a>
        <a href="${x}">x.com${out}</a>
        <a href="${linkedin}">LinkedIn${out}</a>
      </nav>
    </footer>
  </main>
${photos ? preview : ''}
${dialog}
${text('postcard.html')}
</body>
</html>
`;
  writeFileSync(output+'index.html',html.replaceAll('$root/',root).replace(/^ +$/gm,''));
}

const home = text('home.html');
page('', 'A letter from Krishna Rathore', 'A letter about making software, from Krishna Rathore, AI engineer at Windflow.ai in Gurgaon, India.', home);

const essays = posts.map(post=>`
        <li>
          <div class="dateline">${post.meta}</div>
          <h3><a href="${post.slug}/">${escape(post.title)}${icon('arrow-right')}</a></h3>
          <p>${escape(post.summary)}</p>
        </li>`).join('');
page('blog','Writing','Essays and research by Krishna Rathore.',`      <h1>Writing</h1>
      <ul class="essays">${essays}
      </ul>
      <h2>Research</h2>
      <div class="dateline">The Journal of Analysis · 2026</div>
      <h3><a href="https://doi.org/10.1007/s41478-026-01120-x">TI-PerPINN${out}</a></h3>
      <p>A paper I wrote with S. Maity on using neural networks to solve differential equations on circular domains.</p>`);

for(const [i,post] of posts.entries()){
  const other=posts[(i+1)%posts.length];
  const paragraphs=post.body.map(line=>`      <p${line==='_end_of_transmission'?' class="dateline end"':''}>${escape(line)}</p>`).join('\n');
  page('blog/'+post.slug,post.title,post.summary,`      <h1>${escape(post.title)}</h1>
${paragraphs}
      <a class="reply" href="mailto:${email}?subject=${encodeURIComponent('Re: '+post.title)}">Reply by email</a>
      <div class="read-next"><span class="dateline">Also in my notebook</span>
        <a href="../${other.slug}/">${escape(other.title)}${icon('arrow-right')}</a>
      </div>`,post);
}

// Use the same linked names, logos and preview captions as the letter.
const projectLinks = new Map([...home.matchAll(/<a class="project"[^>]*data-id="([^"]+)"[^>]*>.*?<\/a>/g)]
  .map(([html,id])=>[id,html.replace('src="assets/','src="$root/assets/')]));
const selected=[
  ['myself','My phone and laptop can finally pass notes over Wi-Fi without using me as the postman.'],
  ['atman','My experiments with AI that runs on your own device, from redacting PDFs to testing interfaces.'],
  ['sutra','A Mac app that puts Claude Code and Codex next to my notes, terminal and live previews.'],
  ['overflowstack','My answer to “I’ve fixed it.” A React and FastAPI starter kit that checks an agent’s work after every edit.']
].map(([id,desc])=>`        <li>${projectLinks.get(id)}<p>${desc}</p></li>`).join('\n');
const earlier=JSON.parse(text('archive.json')).map(({title,desc,link,github})=>`        <li>
          <a class="demo" href="${escape(link)}">${escape(title)}${out}</a>
          ${github?`<a class="source" href="${github}" aria-label="${escape(title)} on GitHub">GitHub${out}</a>`:''}
          <p>${escape(desc)}</p>
        </li>`).join('\n');
page('projects','Projects','Software and experiments by Krishna Rathore.',`      <h1>Projects</h1>
      <ul class="work">
${selected}
      </ul>
      <h2>Earlier projects</h2>
      <ul class="work archive">
${earlier}
      </ul>`);

page('contact','Contact','Get in touch with Krishna Rathore.',`      <h1>Write to me.</h1>
      <p>You can skip the “I hope this email finds you well” bit. Tell me what you’re building, what broke, or what you’re trying to figure out.</p>
      <p>I’m at <a class="address" href="mailto:${email}">${email}</a>.</p>
      <button type="button" hidden class="write-card" aria-haspopup="dialog">Or make a postcard for someone you miss.</button>`);
