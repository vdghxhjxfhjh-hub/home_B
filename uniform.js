// 아래 따옴표 사이에 업로드한 S01.webp의 공개 HTTPS 주소를 붙여 넣으세요.
const actorSampleURL = 'https://pub-31e46caf9d8c4402824d130dd67f78cf.r2.dev'

function loadGameActor(code) {
  const image = new Image()
  image.referrerPolicy = 'no-referrer'
  try {
    const url = new URL(actorSampleURL.trim())
    if (url.protocol !== 'https:' || url.hostname === 'dash.cloudflare.com' || url.username || url.password)
      throw new Error('공개 HTTPS 이미지 주소가 필요합니다.')
    const folder = url.pathname.replace(/[^/]+\.webp$/i, '').replace(/\/*$/, '/')
    url.pathname = folder + code + '.webp'
    image.onerror = () => console.warn('게임 이미지 로드 실패', code)
    image.src = url.href
  } catch (error) {
    if (code === 'checkout') console.error('uniform.js의 actorSampleURL에 공개 이미지 주소를 입력하세요.', error)
  }
  return image
}
const checkoutArt = loadGameActor('checkout')
function drawSale(slot,elapsed){
 const cycle=Math.floor(elapsed/5000),offset=elapsed%5000
 const idx=offset<1100?0:offset<2300?1:offset<3400?2:3
 const frame=slot.querySelector('canvas')
 if(!checkoutArt.naturalWidth||frame.dataset.pose===String(idx))return
 const g=frame.getContext('2d')
 g.clearRect(0,0,627,627)
 g.drawImage(checkoutArt,627*(idx%2),idx>=2?627:0,627,627,0,0,627,627)
 frame.dataset.pose=String(idx)
 frame.setAttribute('aria-label',['딸기우유를 집는 서하','바코드를 찍는 서하','계산대를 누르는 서하','딸기우유를 건네는 서하'][idx])
 slot.dataset.action=idx
 if(idx===1&&slot.dataset.sale!==String(cycle)){
   slot.dataset.sale=cycle
   note(91,.15,.045)
 }
}
