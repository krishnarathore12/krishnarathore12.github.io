const collection = [
  {
    route:'', art:'chakra', title:'Ashoka Chakra', page:'My letter',
    caption:'Adapted from a 1947 India Post stamp',
    note:'What’s one everyday thing you wish your computer did a little better?'
  },
  {
    route:'blog', art:'quill', title:'Quill and inkwell', page:'Writing',
    caption:'India Post · Republic Day, 1950',
    note:'If you had to write a page by hand tonight, who would you write it for?'
  },
  {
    route:'blog/but-what-after-agi', art:'wheel', title:'The spinning wheel', page:'But What After AGI?',
    caption:'India Post · Republic Day, 1950',
    note:'If a machine could do all your work, what would you still do by hand?'
  },
  {
    route:'blog/hello-world', art:'trumpets', title:'A first hello', page:'Hello World',
    caption:'India Post · Republic Day, 1950',
    note:'What’s something you’d put on the internet if only one friend could see it?'
  },
  {
    route:'projects', art:'aryabhata', title:'Aryabhata', page:'Projects',
    caption:'India Post · Aryabhata satellite, 1975',
    note:'What’s the smallest thing you’ve ever built that someone still uses?'
  },
  {
    route:'contact', art:'airmail', title:'Air mail', page:'Contact',
    caption:'India Post · 12 annas, 1947',
    note:'Who would be surprised to get a letter from you today?'
  }
];

function artwork(art) {
  if(art==='chakra')return `<span class="postage"><img class="chakra" src="$root/assets/ashoka-chakra.svg" width="84" height="84" alt=""></span>`;
  return `<img src="$root/assets/stamps/${art}.jpg" class="issue ${art}" alt="">`;
}

export function stampBook(route) {
  const current=collection.find(s=>s.route===route);
  if (!current)throw new Error('Choose a stamp for '+route);
  const button=`<button type="button" class="stamp ${current.art==='quill'?'portrait':''}" aria-label="Open stamp book — ${current.title}" aria-haspopup="dialog" title="Open my stamp book" disabled>${artwork(current.art)}</button>`;
  const leaves=collection.map(({route:to,art,title,page,caption,note},i)=>{
    const action=route===to
      ? '<button class="return" type="button">Put it back</button>'
      : `<a href="$root/${to?to+'/':''}">${page} <img alt="" src="$root/assets/arrow-right.svg"></a>`;
    return `    <section class="leaf" data-art="${art}"${route===to?'':' hidden'}>
      <div class="dateline">Stamp ${i+1} of ${collection.length}</div>
      <div class="specimen">${artwork(art)}</div>
      <h2>${title}</h2>
      <div class="dateline">${caption}</div>
      <p>${note}</p>
      ${action}
    </section>`;
  }).join('\n');
  const dialog=`  <dialog class="album" aria-label="Krishna’s stamp book">
    <button class="close-book" type="button" aria-label="Close stamp book" autofocus><img src="$root/assets/x.svg" alt=""></button>
    <div aria-live="polite" aria-atomic="true">
${leaves}
    </div>
    <button class="make-card" type="button" aria-haspopup="dialog">Make a postcard with this stamp</button>
    <button class="previous" type="button" aria-label="Previous stamp"><img src="$root/assets/arrow-left.svg" alt=""></button>
    <button class="next" type="button" aria-label="Next stamp"><img src="$root/assets/arrow-right.svg" alt=""></button>
  </dialog>`;
  return {button,dialog};
}
