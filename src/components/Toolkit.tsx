import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { skills } from '../content'

export function Toolkit({motion}:{motion:boolean}) {
  const [active,setActive]=useState(0)
  const root=useRef<HTMLElement>(null)
  const [name,tools,service]=skills[active]
  useLayoutEffect(()=>{
    if(!motion || !root.current)return
    const ctx=gsap.context(()=>{
      gsap.fromTo('.toolkit-orbit',{scale:.15,rotate:-75,opacity:0},{scale:1,rotate:0,opacity:1,scrollTrigger:{trigger:root.current,start:'top 85%',end:'top 5%',scrub:.4}})
      gsap.fromTo('.toolkit-title',{yPercent:130,rotate:8,opacity:0},{yPercent:0,rotate:0,opacity:1,scrollTrigger:{trigger:root.current,start:'top 85%',end:'top 12%',scrub:.4}})
      gsap.fromTo('.toolkit-button',{y:25,opacity:.55},{y:0,opacity:1,stagger:.045,scrollTrigger:{trigger:root.current,start:'top 75%',end:'top 5%',scrub:.4}})
    },root)
    return()=>ctx.revert()
  },[motion])
  return <section id="expertise" ref={root} className="toolkit-experience" aria-labelledby="toolkit-title" tabIndex={-1}>
    <div className="toolkit-inner">
      <div className="toolkit-header"><span>What I create with</span><h2 id="toolkit-title" className="toolkit-title">Toolkit.</h2><span>Choose a discipline</span></div>
      <div className="toolkit-center">
        <div className="toolkit-orbit" aria-hidden="true">
          <svg viewBox="-200 -200 400 400" fill="none">
            {Array.from({length:18},(_,i)=><ellipse key={i} rx={45+active*4} ry={175} style={{transform:'rotate('+(i*(10+active*.75)+active*17)+'deg)'}}/>)}
          </svg>
          <div className="toolkit-core"/>
        </div>
        <div className="toolkit-group" key={active}>
          <h3>{name}</h3>
          <div className="toolkit-tags">{tools.split(', ').map((t,i)=><span key={t} style={{'--delay':i*.08+'s'} as React.CSSProperties}>{t}</span>)}</div>
          <p>{service}</p>
        </div>
      </div>
      <div className="toolkit-controls" role="group" aria-label="Explore technical disciplines">
        {skills.map(([n],i)=><button className="toolkit-button magnet" key={n} onClick={()=>setActive(i)} aria-pressed={active===i}>{n}</button>)}
      </div>
    </div>
  </section>
}
