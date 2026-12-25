const profiles = [
  {
    id: 'seoha', label: '윤서하', name: '윤서하', caption: '24세 · 편의점 직원',
    story: [
      '어릴 적 서하는 웃음이 많았다. 아버지와 장난을 치다 어머니에게 나란히 꾸중을 듣던 시절도 있었다.',
      '아버지는 외도가 드러나자 이혼 소송이 끝나기도 전에 연락을 끊었다. 어머니는 서하에게서 남편을 닮은 구석을 찾을 때마다 표정이 굳었다. 집은 계속 써도 된다는 말을 남기고, 어머니도 떠났다.',
      '서하는 편의점에서 일하며 그 집의 생활비를 댄다. 늦은 밤 현관에서 “다녀왔어” 하고 부르면, 안쪽에서 보리의 발톱 소리가 들려온다.'
    ],
    details: [
      ['외형','보랏빛 눈과 길게 늘어뜨린 옆머리. 한쪽 뺨에는 작은 반창고를 붙였다.'],
      ['성격','말수가 적고 부탁에 서툴다. 남이 흘려 말한 취향은 오래 기억한다.'],
      ['옷차림','흰 민소매에 연녹색 후드 재킷을 걸친다. 외출할 땐 검은 볼캡을 눌러쓴다.'],
      ['소지품','강아지 모양 열쇠고리가 달린 집 열쇠. 지갑 깊숙이 넣어 둔 어린 시절 가족사진.']
    ]
  },
  {
    id:'bori',label:'보리',name:'보리',caption:'5살 · 수컷 시바견',
    story:[
      '가족이 다 같이 살던 무렵, 보리가 이 집에 왔다. 그때부터 현관 앞은 보리 차지였다.',
      '이제 문을 열고 들어오는 사람은 서하 한 명이다. 잠결에도 도어록 소리가 들리면 귀부터 세운다.',
      '서하가 신발도 벗지 않고 현관에 오래 앉아 있는 날이 있다. 그런 날이면 보리도 곁에 엉덩이를 붙이고 앉는다.'
    ],
    details:[['외형','황갈색 털에 흰 가슴과 주둥이. 꼬리가 등 위로 둥글게 말려 있다.'],['성격','호기심이 많고 고집도 세다. 낯선 사람 앞에선 거리를 두고 냄새부터 맡는다.'],['습관','산책길에 마음에 드는 자리가 있으면 앞발에 힘을 주고 버틴다.'],['소지품','뼈다귀 모양 이름표가 달린 파란 목줄. 현관 한쪽에 걸려 있다.']]
  },
  {
    id:'mother',label:'어머니',name:'서하의 어머니',caption:'서하가 사는 집의 소유자',
    story:[
      '남편의 외도를 알게 된 뒤 이혼과 위자료를 청구했다. 남편은 위자료를 지급하지 않은 채 종적을 감췄다.',
      '딸이 무심코 짓는 표정에서조차 남편의 얼굴이 보였다. 그럴 때마다 서하에게 건네는 말이 짧아졌다.',
      '떠나는 날, 서하에게 이 집에서 계속 살아도 된다고 했다. 다만 앞으로 관리비와 가스비는 직접 내라고 덧붙였다.'
    ],
    details:[['외형','긴 갈색 머리와 눈가를 덮는 앞머리.'],['태도','남편을 향한 원망을 딸에게도 드러냈다.'],['옷차림','목둘레가 넓은 갈색 반소매 티셔츠.'],['현재','서하와 따로 살며 필요한 일이 있을 때만 간간이 연락한다.']]
  },
  {
    id:'father',label:'아버지',name:'서하의 아버지',caption:'현재 연락 두절',
    story:[
      '서하의 지갑 속 가족사진에는 아버지도 있다. 어린 서하가 기억하는 아버지는 장난을 잘 받아 주던 사람이었다.',
      '외도가 드러난 뒤 아내가 이혼 소송을 제기했다. 그는 가족과 연락을 끊었고 위자료도 지급하지 않았다.',
      '서하는 아버지가 지금 어디에서 어떻게 지내는지 모른다. 사진은 여전히 지갑 안쪽에 있다.'
    ],
    details:[['외형','검은 머리를 뒤로 넘겼다. 이마 한쪽에 잔머리가 흘러내린다.'],['태도','어린 딸과 곧잘 장난을 쳤다. 이혼 소송이 시작된 뒤에는 가족을 피했다.'],['옷차림','흰 셔츠에 검은색 정장 재킷.'],['현재','행방을 알 수 없다. 서하와도 연락이 끊겼다.']]
  }
];
const records = document.querySelector('#records');
const people = document.querySelector('#people');
const entry = document.querySelector('#entry');
function selectProfile(profile) {
  for (const button of people.children) {
    button.setAttribute('aria-pressed',button.dataset.person===profile.id);
  }
  entry.innerHTML = `
    <div class="spread">
      <div class="stack">
        <figure><img src="${profile.id}.webp" alt="${profile.name}" /></figure>
      </div>
      <section class="story">
        <h2>${profile.name}</h2>
        <div class="caption">${profile.caption}</div>
        ${profile.story.map(line=>'<p>'+line+'</p>').join('')}
      </section>
    </div>
    <dl>${profile.details.map(([key,value])=>'<div><dt>'+key+'</dt><dd>'+value+'</dd></div>').join('')}</dl>`;
  openGallery(profile);
  records.scrollTop=0;
}
for(const profile of profiles) {
  const button=document.createElement('button');
  button.dataset.person=profile.id;
  button.textContent=profile.label;
  button.addEventListener('click',()=>selectProfile(profile));
  people.append(button);
}
document.querySelector('#characters').onclick=()=>{
  const texture = document.createElement("canvas");
  texture.width = texture.height = 160;
  texture.getContext("2d").drawImage(paper,0,0);
  records.style.setProperty("--grain","url("+texture.toDataURL()+")");
  selectProfile(profiles[0]);
  records.showModal();
};
document.querySelector('#back').onclick=()=>records.close();
records.addEventListener('keydown',event=>{
  if(event.target.closest('#gallery')) return;
  if(!['ArrowLeft','ArrowRight'].includes(event.key)) return;
  const active=people.querySelector('[aria-pressed=true]');
  const index=Array.from(people.children).indexOf(active);
  const next=(index+(event.key==='ArrowRight'?1:-1)+profiles.length)%profiles.length;
  people.children[next].click();
  people.children[next].focus();
});
