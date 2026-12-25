const $=s=>document.getElementById(s),canvas=$('world'),ctx=canvas.getContext('2d'),panel=$('panel'),pop=$('popup'),key='stillhome-v1',fmt=n=>n.toLocaleString('ko-KR')+'원',cl=n=>Math.min(100,Math.max(0,n))
let S={cash:50000,f:20,h:70,l:20,p:60,time:18,seen:[],end:0,shift:0,bag:[],items:[[0,0,5],[13,8,3],[14,9,6],[9,0,0],[12,4,5]].map(([k,x,y],i)=>({k,x,y,t:0,v:[0,2,1,1,0][i],fixed:true})),actors:[{x:5,y:7},{x:7,y:6}]}
try{S=JSON.parse(localStorage.getItem(key))||S}catch{}
let tab=0,who=0,edit=null,cat=0,tier=0,drag=null,undo=null,phase='',bg=document.createElement('canvas'),sprites={},codes=[['S01','S02','S03','S04','S05','S08','S17','S18'],['B01','B02','B03','B04','B06','B11','B13','B08']],hs=[[77,77,77,77,67,49,76,76],[42,42,44,44,33,46,38,46]],A=S.actors
bg.width=400;bg.height=325
for (const code of codes.flat()) sprites[code] = loadGameActor(code)
function say(s){$('say').textContent=s}
function update(){
for(let k of ['h','f','l','p'])S[k]=cl(S[k])
$('money').textContent='₩ '+S.cash.toLocaleString('ko-KR')
$('meters').innerHTML=['피로','포만','행복','보리'].map((n,i)=>{let v=S['fhlp'[i]];return '<div>'+n+' '+v+'<i><b style="width:'+v+'%;background:'+['#cc5965','#c18438','#a76ca6','#539e87'][i]+'"></b></i></div>'}).join('')
let hr=S.time%24,q=hr<6||hr>=21?'night':hr<17?'day':'evening'
if(q!==phase){phase=q;document.body.className=q;g=bg.getContext('2d');base();if(q==='night')dot(0,0,'301f634a',400,325);if(q==='day')dot(0,0,'ffef8b22',400,325)}
try{localStorage.setItem(key,JSON.stringify(S));$('saved').textContent=(1+Math.floor(S.time/24))+'일째 · '+hr+'시　/　자동 저장됨'}catch{$('saved').textContent='저장 불가 · 브라우저 저장 권한을 확인하세요'}
}
function btn(parent,label,fn,on=false){let b=document.createElement('button');b.textContent=label;b.classList.toggle('on',on);b.onclick=fn;parent.append(b);return b}
function modal(title,body,ok){pop.className='';pop.querySelector('.still')?.remove();pop.querySelector('h3').textContent=title;pop.querySelector('p').textContent=body;let r=pop.querySelector('.row');r.replaceChildren();if(ok)btn(r,'취소',()=>pop.close());btn(r,ok?'확인':'닫기',()=>{pop.close();if(ok)ok()},true);if(!pop.open)pop.showModal()}
let tales=[
['두 개의 발소리','열쇠가 한 바퀴 돌았다. 어둠 속에서 보리의 발톱이 장판을 두드렸다.\n\n“응. 나 왔어.”'],
['첫 월급','문을 열며 하품을 한 번 했다. 주머니에서 구겨진 영수증을 꺼내 숫자를 하나씩 지워 나갔다. 마지막 줄에는 동그라미를 하나 그렸다.\n\n“이건 보리 간식 값.”'],
['새 이불','새 이불 위로 등을 누였다. 발치에서 보리가 이불 자락을 물고 늘어졌다.\n\n“내 거라니까.”'],
['두 사람 몫','“전에 있던 식탁은 중고로 팔았거든요.”\n\n서하는 숟가락을 든 채 건너편을 힐끗 봤다.\n\n“가끔은 같이 먹어 줄 거죠?”'],
['보리의 자리','새 방석을 바닥에 두자 보리는 소파 위로 올라왔다. 서하는 한 뼘 옆으로 비켜 앉았다.\n\n“기껏 사 줬더니.”'],
['서랍 안쪽','사진 한 귀퉁이에 어린 서하가 웃고 있었다. 사진을 다시 뒤집었다가, 이번에는 얼굴이 보이게 두었다.'],
['아침의 창문','커튼을 걷자 창틀에 먼지가 반짝였다. 주전자에 물을 올리는 동안 짧은 콧노래가 새어 나왔다.'],
['아직 그 집에 살아','“나, 예전에는 여기서 빨리 나가고 싶었거든.”\n\n서하는 주머니 속 열쇠를 만지작거렸다.\n\n“근데 요즘은 일하다가도 자꾸 집에 가고 싶어져.”\n\n“신기하지. 아직 그 집에 사는데.”']]
function check(){let has=k=>S.items.some(o=>!o.fixed&&o.k===k),tests=[true,S.shift,has(0),has(2),has(13),has(6)||has(17),S.l>=70,S.l>=90&&S.p>=70&&S.seen.length>=7];openMemories(tests);update()}
const price=o=>[9000,39000,115000][o.t]+(o.k<11? [9000,21000,45000][o.t]:0)+o.v*2000
const label=o=>['라일락 ','민트 ','살구 '][o.v]+['기본 ','포근한 ','특별한 '][o.t]+names[o.k]
function contains(o,x,y){let [w,d]=size(o);return x>=o.x&&x<o.x+w&&y>=o.y&&y<o.y+d}
function valid(o){let [w,d]=size(o);return o.x>=0&&o.y>=0&&o.x+w<=11&&o.y+d<=11&&!(o.x+w>8&&o.y===0)&&!S.items.some((a,i)=>{let [u,v]=size(a);return i!==edit.i&&(a.k===12)===(o.k===12)&&o.x<a.x+u&&o.x+w>a.x&&o.y<a.y+v&&o.y+d>a.y})}
function start(o,i=-1,bag=-1){edit={o:{...o},i,bag};if(i<0){outer:for(let y=0;y<11;y++)for(let x=0;x<11;x++){Object.assign(edit.o,{x,y});if(valid(edit.o))break outer}}render();say('바닥을 누르거나 끌어서 위치를 정하세요. 초록색이면 놓을 수 있어요.')}
function remember(){undo=JSON.stringify([S.items,S.bag])}
function clearPos(){A.forEach(a=>{a.z=0;a.k=0;delete a.to});edit=null;render();update()}
function commit(){if(!edit)return;let {o,i,bag}=edit;if(!valid(o))return say('다른 가구나 출입구와 겹쳐요. 빈자리를 골라 주세요.')
if(i>=0){remember();S.items[i]=o}
else if(bag>=0){remember();S.bag.splice(bag,1);S.items.push(o)}
else{if(S.cash<price(o))return say('생활비가 부족해요.');undo=null;S.cash-=price(o);S.items.push(o);S.l+=6}
chord([67,71,74]);tab=2;clearPos();say(names[o.k]+' 배치 완료');check()}
function select(opts,n,fn){let s=document.createElement('select');opts.forEach((a,i)=>s.add(new Option(a,i)));s.value=n;s.onchange=()=>fn(+s.value);return s}
function render(){
$('tabs').replaceChildren();panel.innerHTML='<div class="row" id="bar"></div><div id="list"></div><div id="hint"></div>'
let bar=$('bar'),list=$('list'),hint=$('hint')
;['생활','상점','꾸미기','보관함','기억'].forEach((n,i)=>btn($('tabs'),n,()=>{tab=i;edit=null;render()},i===tab))
if(edit){let {o,i,bag}=edit;btn(bar,'취소',()=>{edit=null;render();say('배치를 취소했어요.')});btn(bar,'회전',()=>o.r=!o.r);if(i>=0)btn(bar,'보관',()=>{remember();S.bag.push(S.items.splice(i,1)[0]);clearPos();say('보관함에 넣었어요.')});btn(bar,i<0&&bag<0?fmt(price(o))+' 구매':'배치 확정',commit,true);hint.textContent=label(o);return}
if(!tab){
btn(bar,'서하',()=>{who=0;render()},who===0);btn(bar,'보리',()=>{who=1;render()},who===1)
if(!who){
btn(bar,S.end?'근무 중':'편의점 근무',work,true).disabled=!!S.end
btn(bar,'쉬기',()=>{if(S.end)return;let bed=S.items.find(o=>o.k===0&&!o.fixed)||S.items.find(o=>o.k===0);if(bed)land(0,bed.x+.5,bed.y+.5);else{A[0].k=4;delete A[0].to}S.f-=45;S.time+=4;S.l+=2;say('잠깐 눈을 붙였어요. 피로 −45');check()}).disabled=!!S.end
btn(bar,'식사',()=>food(false)).disabled=!!S.end
}else{btn(bar,'밥 주기',()=>food(true));btn(bar,'놀아 주기',()=>{S.p+=12;S.l+=3;A[1].k=6;say('보리가 앞발을 낮추고 꼬리를 흔들었다.');check()})}
hint.textContent='캐릭터를 끌어 옮기거나 빈 바닥을 눌러 걸어가세요.'
}else if(tab===2){hint.textContent='방 안 가구나 아래 이름을 선택하세요.';btn(bar,'되돌리기',()=>{[S.items,S.bag]=JSON.parse(undo);undo=null;clearPos()}).disabled=!undo;S.items.forEach((o,i)=>btn(list,names[o.k],()=>start(o,i)))}
else if(tab===4){tales.forEach(([n,s],i)=>{let yes=S.seen.includes(i);let card=btn(list,yes?n:'◇ '+['귀가','첫 근무','새 침대','식탁','새 방석','서랍장·액자','행복 70','앞 기억 모두 · 행복 90 · 보리 70'][i],()=>scene(i));card.disabled=!yes;if(yes){let pic=new Image;pic.src=artPaths[i];pic.alt="";card.classList.add("memory");card.prepend(pic)}});hint.textContent=S.seen.length+' / 8 · 마지막 기억 이후에도 계속 놀 수 있어요.'}
else{
let shop=tab===1;if(shop)bar.append(select(names,cat,n=>{cat=n;render()}),select(['저가','중가','고가'],tier,n=>{tier=n;render()}))
let arr=shop?[0,1,2].map(v=>({k:cat,t:tier,v,x:0,y:0})):S.bag
if(!arr.length)hint.textContent='보관한 가구가 없어요.'
arr.forEach((o,i)=>{let box=document.createElement('div'),b=btn(box,label(o),()=>start(o,-1,shop?-1:i)),cv=document.createElement('canvas');b.style.width='100%';cv.width=160;cv.height=142;g=cv.getContext('2d');let [w,d]=size(o);g.translate(-120-(w-d)*8,-28-(w+d)*4);item({...o,x:0,y:0});b.prepend(cv);if(shop){let cost=document.createElement('small');cost.textContent=fmt(price(o));b.append(cost);b.disabled=price(o)>S.cash}else if(!o.fixed){let val=Math.floor(price(o)*.7);btn(box,'판매 '+fmt(val),()=>modal('가구 판매',label(o)+'을 '+fmt(val)+'에 판매할까요?',()=>{undo=null;S.bag.splice(i,1);S.cash+=val;update();render()}))}list.append(box)})
if(shop)hint.textContent='가구를 골라 미리 보세요. 배치할 때 결제돼요.'
}}
function work(){
if(S.end)return
if(S.f>=100||!S.h)return say(S.f>=100?'너무 피곤해요. 먼저 쉬어요.':'배가 고파요. 먼저 식사해요.')
modal('편의점 근무','30초 뒤 35,000~55,000원 지급\n피로 +25 · 포만 −15 · 6시간 경과\n근무 중에는 보리와 놀 수 있어요.',()=>{S.end=Date.now()+30000;who=1;delete A[0].to;update();shift();render();say('보리야, 금방 올게.')})}
function shift(){if(!S.end)return
let n=S.end-Date.now(),el=$('shift')
if(n<=0){let pay=35000+1000*Math.floor(Math.random()*21);S.end=0;S.cash+=pay;chord([69,74,78]);S.shift++;S.f+=25;S.h-=15;S.p-=8;S.time+=6;S.l+=3;el.hidden=true;A[0]={x:9,y:1};who=0;check();render();say('다녀왔어요.　급여 +'+fmt(pay));return}
if(el.hidden){
 el.hidden=false
 el.innerHTML='<button aria-expanded="true">접기</button><div class="store"><div class="rack"></div><div class="clerk"><canvas width="627" height="627" role="img" aria-label="초록 앞치마를 입고 계산 중인 서하"></canvas></div><div class="till"></div></div><span></span><progress max="30000" value="0" aria-label="근무 진행률"></progress>'
 const b=el.querySelector('button'),d=el.querySelector('.store')
 b.onclick=()=>{d.hidden=!d.hidden;b.textContent=d.hidden?'펼치기':'접기';b.setAttribute('aria-expanded',String(!d.hidden))}
 for(let effect of d.getAnimations({subtree:true}))effect.currentTime=30000-n
}
checkout(el,n)}
function hit(x,y){let ids=S.items.map((o,i)=>i).reverse().filter(i=>contains(S.items[i],x,y));return ids.find(i=>S.items[i].k!==12)??ids[0]}
function land(i,x,y){
let a=A[i],o=S.items[hit(x,y)];delete a.to;Object.assign(a,{x,y,k:0,z:0})
if(o&&((!i&&o.k===0)||(i&&o.k===13)||(!i&&[1,3].includes(o.k)))){
let [w,d]=size(o);a.x=o.x+w/2;a.y=o.y+d/2;let sleep=o.k===0||o.k===13;a.k=sleep?(i?4:5):4;a.z=sleep?(i?-4:5+o.t*5):9
say(sleep?'새근새근…':'여기 앉아도 돼요?')
}else if(interact(i,a,o)){note(69,.3,.04)}else if(!S.end&&Math.hypot(a.x-A[1-i].x,a.y-A[1-i].y)<1.8){A[1].k=1;A[0].k=4;say('보리야. 여기 털 좀 봐. 또 네 거지.')}else say(i?'보리가 고개를 갸웃했다.':'여기면 돼요?')
update()}
function mouse(e){let r=canvas.getBoundingClientRect(),u=(e.clientX-r.left)*400/r.width,v=(e.clientY-r.top)*325/r.height,b=n=>Math.max(.2,Math.min(10.8,n));return {u,v,x:b((v-114+(u-200)/2)/16),y:b((v-114-(u-200)/2)/16)}}
function moveItem({x,y}){let o=edit.o,[w,d]=size(o);o.x=Math.max(0,Math.min(11-w,Math.round(x-w/2)));o.y=Math.max(0,Math.min(11-d,Math.round(y-d/2)))}
function foot(a){return P(4+a.x*16,4+a.y*16,a.z||0)}
canvas.onpointerdown=e=>{
if(drag)return;let m=mouse(e);canvas.setPointerCapture(e.pointerId)
if(edit){drag={id:e.pointerId,mode:1};moveItem(m);return}
if(tab===2){let i=hit(m.x,m.y);if(i!==undefined)start(S.items[i],i);return}
let i=A.findIndex((a,i)=>{let [x,y]=foot(a);return (i||!S.end)&&Math.abs(m.u-x)<(i?24:28)&&m.v<y+4&&m.v>y-hs[i][a.k||0]})
if(i!==-1){let a=A[i];delete a.to;who=i;drag={id:e.pointerId,i,...m,dx:a.x-m.x,dy:a.y-m.y,time:Date.now()};a.k=i?5:6;a.z=9;note(i?81:74,.24);if(tab===0)render();say(i?'멍!':'잠깐, 어디 가는데요?')}
else if(who||!S.end)travel(A[who],m.x,m.y,true)}
canvas.onpointermove=e=>{if(!drag||e.pointerId!==drag.id)return;let m=mouse(e);if(drag.mode){if(edit)moveItem(m);return}
let a=A[drag.i],bound=n=>Math.min(10.8,Math.max(.2,n));a.x=bound(m.x+drag.dx);a.y=bound(m.y+drag.dy);if(!drag.i&&Math.abs(m.u-drag.u)>44)a.k=7}
canvas.onpointerup=canvas.onpointercancel=e=>{if(!drag||drag.id!==e.pointerId)return;let {i,u,v,time,mode}=drag;drag=null;if(mode)return;let m=mouse(e),a=A[i];land(i,a.x,a.y);if(Date.now()-time<270&&Math.hypot(m.u-u,m.v-v)<6){if(![0,1,3,13].includes(S.items[hit(a.x,a.y)]?.k)){a.k=i?7:4;say(i?'보리가 고개를 기울였다.':'응? 불렀어요?');update()}}}
function frame(){
g=ctx;g.clearRect(0,0,400,325);g.drawImage(bg,0,0)
let objects=S.items.filter((o,i)=>!edit||i!==edit.i).sort((a,b)=>(a.k===12?-99:a.x+a.y)-(b.k===12?-99:b.x+b.y))
objects.forEach(item)
if(edit){for(let i=4;i<=180;i+=16){L(i,4,0,i,180,0,'fff3e471');L(4,i,0,180,i,0,'fff3e471')}let o=edit.o,[w,d]=size(o);item(o);mat(4+o.x*16,4+o.y*16,w*16,d*16,valid(o)?'40ed9280':'ff183997')}
sideBySide();g=beginActors()
A.forEach((a,i)=>{
if(!i&&S.end)return
if(a.to){let [x,y]=a.to,dx=x-a.x,dy=y-a.y,n=Math.hypot(dx,dy);if(n<.17){const next=routes.get(a)?.shift();if(next)a.to=next;else land(i,x,y)}else{a.x+=dx/n*.16;a.y+=dy/n*.16;a.z=0;a.k=2+Math.floor(Date.now()/150)%2;a.flip=(dx<dy)!==!!i}}
let k=a.k||0;if(!k&&!i&&Date.now()%5100<160)k=1
let im=sprites[codes[i][k]];if(!im.naturalWidth)return
let [x,y]=foot(a),h=hs[i][k],w=Math.round(im.width*h/im.height)
let now=Date.now(),walk=a.to?Math.abs(Math.sin(now/93))*2:0;g.save();g.translate(x,y-walk);g.scale(1,1+Math.sin(now/620+i)*.009);if(a.to&&a.flip)g.scale(-1,1)
if(drag?.i===i)g.rotate(Math.sin(Date.now()/155)*.14)
g.drawImage(im,-w/2,-h,w,h);if(i?k===4:k===5){g.fillStyle="#533654";g.font="bold 10px serif";g.fillText("z ᶻ",w*.21,-h+Math.sin(now/550)*3)}g.restore()})
}
for(let a of A){delete a.to;if([6,7].includes(a.k)&&a===A[0]||a===A[1]&&a.k===5){a.k=0;a.z=0}}
setupSound();if(S.end)who=1;say(S.end?'서하는 편의점에서 일하고 있어요.':'보리야, 나 왔어.');check();shift();render();frame();setInterval(()=>{if(!document.hidden&&!pop.open)frame()},40);setInterval(shift,100)
setInterval(()=>{if(edit||drag||pop.open||document.hidden||tab)return;let i=S.end||Math.random()<.7?1:0,a=A[i];if(a.to||a.k===(i?4:5))return;let x=2+Math.random()*7,y=3+Math.random()*6,k=S.items[hit(x,y)]?.k;if(k===undefined||k===12)travel(a,x,y)},17000)
function food(dog){
modal(dog?'보리의 밥그릇':'오늘의 한 끼',dog?'만족도와 행복이 올라가요.':'포만과 행복이 올라가요.')
let r=pop.querySelector('.row')
let list=dog?'기본 사료 고급 사료 습식 사료 육포 덴탈껌 수제간식':'달걀밥 삼각김밥 컵라면 식빵 우유 도시락 김치볶음밥 샌드위치 카레 초밥 치킨 케이크'
list.split(' ').forEach((name,j)=>{
let cost=(dog?[0,3200,2500,1800,1200,4500]:[0,1200,1600,1700,1800,4800,6000,4100,6500,12000,17000,7800])[j],gain=dog?18+Math.floor(cost/200):30+Math.min(65,Math.floor(cost/150))
btn(r,name+' · '+(cost?fmt(cost):'집에 있음')+' (+'+gain+')',()=>{pop.close();if(S.cash<cost||(!dog&&S.end))return
S.cash-=cost;S[dog?'p':'h']+=gain;S.l+=cost?Math.ceil(cost/1500):1;let a=A[dog?1:0];delete a.to;a.k=dog?1:4;a.z=0;say(dog?'보리가 밥그릇을 깨끗이 비웠어요.':name+' 한 끼를 챙겨 먹었어요.');check()}).disabled=cost>S.cash
})
}
