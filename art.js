let g,ink='533654',cream='fff1d3',rose='ba6775',dark='724258',light='ffa789'
function dot(x,y,col,w=1,h=1){g.fillStyle='#'+col;g.fillRect(Math.round(x),Math.round(y),w,h)}
function P(x,y,z){return [200+x-y,110+(x+y)*.5-z]}
function line(a,b,col=ink){let n=Math.max(1,...a.map((x,i)=>Math.abs(x-b[i])));for(let i=0;i<=n;i++)dot(...a.map((x,j)=>x+(b[j]-x)*i/n),col)}
function L(x,y,z,u,v,w,col){line(P(x,y,z),P(u,v,w),col)}
function block(x,y,z,w,d,h,t,f=rose,r=dark,o=ink){
for(let i=-d;i<=w;i++){let a=110+(x+y+Math.abs(i))/2-z,b=110+(x+y+Math.min(2*d+i,2*w-i))/2-z;dot(200+x-y+i,a-h,t,1,Math.round(b)-Math.round(a)+1);if(h)dot(200+x-y+i,b-h,i<w-d?f:r,1,h+1)}
if(o){let pts=[[x,y],[x+w,y],[x+w,y+d],[x,y+d]];pts.forEach(([a,b],i)=>{let [u,v]=pts[(i+1)%4];L(a,b,z+h,u,v,z+h,o);if(i===1||i===2)L(a,b,z,u,v,z,o);if(i)L(a,b,z,a,b,z+h,o)})}}
function mat(x,y,w,d,col,z=0){block(x,y,z,w,d,0,col,0,0,null)}
function base(){
block(0,0,-5,184,184,5,"edaa91")
for(let i=0;i<184;i+=8)for(let j=-(i%24)*2;j<184;j+=48){let a=Math.max(0,j),b=Math.min(184,j+48);mat(a,i,b-a,8,['f6b997','f7c09e','f9c7a9'][(i/8)%3]);L(a,i,0,b,i,0,'db9384');L(a,i,0,a,i+8,0,'df9885');L(a+1,i+1,0,b,i+1,0,'ffcfaa')}
block(-2,0,0,2,184,96,cream,'f29d85','ffdec0')
block(0,-2,0,184,2,96,cream,'bc7884')
for(let x=2;x<184;x+=8)L(x,0,1,x,0,95,'c78089')
block(0,0,0,2,184,6,light);block(0,0,0,184,2,6,light)
function left(y,z,w,h,col,x=1){block(x,y,z,0,w,h,col,col,col)}
function right(x,z,w,h,col,y=1){block(x,y,z,w,0,h,col,col,col)}
left(58,33,69,53,rose);left(61,36,63,47,cream,2)
for(let j=0;j<2;j++)for(let k=0;k<2;k++){let y=64+j*30,z=39+k*21;left(y,z,26,19,k?'846699':'e69998',3);for(let i=0;i<5;i++)dot(...P(4,y+3+i*5,z+3+i*i%13),cream)}
block(0,55,30,7,76,3,cream)
for(let y of [53,112]){left(y,28,18,59,'85afa2',6);for(let i=1;i<17;i+=5)L(7,y+i,29,7,y+i,86,'60938b')}
block(1,49,87,6,85,2,light)
for(let y of [19,145]){left(y,45,22,29,dark);left(y+2,47,18,25,cream,2);left(y+5,51,12,12,'ed927c',3);dot(...P(4,y+8,68),'ffb447',4,4)}
right(130,0,42,76,dark);right(133,1,36,72,'dc8b76',2);right(137,31,28,37,'e99e82',3);right(137,7,28,18,'d98574',3);dot(...P(3+137,5,29),ink,5,5);dot(...P(140,5,30),'ffe594',4,4)
for(let i=0;i<120;i++){let [u,v]=P(i,2,88-11*Math.sin(Math.PI*i/120));dot(u,v,ink);if(i%12===6){dot(u-4,v-2,'ffd88940',9,10);dot(u-1,v+1,'ffca62',3,4);dot(u,v+1,'ffffdd',2,3)}}
}
function pot(x,y,z){block(x,y,z,9,9,9,cream,'f79972');for(let i=0;i<18;i++){let [u,v]=P(x+5,y+5,z+9);dot(u+Math.sin(i*5)*7-2,v-3-i%10,'446366',5,6);dot(u+Math.sin(i*5)*7-2,v-3-i%10,['acd276','739968','648966'][i%3],4,4)}}
const names='침대 소파 식탁 의자 책상 옷장 서랍장 책장 TV 냉장고 조리대 조명 러그 방석 밥그릇 화분 인형 액자 오디오 시계'.split(' ')
const dims=[[3,5],[4,2],[3,2],[2,2],[4,2],[3,2],[2,2],[3,2],[3,2],[2,2],[4,2],[1,1],[5,4],[3,2],[1,1],[2,2],[1,1],[2,1],[2,1],[1,1]]
function size(o){let [w,d]=dims[o.k];return o.r?[d,w]:[w,d]}
function item(o){
let {x,y,k,t,v,r}=o,[w,d]=dims[k].map(a=>a*16-4),a=['ad83ae','76b4a0','f7b05d'][v],b=['79547d','497b76','b86756'][v],c=['ffe0d9','ceefe0','fff2b2'][v],h=9+5*t
g.save();g.translate(200+(x-y)*16,114+(x+y)*8);g.scale(r?-1:1,1);g.translate(-200,-110)
const B=block,M=mat
M(0,0,w+3,d+3,'81395345')
if(k===0){
if(t)B(0,0,0,w,4,23+t*6,c,a,b)
B(0,2,0,w,d-2,h,cream,c,b);B(5,6,h,w-10,16,5,cream,c);B(0,25,h-5,w,d-25,8,a,b,b);B(0,25,h+3,w,7,2,c,a)
for(let i=7;i<w;i+=14)for(let j=40;j<d;j+=13){let [u,v]=P(i,j,h+4);dot(u-2,v,c,5);dot(u,v-1,c,1,3)}
}else if(k===1||k===3){
B(0,0,0,w,d,13,c,a,b);B(0,0,13,w,6,15+t*4,a,b,b)
if(k===1){for(let i of [0,w-6])B(i,5,13,6,d-5,8,c,a);if(t)B(8,8,13,12,6,11,cream,c)}
}else if([2,4,8,10].includes(k)){
for(let i of [2,w-6])for(let j of [2,d-6])B(i,j,0,4,4,20,a,b)
B(0,0,19,w,d,4,c,a,b)
if(k===4||k===8){let l=k===4?24:36;B(4,3,23,l,4,20+t*3,a,ink);B(6,8,26,l-4,0,14+t*3,b,a);if(k===4){B(9,14,23,19,7,1,cream);pot(44,9,23)}}
if(k===2||k===10){B(7,7,23,15,13,2,cream);B(10,9,25,8,7,2,light);if(k===10){B(33,6,23,21,15,2,b);B(36,9,25,13,9,9,cream,a)}}
}else if([5,6,7,9].includes(k)){
let H=(k===6?25:48)+6*t;B(0,0,0,w,d,H,c,a,b)
if(k===7){for(let j=3;j<H-12;j+=16){B(2,d,j,w-4,0,14,b,b);for(let i=4;i<w-7;i+=5)B(i,d,j,4,3,8+i%6,cream,[a,rose,c][i%3])}}
else if(k===5){B(2,d,2,w/2-2,0,H-4,c,c);B(w/2,d,2,w/2-2,0,H-4,c,c);B(w/2-2,d,H/2,4,2,2,b)}
else if(k===9){B(1,d,H-18,w-2,0,17,c,c);B(4,d+1,H-15,7,1,2,b)}
else{for(let i=1;i<H-6;i+=9){B(1,d,i,w-2,0,8,c,c);B(12,d+1,i+4,5,1,1,b)}pot(8,8,H)}
}else if(k===11){B(1,1,0,10,10,3,b);B(5,5,3,2,2,h+9,c);B(0,0,h+12,12,12,11,cream,'ffd274',a)}
else if(k===12){M(0,0,w,d,b);M(2,2,w-4,d-4,a);M(5,5,w-10,d-10,c);M(7,7,w-14,d-14,a);for(let i=10;i<w-6;i+=12)for(let j=10;j<d-6;j+=12)M(i,j,t+2,t+2,c)}
else if(k===13){for(let [W,H,col] of [[35,17,ink],[34,16,b],[33,14,a],[25,11,c]])for(let i=-H;i<=H;i++){let l=Math.round(W*Math.sqrt(1-i*i/H/H));dot(216-l,128+i-(H<16?4:0),col,2*l+1)}}
else if(k===14){B(0,0,0,w,d,6,c,a);M(2,2,8,8,dark,6)}
else if(k===15){B(7,7,0,13,13,h,c,a);pot(9,9,h)}
else if(k===16){B(1,1,0,10,10,9,a,c);B(0,0,9,12,12,11,c,a);for(let i of [0,9]){B(i,6,20,3,3,3,c);dot(...P(i+2,13,15),ink,2,2)}}
else if(k===17){B(0,3,0,w,4,25,b,a);B(3,8,3,w-6,0,19,c,c);for(let i=6;i<23;i+=6)B(i,9,5,4,1,8+i%5,b,b)}
else if(k===18){B(0,0,0,w,d,15,c,b);for(let i of [3,18])B(i,d,4,6,1,7,a,ink)}
else{B(0,0,0,w,d,19,a,b);B(1,d,6,10,0,11,cream,cream);L(6,d,14,6,d,11);L(6,d,11,9,d,11)}
const gold='ffca70'
if(k===8&&o.lit){B(6,9,26,32,0,14+t*3,c,'7ac9c2');B(9,10,30,6,0,5,gold,gold);L(9,10,29,32,10,29,cream)}
if(k===11&&o.lit){let [u,v]=P(6,6,h+17);g.save();let grad=g.createRadialGradient(u,v,2,u,v,35);grad.addColorStop(0,'#ffef9ed9');grad.addColorStop(1,'#ffcc5500');g.fillStyle=grad;g.fillRect(u-35,v-35,70,70);g.restore()}
if(t){
 let trim=t===2?gold:cream
 switch(k){
 case 0:for(let x of [1,w-5]){B(x,0,0,4,4,28+6*t,c,a);B(x,0,28+6*t,4,4,3,trim)}if(t===2){B(4,7,h+5,15,10,5,a,b);B(24,7,h+5,15,10,5,a,b)}break
 case 1:case 3:for(let i=5;i<w;i+=10)dot(...P(i,7,24),trim,2,2);if(t===2)B(w-18,9,13,11,6,12,trim,a);break
 case 2:B(28,4,23,7,7,9,cream,a);if(t===2){B(29,16,23,10,9,2,c);pot(17,2,23)}break
 case 4:case 8:case 10:B(3,d-3,7,w-6,3,10,c,a);for(let j=6;j<w-5;j+=14)B(j,d,11,6,2,1,trim);if(t===2)B(0,0,23,w,2,6,trim,b);break
 case 5:case 6:case 7:case 9:{let z=(k===6?25:48)+6*t;B(-1,-1,z,w+2,d+2,3,trim,a);if(t===2){if(k===5)B(5,d+1,9,10,0,z-15,cream,'b9d6e6');else if(k===9)B(6,d+1,18,12,1,16,ink,'a4d6d7');else pot(w-12,5,z+3)}break}
 case 11:B(1,1,h+23,10,10,3,trim,a);if(t===2)B(4,4,h+26,4,4,4,gold);break
 case 12:for(let j=3;j<w;j+=4){L(j,d,0,j,d+3,0,trim);L(j,0,0,j,-3,0,trim)}if(t===2){M(23,15,30,30,b);M(25,17,26,26,trim);M(28,20,20,20,a)}break
 case 13:for(let j=-25;j<=25;j+=10)dot(216+j,118-Math.round(7*Math.sqrt(1-j*j/625)),trim,3,2);if(t===2){B(6,0,0,32,5,16,trim,a);B(13,0,16,18,4,5,c,a)}break
 case 14:B(0,0,6,w,3,t===2?18:5,trim,a);break
 case 15:pot(1,3,h);if(t===2)pot(17,10,h+4);break
 case 16:B(0,1,8,12,11,3,trim,b);if(t===2)B(3,3,21,6,4,5,gold,a);break
 case 17:B(0,1,25,w,5,t*2,trim,a);if(t===2)B(0,0,0,w,11,2,trim,b);break
 case 18:B(3,2,15,20,7,2,trim,a);if(t===2)L(19,4,17,27,4,30);break
 case 19:B(0,0,19,12,12,2,trim,a);if(t===2)for(let j of [1,8])B(j,4,21,4,5,4,gold,a)
 }
}
g.restore()}
