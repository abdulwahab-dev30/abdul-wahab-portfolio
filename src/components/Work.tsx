import { useLayoutEffect, useRef, useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { projects, type Project } from '../content'
import { Preview } from './Preview'


function Stack({ project }: { project: Project }) {
  return <ul className="stack" aria-label="Technologies">{project.stack.map(tech => <li key={tech}>{tech}</li>)}</ul>
}

function Details({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog ref={dialog} className="details" aria-labelledby="detail-title"
      onClose={onClose} onClick={e => { if (e.target === dialog.current) dialog.current.close() }} data-lenis-prevent="">
      <div className="detail-inner">
        <button className="close" aria-label="Close project" onClick={() => dialog.current?.close()} />
        <Preview project={project} />
        <div className="detail-copy">
          <p className="eyebrow">{project.kind}</p>
          <h2 id="detail-title">{project.name}</h2>
          <p>{project.summary}</p>
          <h3>My contribution</h3>
          <p>{project.contribution} {project.detail}</p>
          <Stack project={project} />
          <div className="links">
            <a className="primary" href={project.url} target="_blank" rel="noreferrer">Visit site</a>
            <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </div>
    </dialog>
  )
}

export function Work({ motion }: { motion: boolean }) {
  const section=useRef<HTMLElement>(null)
  const [active,setActive]=useState(0)
  const [open,setOpen]=useState<Project|null>(null)
  const [hovered,setHovered]=useState(false)
  const preview=projects[active]
  useLayoutEffect(()=>{
    if(!motion || !section.current)return
    const el=section.current
    const ctx=gsap.context(()=>{
      const tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top 95%',end:'top top',scrub:.45}})
      tl.fromTo('.gallery-veil',{clipPath:'circle(108% at 50% 50%)'},{clipPath:'circle(0% at 50% 50%)',duration:1.05,ease:'power2.inOut'},0)
        .fromTo('.gallery-title',{yPercent:80,rotation:-9,opacity:0},{yPercent:0,rotation:0,opacity:1,duration:.65},.28)
        .fromTo('.project-choice',{yPercent:100,rotation:(i)=>Math.cos(i)*9,opacity:0},{yPercent:0,rotation:0,opacity:1,stagger:.14,duration:.55},.5)
        .fromTo('.gallery-float',{scale:.12,yPercent:55,rotate:(i)=>i%2?37:-37,opacity:0},{scale:1,yPercent:0,rotate:0,opacity:1,stagger:.12,duration:.8},.6)
        .fromTo('.gallery-caption',{y:25,opacity:0},{y:0,opacity:1,duration:.5},1.05)

    },el)
    return()=>ctx.revert()
  },[motion])
  useEffect(()=>{
    const el=section.current
    if(!el||!motion||!matchMedia('(hover:hover) and (pointer:fine)').matches)return
    const move=(e:PointerEvent)=>{
      const r=el.querySelector('.gallery-sticky')!.getBoundingClientRect()
      const x=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width*.5)/(r.width*.5)))
      const y=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height*.5)/(r.height*.5)))
      el.style.setProperty('--mouse-x',String(x));el.style.setProperty('--mouse-y',String(y))
    }
    el.addEventListener('pointermove',move,{passive:true})
    return()=>el.removeEventListener('pointermove',move)
  },[motion])
  return <section id="work" ref={section} className={'work-gallery'+(motion?' animated':'')+(hovered?' hovering':'')} aria-labelledby="work-title" tabIndex={-1}>
    <div className="gallery-sticky">
      <div className="gallery-veil" aria-hidden="true"/>
      <div className="gallery-cloud" aria-hidden="true">
        {projects.map((p,i)=><div className={'gallery-float float-'+i+(i===active?' selected':'')} key={p.id}>
          <div className="floating-card"><Preview project={p}/></div>
        </div>)}
      </div>
      <h2 className="gallery-title" id="work-title">Projects.</h2>
      <div className="gallery-index" role="group" aria-label="Explore selected projects">
        {projects.map((p,i)=><button key={p.id} className={'project-choice'+(i===active?' active':'')} aria-pressed={i===active}
          onPointerEnter={e=>{if(e.pointerType==='mouse'){setActive(i);setHovered(true)}}}
          onPointerLeave={()=>setHovered(false)} onFocus={()=>setActive(i)}
          onClick={()=>{setActive(i); if(matchMedia('(min-width:901px) and (hover:hover) and (pointer:fine)').matches)setOpen(p)}}>{p.name}<span className="project-marker">0{i+1}</span></button>)}
      </div>
      <div className="gallery-mobile-art" key={preview.id}><Preview project={preview}/></div>
      <div className="gallery-caption">
        <div className="gallery-caption-text" key={preview.id}><p>{preview.kind}</p><span>{preview.stack.join(' · ')}</span></div>
        <button className="gallery-detail magnet" aria-haspopup="dialog" onClick={()=>setOpen(preview)}>View project <span aria-hidden="true">+</span></button>
      </div>
    </div>
    {open && <Details project={open} onClose={()=>setOpen(null)}/>}
  </section>
}
