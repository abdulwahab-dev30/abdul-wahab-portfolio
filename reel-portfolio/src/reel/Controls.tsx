import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { rooms } from './rooms'

export function Arrow({angle = 0}: {angle?: number}) {
  return <svg className="arrow" width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
    aria-hidden="true" style={{transform:'rotate('+angle+'deg)'}}>
    <path d="M3 12h17M13 5l7 7-7 7"/>
  </svg>
}

export function DotLabel({children}: {children: React.ReactNode}) {
  return <p className="eyeline"><i/>{children}</p>
}

const time = new Intl.DateTimeFormat('en-US', {timeZone:'Asia/Karachi', hour:'numeric', minute:'2-digit'})
function Clock() {
  const [now, setNow] = useState(() => time.format(new Date()))
  useEffect(() => {
    const id = window.setInterval(() => setNow(time.format(new Date())), 10000)
    return () => clearInterval(id)
  }, [])
  return <span className="clock">Pakistan <i/> {now}</span>
}

const nav = [
  {id:'home', title:'Home'}, ...rooms,
  {id:'skills', title:'Skills'}, {id:'story', title:'My Story'}, {id:'contact', title:'Contact'}
]
interface NavigationProps {
  active: string
  paused: boolean
  toggleMotion: () => void
}
export function Header({active, paused, toggleMotion}: NavigationProps) {
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  const bar = useRef<HTMLElement>(null)
  useEffect(() => {
    const onScroll = () => bar.current?.classList.toggle('raised',window.scrollY > 20)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        menu.current?.focus()
      }
    }
    const outside = (e: globalThis.PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(false)
    }
    onScroll()
    window.addEventListener('scroll',onScroll,{passive:true})
    window.addEventListener('keydown',onKey)
    window.addEventListener('pointerdown',outside)
    return () => {
      window.removeEventListener('scroll',onScroll)
      window.removeEventListener('keydown',onKey)
      window.removeEventListener('pointerdown',outside)
    }
  },[open])
  return <header ref={bar} className={'topbar'+(open?' expanded':'')}
    onBlur={e => {if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)}}>
    <div className="wrap">
      <button ref={menu} className="menu" aria-expanded={open} aria-controls="site-links" onClick={()=>setOpen(!open)}>
        <span aria-hidden="true"/>{open?'Close':'Menu'}
      </button>
      <nav id="site-links" aria-label="Main">
        {nav.map(({id,title})=><a key={id} href={'#'+id} onClick={()=>setOpen(false)}
          aria-current={active===id?'location':undefined}>{title}</a>)}
      </nav>
      <div className="utility">
        <Clock/>
        <button className="motion" onClick={toggleMotion} aria-pressed={!paused} aria-label="Animations">
          {paused?<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z"/></svg>:
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1h2.5v10H2zm5.5 0H10v10H7.5z"/></svg>}
          Motion {paused?'off':'on'}
        </button>
      </div>
    </div>
  </header>
}

type Drag = {id:number; x:number; y:number}
export function Cord({dark, toggle, paused}: {dark:boolean; toggle:()=>void; paused:boolean}) {
  const cord = useRef<HTMLDivElement>(null)
  const drag = useRef<Drag|null>(null)
  const [pull, setPull] = useState({x:0,y:0})
  const raf = useRef(0)
  const ignoreClick = useRef(false)
  useEffect(() => () => cancelAnimationFrame(raf.current),[])
  const release = (x:number,y:number) => {
    cancelAnimationFrame(raf.current)
    if (paused) {setPull({x:0,y:0}); return}
    const start = performance.now()
    const frame = (t:number) => {
      const dt = (t-start)/1000
      const fade = Math.exp(-4.7*dt)
      if (dt > 1.25) {setPull({x:0,y:0}); return}
      setPull({x:fade*(x*Math.cos(15*dt)+18*Math.sin(15*dt)),y:fade*y*Math.cos(23*dt)})
      raf.current = requestAnimationFrame(frame)
    }
    raf.current = requestAnimationFrame(frame)
  }
  function down(e: PointerEvent<HTMLButtonElement>) {
    if (e.button!==0 || !e.isPrimary) return
    cancelAnimationFrame(raf.current)
    ignoreClick.current=false
    drag.current={id:e.pointerId,x:e.clientX-pull.x,y:e.clientY-pull.y}
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function move(e:PointerEvent<HTMLButtonElement>) {
    const start=drag.current
    if (start?.id!==e.pointerId) return
    const maxX=window.innerWidth-(cord.current?.getBoundingClientRect().left??0)-16
    setPull({x:Math.max(-95,Math.min(maxX,e.clientX-start.x)),y:Math.min(120,Math.max(-8,e.clientY-start.y))})
  }
  function up(e:PointerEvent<HTMLButtonElement>) {
    if (drag.current?.id!==e.pointerId) return
    const dy=e.clientY-drag.current.y
    const distance=Math.hypot(e.clientX-drag.current.x,dy)
    drag.current=null
    ignoreClick.current = true
    if (e.type==='pointerup' && (dy>23 || distance<10)) toggle()
    release(pull.x,Math.max(23,pull.y))
  }
  return <div className="cord" ref={cord} style={{'--dx':pull.x+'px','--dy':pull.y+'px'} as React.CSSProperties}>
    <div className="thread" aria-hidden="true"/>
    <button className="knob" aria-label="Dark mode" aria-pressed={dark}
      title={dark?'Pull for light mode':'Pull for dark mode'} onPointerDown={down} onPointerMove={move}
      onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up}
      onClick={e=>{if (!ignoreClick.current || e.detail===0) {toggle();release(0,30)}}}>
      <span className="bead"/><span className="pull-hint">Pull me</span>
    </button>
  </div>
}
