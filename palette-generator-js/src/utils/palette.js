export function clamp(n, min, max){ return Math.max(min, Math.min(max, n)) }
function hexToRgb(hex){ const n=parseInt(hex,16); return { r:(n>>16)&255, g:(n>>8)&255, b:n&255 } }
function rgbToHex(r,g,b){ return [r,g,b].map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase() }
export function randomHex(){ return Math.floor(Math.random()*0xFFFFFF).toString(16).padStart(6,'0').toUpperCase() }
export function generatePalette(seed){
  if(!/^[0-9A-Fa-f]{6}$/.test(seed)) seed = '6366F1'
  const {r,g,b}=hexToRgb(seed)
  const variants = [-40,-20,0,20,40,60].map((d)=>{
    const rr=clamp(r+d,0,255), gg=clamp(g+d,0,255), bb=clamp(b+d,0,255)
    return { hex: rgbToHex(rr,gg,bb) }
  })
  return variants
}
