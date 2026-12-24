import { useLayoutEffect, useRef, useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects, type Project } from '../content'
import { goTo } from '../hooks/motion'
import { Preview } from './Preview'

const count = projects.length
const desktop = '(min-width: 961px) and (min-height: 670px) and (pointer: fine)'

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
  const section = useRef<HTMLElement>(null)
  const pin = useRef<ScrollTrigger | null>(null)
  const [active, setActive] = useState<number | null>(null)
  const [open, setOpen] = useState<Project | null>(null)

  useLayoutEffect(() => {
    if (!motion) return
    const mm = gsap.matchMedia()
    mm.add({ desktop, stack: 'all' }, context => {
      const cards = gsap.utils.toArray<HTMLElement>('.project', section.current)
      const devices = cards.map(card => card.querySelector<HTMLElement>('.device-stage')!)
      if (!context.conditions?.desktop) {
        devices.forEach(device => {
          gsap.from(device, { yPercent: 9, scale: .93, ease: 'none',
            scrollTrigger: { trigger: device, start: 'top 96%', end: 'center 55%', scrub: true } })
        })
        return
      }
      // CSS holds the viewport in place. The timeline leaves reading time
      // at each stop, then moves the scene and device at different speeds.
      section.current!.style.setProperty('--slides', String(count))
      section.current!.classList.add('pinned')
      const timeline = gsap.timeline({ paused: true })
      cards.forEach((card, i) => {
        gsap.set(card, { xPercent: i === 0 ? 0 : 112 })
        if (i === 0) return
        const at = (i - 1) + .2
        timeline.to(cards[i - 1], { xPercent: -112, duration: .6, ease: 'power2.inOut' }, at)
          .to(card, { xPercent: 0, duration: .6, ease: 'power2.inOut' }, at)
          .fromTo(devices[i], { xPercent: 18, rotate: 5, scale: .85 },
            { xPercent: 0, rotate: 0, scale: 1, duration: .82, ease: 'power2.out' }, at - .08)
      })
      timeline.to({}, { duration: .06 }, count - 1 - .06)
      let last = -1
      function show(trigger: ScrollTrigger) {
        timeline.progress(trigger.progress)
        const idx = Math.round(trigger.progress * (count - 1))
        if (idx !== last) { last = idx; setActive(idx) }
      }
      pin.current = ScrollTrigger.create({
        trigger: section.current, start: 'top top', end: 'bottom bottom',
        onUpdate: show, onRefresh: show, invalidateOnRefresh: true,
      })
      show(pin.current)
      // Settle only when scrolling stops in the middle of a transition.
      const settle = () => {
        const trigger = pin.current
        if (!trigger?.isActive || document.querySelector('dialog[open]')) return
        const progress = trigger.progress * (count - 1)
        const nearest = Math.round(progress)
        if (Math.abs(progress - nearest) > .21) {
          goTo(trigger.start + nearest * (trigger.end - trigger.start) / (count - 1), false, .44)
        }
      }
      ScrollTrigger.addEventListener('scrollEnd', settle)
      return () => {
        ScrollTrigger.removeEventListener('scrollEnd', settle)
        section.current?.classList.remove('pinned')
        pin.current = null
        setActive(null)
      }
    }, section)
    return () => mm.revert()
  }, [motion])

  function select(index: number) {
    const trigger = pin.current
    if (!trigger) return
    goTo(trigger.start + (trigger.end - trigger.start) * index / (count - 1))
  }

  return (
    <section id="work" className="work chapter" ref={section} aria-labelledby="work-title" tabIndex={-1}>
      <div className="stage">
        <div className="shell stage-body">
          <div className="work-top">
            <h2 className="display" id="work-title">Selected <em>work.</em></h2>
            <div className="picker" role="group" aria-label="Choose a project">
              {projects.map((p,i) => <button key={p.id} aria-label={`Show ${p.name}`}
                aria-pressed={i === active} onClick={() => select(i)}>0{i+1}</button>)}
            </div>
          </div>
          <div className="project-rail">
            {projects.map((project, index) =>
              <article className="project" key={project.id} inert={active !== null && active !== index}>
                <div className="artwork">
                  <Preview project={project} />
                  <button aria-haspopup="dialog" className="open-preview" onClick={() => setOpen(project)}
                    aria-label={'Preview ' + project.name}><span className="plus" /></button>
                </div>
                <div className="project-copy">
                  <p className="eyebrow">{project.kind}</p>
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <Stack project={project} />
                  <div className="links">
                    <button aria-haspopup="dialog" aria-label={'Project details for ' + project.name} className="text-link" onClick={() => setOpen(project)}>Project details</button>
                    <a aria-label={'Visit site for ' + project.name} className="text-link" href={project.url} target="_blank" rel="noreferrer">Visit site</a>
                    <a aria-label={project.name + ' on GitHub'} className="text-link" href={project.repo} target="_blank" rel="noreferrer">GitHub</a>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </div>
      {open && <Details project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
