import { useEffect, useState, useRef } from 'react'
import { rooms } from './rooms'
import { Arrow, DotLabel } from './Controls'

function Binding() {
  return <svg aria-hidden="true" viewBox="0 0 660 44" className="binding">
    <defs>
      <linearGradient id="silver" x1="0%" x2="94%" y1="50%" y2="43%">
        <stop stopColor="#22201e"/><stop offset=".14" stopColor="#faf9f5"/>
        <stop offset=".36" stopColor="#4c4742"/><stop offset=".62" stopColor="#eeeae2"/>
        <stop offset=".88" stopColor="#625f59"/><stop offset="1" stopColor="#322f2a"/>
      </linearGradient>
      <radialGradient id="hole"><stop stopColor="#000"/><stop offset=".8" stopColor="#231d15"/><stop offset="1" stopColor="#81786e"/></radialGradient>
      <g id="wire">
        <ellipse cx="3" cy="34" rx="5.6" ry="4.9" fill="#fff"/>
        <ellipse cx="3" cy="33" rx="5.6" ry="4.9" fill="url(#hole)"/>
        <g fill="none" strokeLinecap="round">
          <path d="M3 33C10 33 13 25 13 20" stroke="#251c1030" strokeWidth="5"/>
          <path d="M-6 15C-6 0 8 -1 9 16Q10 28 3 32" stroke="#231f1c" strokeWidth="4.8"/>
          <path d="M-6 15C-6 0 8 -1 9 16Q10 28 3 32" stroke="url(#silver)" strokeWidth="3.9"/>
          <path d="M-5 11Q1 1 6 11M8 14Q9 25 3 30" stroke="#ffffffdf" strokeWidth=".95"/>
        </g>
      </g>
    </defs>
    {Array.from({length:12},(_,i)=><use key={i} href="#wire" x={27+55*i}/>)}
  </svg>
}

function Paper({index,turn}: {index:number;turn:boolean}) {
  const role=rooms[index].role
  return <span className={'sheet'+(turn?' turning':'')} aria-hidden="true">
    <span className={'role role-'+index}>{role}</span>
    <span className="folio">0{index+1} / 0{rooms.length}</span>
  </span>
}

function Notebook({paused,page,setPage}:{paused:boolean; page:number;setPage:React.Dispatch<React.SetStateAction<number>>}) {
  const [held,setHeld]=useState(false)
  const [inView,setInView]=useState(true)
  const book=useRef<HTMLButtonElement>(null)
  const advance=()=>setPage(p=>p+1)
  useEffect(()=>{
    const io=new IntersectionObserver(entries=>setInView(entries[0].isIntersecting))
    io.observe(book.current!)
    return ()=>io.disconnect()
  },[])
  useEffect(()=>{
    if(paused || held || !inView) return
    const timer=window.setTimeout(advance,2900)
    return ()=>clearTimeout(timer)
  },[page,paused,held,inView])
  const current=page%rooms.length
  return <button ref={book} className="notebook" onClick={advance}
    onMouseEnter={()=>setHeld(true)} onMouseLeave={()=>setHeld(false)}
    onFocus={()=>setHeld(true)} onBlur={()=>setHeld(false)}
    aria-label={'Turn page. Current role: '+rooms[current].role}>
    <span className="book-cover" />
    <span className="pages" />
    <Paper index={current} turn={false}/>
    {page>0 && !paused && <Paper key={page} index={(page-1)%rooms.length} turn/>}
    <Binding/>
  </button>
}

export function Hero({paused}:{paused:boolean}) {
  const [page,setPage]=useState(0)
  return <section id="home" tabIndex={-1} aria-labelledby="intro" className="hero">
    <div className="wrap hero-stage">
      <div className="intro">
        <DotLabel>Full-stack developer</DotLabel>
        <h1 id="intro"><span>Hi, I’m Abdul<span className="sr-only"> Wahab</span>.</span><span>I am {/^[Aa]/.test(rooms[page%rooms.length].role)?'an':'a'}</span></h1>
        <div className="flip-area"><Notebook paused={paused} page={page} setPage={setPage}/></div>
        <div className="actions">
          <a className="pill" href="#contact">Start a project <span><Arrow angle={-45}/></span></a>
          <a className="more" href="#work">See my work <Arrow angle={90}/></a>
        </div>
      </div>
      <figure className="portrait">
        <img src="/abdul-wahab.webp" width="1024" height="1536" fetchPriority="high" alt="Abdul Wahab in a charcoal suit"/>
        <a href="#story">My story <Arrow angle={45}/></a>
      </figure>
      <div className="status">
        <span><i/>Available for work</span>
        <a href="#work">Scroll to explore <Arrow angle={90}/></a>
        <span>Based in Pakistan</span>
      </div>
    </div>
  </section>
}
