import { useEffect, useRef, useState } from 'react'
import { Arrow } from './Controls'
import { rooms } from './rooms'

export function Doors({paused}: {paused:boolean}) {
  const [hover,setHover]=useState<number|null>(null)
  const [opening,setOpening]=useState<number|null>(null)
  const hall=useRef<HTMLElement>(null)
  const active=opening??hover

  useEffect(()=>{
    const node=hall.current!
    const io=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting) {
        node.classList.add('visible')
        io.disconnect()
      }
    },{threshold:.09})
    io.observe(node)
    return ()=>io.disconnect()
  },[])

  useEffect(()=>{
    if(opening===null) return
    const enter=window.setTimeout(()=>{
      setOpening(null)
      setHover(null)
      history.replaceState(null,'','#work')
      location.hash=rooms[opening].id
    },paused?0:850)
    const cancel=()=>setOpening(null)
    const onKey=(event:KeyboardEvent)=>{if(event.key==='Escape') cancel()}
    window.addEventListener('keydown',onKey)
    window.addEventListener('hashchange',cancel)
    return ()=>{
      clearTimeout(enter)
      window.removeEventListener('keydown',onKey)
      window.removeEventListener('hashchange',cancel)
    }
  },[opening,paused])

  return <section id="work" aria-labelledby="doors-title" className="hall" ref={hall} tabIndex={-1}>
    <div className="wrap">
      <h2 id="doors-title">Magic happens behind the doors</h2>
      <div className={'door-row'+(active!==null?' exploring':'')}>
        {rooms.map((room,i)=><div key={room.id} style={{'--paint':room.hue,'--n':i} as React.CSSProperties}
          className={'threshold'+(active===i?' selected':'')+(opening===i?' entering':'')}>
          <a className="door-link" href={'#'+room.id} aria-label={'Open '+room.title}
            onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(i)}} onPointerLeave={()=>setHover(null)}
            onFocus={e=>{if(e.target.matches(':focus-visible'))setHover(i)}} onBlur={()=>setHover(null)}
            onClick={e=>{
              if(paused || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
              e.preventDefault()
              if(opening===null) setOpening(i)
            }}>
            <span className="jamb">
              <span className="door">
                <span className="plate"><i/>{room.lines[0]}<br/>{room.lines[1]}<i/></span>
                <span className="handle"/><span className="lock"/>
              </span>
            </span>
            <span className="open-tag">Open door <Arrow angle={-45}/></span>
          </a>
          <div className="service" aria-hidden={active!==i}>
            <h3>{room.title}</h3>
            <p>What I build</p>
            <ul>{room.services.map(item=><li key={item}><span>✓</span>{item}</li>)}</ul>
          </div>
        </div>)}
      </div>
    </div>
    <div className={'door-shade'+(opening!==null?' entering':'')}/>
  </section>
}
