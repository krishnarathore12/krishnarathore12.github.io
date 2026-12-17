// Draw at print resolution. Only local artwork is loaded, never the note.
(() => {
  const dialog = document.querySelector('.stationery');
  const paper = dialog.querySelector('canvas');
  const ctx = paper.getContext('2d');
  const note = dialog.querySelector('textarea');
  const save = dialog.querySelector('.save');
  const status = dialog.querySelector('.privacy');
  const album = document.querySelector('.album');
  const stamps = [...album.querySelectorAll('.leaf')];
  const bundle = new URL('assets/postage.js', document.currentScript.src);
  const today = new Date().toLocaleDateString('en-GB', {day:'numeric', month:'long', year:'numeric'});
  const greetings = {
    chakra: 'I was looking for a good excuse to say hello. This stamp will do.',
    quill: 'I miss the way you tell a five-minute story in twenty minutes.',
    wheel: 'If we both had tomorrow off, what would we do with it?',
    trumpets: 'A small announcement. I saw a dog today that looked exactly like your dog.',
    aryabhata: 'Somewhere above us is a very expensive way to say I miss you.',
    airmail: 'This could have been an email. I thought you deserved a stamp.'
  };
  let edited = false;
  const greeting = () => greetings[stamps[index].dataset.art];
  const privacy = 'This stays on your device.';
  let index, loaded, request = 0, ready = false;
  const frame = document.createElement('canvas');
  frame.width = paper.width;
  frame.height = paper.height;

  function prepare() {
    // A paper texture and a narrow airmail border.
    const c = frame.getContext('2d');
    c.fillStyle = '#fbf7e9';
    c.fillRect(0,0,1500,960);
    for(let x=-60;x<1560;x+=60){
      c.fillStyle = x%120 ? '#24468a' : '#c1543a';
      for (const y of [0,938]){
        c.beginPath();
        c.moveTo(x,y);c.lineTo(x+39,y);c.lineTo(x+22,y+22);c.lineTo(x-17,y+22);c.fill();
      }
    }
    c.fillStyle = '#665e52';
    c.font = '430 34px Mono, monospace';
    c.fillText(today,98,145);
    const pixels=c.getImageData(0,0,1500,960);
    for(let i=0;i<pixels.data.length;i+=4){
      const noise=Math.random()*12-7;
      for(let channel=0;channel<3;channel++)pixels.data[i+channel]+=noise;
    }
    c.putImageData(pixels,0,0);
    return Promise.all(stamps.map(async stamp=>{
      const image=new Image();
      image.src=window.postageImages[stamp.dataset.art];
      await image.decode();
      return image;
    }));
  }

  function loadBundle(){
    const source=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=bundle.href;
      script.onload=resolve;
      script.onerror=reject;
      document.head.append(script);
    });
    return Promise.all([source,document.fonts.load('510 60px Hand'),document.fonts.load('430 34px Mono')]).then(prepare);
  }

  // Prefer whole words, then wrap long words at grapheme boundaries.
  const segmenter=typeof Intl.Segmenter==='function' ? new Intl.Segmenter(undefined,{granularity:'grapheme'}) : null;
  function linesFor(text){
    const rows=[];
    for(const paragraph of text.split('\n')){
      let row='';
      for(const word of paragraph.trim().split(/\s+/)){
        const candidate=row ? row+' '+word : word;
        if(ctx.measureText(candidate).width<=1290){row=candidate;continue}
        if(row)rows.push(row);
        row='';
        const units=segmenter ? Array.from(segmenter.segment(word),s=>s.segment) : [...word];
        for(const part of units){
          if(row && ctx.measureText(row+part).width>1290){rows.push(row);row=''}
          row+=part;
        }
      }
      rows.push(row);
    }
    return rows;
  }

  let pictures;
  function draw(){
    if(!ready)return;
    const picture=pictures[index];
    const fit=Math.min(295/picture.width,226/picture.height);
    ctx.drawImage(frame,0,0);
    ctx.save();
    ctx.translate(1400-picture.width*fit/2,184);
    ctx.rotate(.092);
    ctx.globalCompositeOperation='multiply';
    ctx.drawImage(picture,-picture.width*fit/2,-picture.height*fit/2,picture.width*fit,picture.height*fit);
    ctx.restore();
    if(!edited)note.value=greeting();
    const message=note.value.trim();
    let rows,size=88;
    while(size>=38){
      ctx.font='510 '+size+'px Hand, sans-serif';
      rows=linesFor(message);
      if(rows.length*size*1.25<=560)break;
      size-=2;
    }
    const overflow=size<38;
    if(overflow) {
      size=38;
      rows=rows.slice(0,11);
      rows.push('…');
    }
    ctx.fillStyle='#14398b';
    ctx.textBaseline='middle';
    rows.forEach((line,i)=>ctx.fillText(line,100,580+(i-(rows.length-1)/2)*size*1.25,1290));
    dialog.querySelector('.stock').textContent=stamps[index].querySelector('h2').textContent;
    status.textContent=overflow?'Too many lines. Try removing a few.':privacy;
    save.disabled=overflow||!message;
  }
  async function openCard(stamp){
    index=stamps.indexOf(stamp);
    const token=++request;
    if(album.open)album.close();
    dialog.showModal();
    if(!edited)note.value=greeting();
    if(!ready)status.textContent='Getting the stamps ready…';
    try{
      loaded ??= loadBundle();
      pictures=await loaded;
      if(token!==request)return;
      ready=true;
      draw();
    }catch{
      loaded=null;
      status.textContent='Couldn’t load the stamp. Close and try again.';
    }
  }
  dialog.querySelector('.change').onclick=()=>{index=(index+1)%stamps.length;draw()};
  dialog.querySelector('.close-card').onclick=()=>dialog.close();
  dialog.onclick=event=>{
    if(event.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
  };
  note.oninput=()=>{edited=true;draw()};
  note.addEventListener('focus',()=>{if(!edited)note.select()},{once:true});
  save.onclick=()=>{
    const link=document.createElement('a');
    link.download='postcard-'+stamps[index].dataset.art+'.png';
    link.href=paper.toDataURL('image/png');
    link.click();
    status.textContent='Ready for its trip.';
  };
  const homeStamp=()=>stamps.find(s=>s.querySelector('.return'));
  album.querySelector('.make-card').onclick=()=>openCard(stamps.find(stamp=>!stamp.hidden));
  const shortcut=document.querySelector('.write-card');
  if(shortcut){
    shortcut.hidden=false;
    shortcut.onclick=()=>openCard(homeStamp());
  }
  if(new URLSearchParams(location.search).has('postcard'))openCard(homeStamp());
})();
