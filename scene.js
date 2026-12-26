// Stationary mountain panorama. Redraw only on resize or system theme change.
const night = matchMedia('(prefers-color-scheme: dark)')
function landscape() {
  const canvas = document.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const w = innerWidth, h = innerHeight, scale = Math.min(devicePixelRatio,2)
  canvas.width = w*scale
  canvas.height = h*scale
  ctx.scale(scale,scale)
  let seed = 11
  const random = () => (seed = seed*16807%2147483647)/2147483647
  const dark = night.matches
  const gradient = ctx.createLinearGradient(0,0,0,h)
  const colors = dark ? ['#0c1835','#334977','#855f79','#304979','#112747']
                      : ['#a7cbf1','#e1edfc','#ffd9bf','#aacee9','#82abc8']
  ;[0,.32,.64,.68,1].forEach((p,i) => gradient.addColorStop(p,colors[i]))
  ctx.fillStyle = gradient
  ctx.fillRect(0,0,w,h)
  if (dark) for(let i=0;i<320;i++) {
    ctx.fillStyle = 'rgba(255,255,255,'+random()+')'
    ctx.fillRect(random()*w,random()*h*.53,1.4,1.4)
  }
  const x = w*.85, y = w < 760 ? 181 : h*.19, radius = Math.min(w*.044,h*.039)
  const haze = ctx.createRadialGradient(x,y,0,x,y,radius*5)
  haze.addColorStop(0,dark?'#ffeada59':'#fff5dccc')
  haze.addColorStop(1,'#fff6dd00')
  ctx.fillStyle = haze
  ctx.fillRect(0,0,w,h)
  ctx.fillStyle = '#fff9e8'
  ctx.beginPath()
  ctx.arc(x,y,radius,0,Math.PI*2)
  ctx.fill()
  const peaks = dark ? ['#62638a','#484e76','#283f68','#182d4f','#0e1c38']
                     : ['#c7cfe1','#b3c5da','#98b6d2','#7da3c1','#87a9c7']
  peaks.forEach((color,i) => {
    ctx.beginPath()
    const base = h*(.66+i*.03)
    ctx.moveTo(0,base)
    for(let u=0;u<=w;u++) {
      const t = u/w
      const ridge = .055*Math.sin(t*9+i*2)+.021*Math.sin(t*29+i)+.009*Math.cos(t*68+i)
      const side = Math.pow(Math.abs(t-.53)*1.8,1.6)
      const height = Math.max(0,.21-i*.063+side*.23+ridge+random()*.005)
      ctx.lineTo(u,base-height*h)
    }
    ctx.lineTo(w,base)
    ctx.fillStyle = color
    ctx.fill()
  })
  for(let i=0;i<700;i++) {
    const t = random()
    ctx.fillStyle = '#ffffff30'
    ctx.fillRect(random()*w,h*(.79+.21*t),random()*w*.06,random()+.3)
  }
}
night.addEventListener('change',landscape)
window.addEventListener('resize',landscape)
landscape()