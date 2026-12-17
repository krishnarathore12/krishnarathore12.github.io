const assets = new URL("assets/", document.currentScript.src);
const links = [...document.querySelectorAll('.project')];
const peek = document.querySelector('#peek');
const visit = peek?.querySelector('.visit');
const capture = peek?.querySelector('.capture');
const dismiss = peek?.querySelector('.dismiss');
const paper = document.querySelector('main');
let selected, pending, lastPointer, restoring;

function position() {
  if (!selected) return;
  const word = selected.getBoundingClientRect();
  const page = paper.getBoundingClientRect();
  const w = peek.offsetWidth, h = peek.offsetHeight;
  const vw = document.documentElement.clientWidth, vh = window.innerHeight;
  const fitsMargin = vw - page.right > w + 40;
  let x, y;
  if (fitsMargin) {
    x = (vw + page.right - w) / 2;
    y = word.top + (word.height - h) / 2;
  } else {
    x = Math.max(19, Math.min(vw - w - 19, word.left + (word.width - w) / 2));
    y = word.top > h + 36 ? word.top - h - 18 : word.bottom + 18;
  }
  peek.style.left = x + 'px';
  peek.style.top = Math.max(21, Math.min(vh - h - 20, y)) + 'px';
  peek.style.setProperty('--tilt', fitsMargin ? '3deg' : '-1.25deg');
}
function hide(restore = false) {
  clearTimeout(pending);
  if (!selected) return;
  const old = selected;
  selected = null;
  old.classList.remove('active');
  old.removeAttribute('aria-describedby');
  peek.hidden = true;
  if (restore) {
    restoring = true;
    old.focus({preventScroll:true});
    restoring = false;
  }
}
function show(link, pinned = false) {
  if (restoring) return;
  clearTimeout(pending);
  if (selected && selected !== link) hide();
  selected = link;
  link.classList.add('active');
  link.setAttribute('aria-describedby', 'peek');
  visit.href = link.href;
  visit.tabIndex = pinned ? 0 : -1;
  visit.setAttribute('aria-label','Visit '+link.textContent);
  peek.classList.toggle('pinned',pinned);
  capture.src = new URL(link.dataset.id+'-site.webp', assets).href;
  capture.alt = link.textContent+' homepage';
  peek.querySelector('.caption').textContent = link.dataset.note;
  peek.querySelector('.destination span').textContent = link.textContent;
  peek.hidden = false;
  position();
}
function later() {
  if (!peek.classList.contains('pinned')) {
    clearTimeout(pending);
    pending = setTimeout(()=>hide(), 240);
  }
}
for(const link of links) {
  link.addEventListener('pointerenter', e => {
    if (e.pointerType === 'mouse') show(link);
  });
  link.addEventListener('pointerleave', e => {
    if (e.pointerType === 'mouse') later();
  });
  link.addEventListener('focus', () => {
    if (link.matches(':focus-visible')) show(link);
  });
  link.addEventListener('blur', () => {
    if (selected === link) later();
  });
  link.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const pointer = e.pointerType || lastPointer;
    if (e.detail && (pointer === 'touch' || pointer === 'pen' || matchMedia('(hover: none)').matches)) {
      if (selected === link && peek.classList.contains('pinned')) return;
      e.preventDefault();
      show(link,true);
    } else {
      hide();
    }
  });
}
peek?.addEventListener('pointerenter',()=>clearTimeout(pending));
peek?.addEventListener('pointerleave',later);
dismiss?.addEventListener('click',()=>hide(true));
document.addEventListener('pointerdown',e=>{
  lastPointer = e.pointerType;
  if(peek && !peek.contains(e.target) && !e.target.closest('.project')) hide();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && selected) hide(peek.contains(document.activeElement));
});
window.addEventListener('resize', position);
window.addEventListener('scroll',()=>{
  if(!selected)return;
  if(peek.classList.contains('pinned')) hide();
  else position();
},{passive:true});

const copy = document.querySelector('.copy');
const message = document.querySelector('[role=status]');
let reset;
copy.hidden=false;
copy.onclick=async()=>{
  const address = document.querySelector('.email a');
  try {
    await navigator.clipboard.writeText(address.textContent);
    copy.firstElementChild.src=new URL('check.svg',assets).href;
    message.textContent='Email copied';
  } catch {
    const range=document.createRange();
    range.selectNodeContents(address);
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    message.textContent='Email selected';
  }
  clearTimeout(reset);
  reset=setTimeout(()=>{message.textContent='';copy.firstElementChild.src=new URL('copy.svg',assets).href},2100);
};
const initial=new URLSearchParams(location.search).get('peek');
const sample=links.find(link=>link.dataset.id===initial);
if (sample) document.fonts.ready.then(()=>show(sample));

// Keep the stamp a quiet detail until someone opens the album.
const stamp = document.querySelector('.stamp');
const album = document.querySelector('.album');
const leaves = [...album.querySelectorAll('.leaf')];
const first = leaves.findIndex(leaf => !leaf.hidden);
let page = first;
function turnTo(index) {
  leaves[page].hidden = true;
  page = (index + leaves.length) % leaves.length;
  leaves[page].hidden = false;
  album.scrollTop = 0;
}
stamp.disabled = false;
stamp.addEventListener('click',()=>{
  hide();
  turnTo(first);
  album.showModal();
});
album.querySelector('.previous').onclick=()=>turnTo(page-1);
album.querySelector('.next').onclick=()=>turnTo(page+1);
album.querySelector('.close-book').onclick=album.querySelector('.return').onclick=()=>album.close();
album.addEventListener('keydown',event=>{
  const step = {ArrowLeft:-1,ArrowRight:1}[event.key];
  if (!step || event.metaKey || event.altKey || event.ctrlKey) return;
  event.preventDefault();
  if(event.target.closest('.leaf'))album.querySelector(step>0?'.next':'.previous').focus();
  turnTo(page+step);
});
album.addEventListener('click',event=>{
  if(event.target!==album)return;
  const r=album.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)album.close();
});
if (new URLSearchParams(location.search).has('stamps')) stamp.click();

const experience = document.querySelector('.directory a[href="./#experience"]');
if (experience) {
  const letter = document.querySelector('.directory a');
  function markSection() {
    const atWork = location.hash === '#experience';
    if (atWork) {
      letter.removeAttribute('aria-current');
      experience.setAttribute('aria-current','location');
    } else {
      letter.setAttribute('aria-current','page');
      experience.removeAttribute('aria-current');
    }
  }
  window.addEventListener('hashchange',markSection);
  markSection();
}

// There is always one more revision.
const revision = document.querySelector('.revision');
if (revision) {
  const versions = ['final_final.pdf','final_final_2.pdf','actually_final.pdf','USE_THIS_ONE.pdf','wait_wrong_file.pdf','final.pdf'];
  let index = 0;
  revision.disabled = false;
  revision.onclick = () => {
    index = (index + 1) % versions.length;
    revision.querySelector('span').textContent = versions[index];
    revision.title = index === 0 ? 'One more edit?' : 'Just one more…';
  };
}
