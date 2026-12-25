import { useEffect, useRef } from 'react'

// A perspective-projected metallic wire sculpture, no GPU or external asset required.
export function Field({ motion }: { motion: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = canvas.current!, ctx = el.getContext('2d')
    if (!ctx) return
    let frame = 0, visible = true, width = 0, height = 0, time = 0, last = 0, px = 0, py = 0, tx = 0, ty = 0
    const tau = Math.PI * 2
    function render(now: number) {
      if (!ctx) return
      time += motion && last ? Math.min((now-last)/1000,.045) : 0
      last = now
      px += (tx-px)*.065; py += (ty-py)*.065
      ctx.clearRect(0,0,width,height)
      const size = Math.min(width,height) * .255, a = time*.32 + px*.55, b = -.28 + py*.42 + Math.sin(time*.3)*.16
      const project = (u:number,v:number) => {
        const wave = .18 * Math.sin(u*3 + time*.65)
        const r = 1.22 + (.42 + wave)*Math.cos(v)
        let x = r*Math.cos(u), y = r*Math.sin(u), z = (.42 + wave)*Math.sin(v) + .23*Math.sin(u*3+time*.4)
        let xx = x*Math.cos(a)+z*Math.sin(a), zz = -x*Math.sin(a)+z*Math.cos(a)
        let yy = y*Math.cos(b)-zz*Math.sin(b)
        zz = y*Math.sin(b)+zz*Math.cos(b)
        const p = 5/(5-zz)
        return [width*.5 + xx*size*p,height*.5 + yy*size*p,zz]
      }
      for(let axis=0;axis<2;axis++) {
        const lines = axis===0?38:28, steps = axis===0?110:78
        for(let i=0;i<lines;i++) {
          ctx.beginPath()
          let depth=0
          for(let j=0;j<=steps;j++) {
            const [x,y,z] = project(axis===0?tau*j/steps:tau*i/lines,axis===0?tau*i/lines:tau*j/steps)
            depth += z
            if(j===0) ctx.moveTo(x,y); else ctx.lineTo(x,y)
          }
          const alpha=.18+Math.max(0,Math.min(1,(depth/(steps+1)+.95)*.47))*.45
          ctx.strokeStyle = 'rgba(212,187,140,'+alpha+')'
          ctx.lineWidth=axis===0?.9:.58; ctx.stroke()
        }
      }
      // Concentric guide rings are deliberately understated.
      ctx.beginPath(); ctx.ellipse(width*.5,height*.5,size*1.93,size*1.93,0,0,tau)
      ctx.strokeStyle='rgba(234,232,225,.13)'; ctx.setLineDash([3,8]); ctx.stroke(); ctx.setLineDash([])
      if(motion && visible && !document.hidden) frame=requestAnimationFrame(render)
    }
    function stop(){cancelAnimationFrame(frame)}
    function start(){stop();last=0;render(performance.now())}
    const resize = () => { const b=el.getBoundingClientRect(); width=b.width;height=b.height;const dpr=Math.min(devicePixelRatio,1.7);el.width=Math.max(1,Math.round(width*dpr));el.height=Math.max(1,Math.round(height*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);start() }
    const observer = new ResizeObserver(resize);observer.observe(el)
    const intersection = new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visible?start():stop()});intersection.observe(el)
    const pointer = (ev:PointerEvent)=>{if(ev.pointerType==='mouse'){tx=ev.clientX/innerWidth*2-1;ty=ev.clientY/innerHeight*2-1}}
    const visibility=()=>document.hidden?stop():start()
    if(motion) window.addEventListener('pointermove',pointer,{passive:true})
    document.addEventListener('visibilitychange',visibility)
    resize()
    return ()=>{stop();observer.disconnect();intersection.disconnect();window.removeEventListener('pointermove',pointer);document.removeEventListener('visibilitychange',visibility)}
  },[motion])
  return <canvas className="field-canvas" ref={canvas} aria-hidden="true"/>
}
