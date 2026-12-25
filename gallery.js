const labels = {
  seoha: ['무표정','슬픔','체념','울먹임','화남','짜증','놀람','경멸','패닉','귀찮음','하품','삐짐','설렘','안도','웃음','미소','부끄러움','두근거림','생각','의문','장난기'],
  bori: ['산책','식사','목욕','장난','수면']
};
const aliases = {식사:['밥','급식'],수면:['잠','취침'],장난:['놀이'],미소:['가벼운 웃음'],무표정:['기본']};
const byId = id=>document.getElementById(id);
const gallery = byId('gallery');
const strip = byId('thumbs');
const keyword = byId('keyword');
const viewer = gallery.querySelector('.viewer');
let currentPerson, photos=[], activeIndex=0, revision=0;


function silhouette(person) {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=440;
  const pen=canvas.getContext('2d');
  pen.fillStyle='#98999b';
  const human='M20 440 Q28 366 142 336 Q183 324 175 281 Q139 258 129 203 Q118 235 132 275 Q100 252 107 193 Q69 215 54 266 Q23 185 92 136 Q110 124 119 125 C144 28 311 28 328 169 Q343 246 310 266 Q321 231 311 202 Q302 256 265 281 Q257 324 298 336 Q412 366 420 440 Z';
  const dog='M84 405 Q92 340 119 305 Q70 268 92 194 Q86 66 108 50 Q128 41 174 107 Q220 96 266 107 Q312 41 332 50 Q354 66 348 194 Q370 268 321 305 Q348 340 356 405 Z';
  pen.fill(new Path2D(person==='bori'?dog:human));
  return canvas.toDataURL();
}
const silhouettes={seoha:silhouette('seoha'),bori:silhouette('bori')};
function parseList(text) {
  text=text.join("\n");
  const rows=[];
  for(const [i,line] of text.split(/\r?\n/).entries()) {
    if(!line.trim()) continue;
    const separator=line.indexOf('|');
    const raw=line.slice(separator+1).trim();
    const names=separator<0?[]:line.slice(0,separator).split(',').map(s=>s.trim()).filter(Boolean);
    let url;
    try {url=new URL(raw)} catch {}
    if(!url || url.protocol!=='https:' || !url.hostname || url.username || url.password) {
      console.warn("잘못된 이미지 주소",i+1); continue;
    }
    const name=names.shift() || '장면 '+(rows.length+1);
    rows.push({name,src:url.href,tags:names});
  }
  return rows;
}
function displayList(index=0) {
  const entries=parseList(publishedPhotos[currentPerson]);
  const samples=labels[currentPerson].map(name=>({name,src:silhouettes[currentPerson],tags:aliases[name]}));
  renderPhotos(entries.length?entries:samples,Math.min(index,Math.max(0,entries.length-1)));
}
function setImage(img,photo,main=false) {
  img.referrerPolicy='no-referrer';
  img.onerror=()=>{
    img.onerror=null;
    img.src=silhouettes[currentPerson];
    if(main) byId('notice').textContent='이미지를 불러올 수 없습니다. 주소와 외부 이미지 접근 권한을 확인해 주세요.';
  };
  img.src=photo.src;
}
function arrows() {
  byId('prevPhotos').hidden=strip.scrollLeft<=1;
  byId('nextPhotos').hidden=strip.scrollWidth-strip.clientWidth-strip.scrollLeft<=1;
}
function showPhoto(index,center=true) {
  activeIndex=index;
  const photo=photos[index];
  viewer.hidden=false;
  setImage(byId('largePhoto'),photo,true);
  byId('largePhoto').alt=photo.name;
  byId('scene').textContent=photo.name;
  byId('count').textContent=(index+1)+' / '+photos.length;
  byId('notice').textContent='';
  for(const button of strip.children) button.setAttribute('aria-pressed',button===strip.children[index]);
  const selected=strip.children[index];
  if(center) strip.scrollLeft=selected.offsetLeft-(strip.clientWidth-selected.offsetWidth)/2;
  arrows();
}
function renderPhotos(items,initial) {
  photos=items;
  strip.replaceChildren();
  photos.forEach((photo,i)=>{
    const button=document.createElement('button');
    const img=new Image();
    img.loading='lazy';
    setImage(img,photo);
    img.alt='';
    const label=document.createElement('span');
    label.textContent=photo.name;
    button.title=(i+1)+' · '+photo.name;
    button.setAttribute('aria-label',button.title);
    button.append(img,label);
    button.onclick=()=>{
      keyword.value='';
      showPhoto(i);
    };
    strip.append(button);
  });
  showPhoto(initial);
  requestAnimationFrame(arrows);
}
function openGallery(profile) {
  revision++;
  currentPerson=profile.id;
  gallery.hidden=!labels[currentPerson];
  if(gallery.hidden) return;
  keyword.value='';
  byId('owner').textContent=profile.name;
  keyword.placeholder=currentPerson==='bori'?'번호 또는 산책, 목욕':'번호 또는 미소, 설렘';
  displayList();
}
function searchPhotos() {
  const normalize=value=>value.toLowerCase().replace(/\s+/g,'');
  const q=normalize(keyword.value);
  const terms=photos.map(p=>[p.name,...(p.tags||[])].map(normalize));
  let index=terms.findIndex(words=>words.includes(q));
  if(/^\d+$/.test(q)) index=Number(q)-1;
  else if(index<0) index=terms.findIndex(words=>words.some(word=>word.includes(q)));
  if(index<0 || index>=photos.length) {
    byId('notice').textContent='일치하는 이미지가 없어요.';
    return;
  }
  showPhoto(index);
}
keyword.oninput=searchPhotos;
byId('lookup').onsubmit=e=>{e.preventDefault();searchPhotos()};
byId('dismiss').onclick=async ()=>{
  const closing=activeIndex;
  const version=revision;
  if(!reducedMotion()) {
    await byId('dismiss').animate([{opacity:.65},{opacity:1},{opacity:1}],{duration:180}).finished;
  }
  if(version!==revision || closing!==activeIndex) return;
  viewer.hidden=true;
  byId('scene').textContent='이미지 선택';
  strip.children[activeIndex].setAttribute('aria-pressed','false');
  strip.children[activeIndex].focus({preventScroll:true});
};
strip.onscroll=arrows;
new ResizeObserver(arrows).observe(strip);
for(const [id,direction] of [['prevPhotos',-1],['nextPhotos',1]]) {
  byId(id).onclick=()=>strip.scrollBy({left:direction*(strip.firstElementChild.offsetWidth+10),behavior:reducedMotion()?'instant':'smooth'});
}
function reducedMotion() {return matchMedia('(prefers-reduced-motion: reduce)').matches}
