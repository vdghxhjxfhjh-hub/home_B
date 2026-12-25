const stage=document.getElementById('people'),hd=stage.getContext('2d')
function beginActors(){
 const scale=Math.min(5,Math.max(1,stage.clientWidth*devicePixelRatio/400))
 const width=Math.round(400*scale),height=Math.round(325*scale)
 if(stage.width!==width||stage.height!==height){stage.width=width;stage.height=height}
 hd.setTransform(width/400,0,0,height/325,0,0)
 hd.clearRect(0,0,400,325);hd.imageSmoothingEnabled=true;hd.imageSmoothingQuality='high'
 return hd
}
// 기억 이미지 공통 주소. 폴더 주소 끝에 / 를 붙이세요.
const memoryBaseURL = 'https://pub-31e46caf9d8c4402824d130dd67f78cf.r2.dev/'
// 파일명 대신 개별 https:// 주소도 사용할 수 있습니다. 해금 순서는 그대로 유지하세요.
const memoryFiles = [
  'event%201.png', // 두 개의 발소리
  'event%203.png', // 첫 월급
  'event%202.png', // 새 이불
  'event%208.png', // 두 사람 몫
  'event%204.png', // 보리의 자리
  'event%205.png', // 서랍 안쪽
  'event%206.png', // 아침의 창
  'event%207.png', // 아직 그 집에 살아
]
const artPaths = memoryFiles.map(file => new URL(file, memoryBaseURL).href)
let queued=[]
function scene(i){
 if(pop.open){queued.push(i);return}
 modal(...tales[i]);pop.classList.add('story')
 let photo=document.createElement('img');photo.src=artPaths[i];photo.alt=tales[i][0]
 let frame=btn(pop,'',()=>{pop.classList.toggle('wide');frame.setAttribute('aria-pressed',pop.classList.contains('wide'))})
 frame.className='still';frame.setAttribute('aria-label','일러스트 크게 보기 또는 돌아가기');frame.append(photo);pop.prepend(frame)
 chord([62,69,74,78],.24)
}
document.getElementById('popup').addEventListener('close',()=>{
 if(!pop.open&&queued.length)scene(queued.shift())
})
function openMemories(tests){
 tests.forEach((ok,i)=>{if((i===7?S.l>=90&&S.p>=70&&S.seen.length>=7:ok)&&!S.seen.includes(i)){
 S.seen.push(i);say('기억이 열렸어요 · '+tales[i][0]);scene(i)
 }})
 if(tab===4)render()
}
let sound,master,beat=0
function note(n,d=1,v=.1,delay=0){
 if(!sound||!S.sound||document.hidden)return
 let t=sound.currentTime+delay,o=sound.createOscillator(),a=sound.createGain()
 o.frequency.value=440*2**((n-69)/12);a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(v,t+.027);a.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(a).connect(master);o.start(t);o.stop(t+d+.02)
}
function chord(ns,interval=.09){ns.forEach((n,i)=>note(n,.8,.085,interval*i))}
function audioStart(){
 if(!sound){sound=new AudioContext;master=sound.createGain();master.connect(sound.destination)}
 sound.resume();master.gain.value=S.sound ? .55 : 0
}
function soundLabel(){let b=$('music');b.textContent=S.sound?'♫ 켜짐':'♫ 소리';b.setAttribute('aria-pressed',!!S.sound)}
function setupSound(){
 soundLabel()
 $('music').onclick=()=>{S.sound=!S.sound;audioStart();soundLabel();chord([64,71,76]);update()}
 document.addEventListener('pointerdown',()=>{if(S.sound&&!sound)audioStart()})
 document.addEventListener('click',e=>{if(e.target.closest('button'))note(80,.14,.04)})
 setInterval(()=>{
 if(!S.sound||!sound||document.hidden)return
 let j=beat++%32,bass=[50,47,43,45][j>>3],mel=[66,69,73,76,74,69,66,0,62,66,69,73,71,66,64,0,59,62,66,69,71,69,66,62,61,64,69,71,69,64,62,0][j]
 if(j%4===0)note(bass,3,.08)
 if(mel)note(mel,2.3,.055)
 },540)
}
function interact(i,a,o){
 if(!o||o.k===12)return false
 const [w,d]=size(o)
 const lines=['이불 위에 발자국이 네 개나 남았다.','보리가 소파 끝에 턱을 괴었다.','“여기서 같이 먹을래요?”','의자 밑에서 꼬리가 흔들렸다.','이번 달 관리비를 적고 수첩을 덮었다.','“검은 모자, 여기 있었네.”','서랍 안의 사진을 바로 놓았다.','책갈피를 한 장 뒤로 옮겼다.','“소리 조금만 줄일게요.”','“뭐라도 좀 먹을까.”','주전자에서 가느다란 김이 올랐다.','스탠드 스위치가 딸깍 울렸다.','','“이건 보리 자리.”','밥그릇을 물에 한 번 헹궜다.','새 잎이 하나 돋았다.','“보리야, 이건 내 인형인데.”','액자 모서리를 소매로 닦았다.','낮게 콧노래가 이어졌다.','“벌써 이 시간이네.”']
 let dy=o.y+d+.45
 if(dy<11){a.y=dy;a.x=o.x+w/2}else{a.x=o.x>.5?o.x-.4:Math.min(10.7,o.x+w+.4);a.y=o.y+d/2}
 a.k=i?7:0
 if(i){a.k=o.k===16?6:o.k===14?1:7;say(o.k===16?'보리가 앞발로 인형을 톡 건드렸다.':o.k===14?'보리가 빈 그릇을 핥았다.':'보리가 '+names[o.k]+' 쪽으로 코를 킁킁거렸다.')}
 else{if([8,11].includes(o.k))o.lit=!o.lit
 if([2,4,7,8].includes(o.k))a.k=4
 if(o.k===18)chord([62,66,69,74],.25)
 say(lines[o.k])}
 return true
}
function checkout(el,n){
 const slot=el.querySelector('.store')
 const elapsed=30000-n
 drawSale(slot,elapsed)
 const progress=el.querySelector("progress")
 progress.value=Math.min(30000,Math.max(0,elapsed))
 el.querySelector('span').textContent='편의점 근무 · '+Math.ceil(n/1000)+'초'
}
function sideBySide(){
 if(S.end||drag||A.some(a=>a.to)||A[0].k!==4||A[1].k!==1)return
 let [s,p]=A,[x,y]=foot(s),[u,v]=foot(p)
 if(Math.abs(x-u)>37||Math.abs(y-v)>65)return
 let sign=u<x?-1:1
 for(let side of [sign,-sign])for(let d of [0,.5,-.5,1,-1]){
 let xx=s.x+side*1.38+d,yy=s.y-side*1.38+d
 if(xx<.25||yy<.25||xx>10.75||yy>10.75)continue
 let k=S.items[hit(xx,yy)]?.k
 if(k!==undefined&&k!==12)continue
 Object.assign(p,{x:xx,y:yy,z:0});return
 }
}

// Store waypoints only for the active walk. Dragging cancels them.
const routes=new WeakMap()
function travel(a,x,y,manual=false){
 const cell=(x,y)=>Math.floor(x)+11*Math.floor(y)
 const from=cell(a.x,a.y),goal=cell(x,y),queue=[from],parent=new Map([[from,null]])
 const source=S.items[hit(a.x,a.y)],target=S.items[hit(x,y)]
 while(queue.length&&!parent.has(goal)){
  let n=queue.shift(),u=n%11,v=Math.floor(n/11)
  for(let [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
   let X=u+dx,Y=v+dy,next=cell(X,Y)
   if(X<0||X>10||Y<0||Y>10||parent.has(next))continue
   let furniture=S.items[hit(X,Y)]
   if(furniture&&furniture.k!==12&&furniture!==source&&furniture!==target)continue
   parent.set(next,n);queue.push(next)
  }
 }
 if(!parent.has(goal)){if(manual)say('가구에 길이 막혔어요. 들어서 옮겨 주세요.');return}
 const path=[[x,y]]
 for(let n=parent.get(goal);n!=null&&n!==from;n=parent.get(n))path.unshift([n%11+.5,Math.floor(n/11)+.5])
 a.to=path.shift();routes.set(a,path)
}
