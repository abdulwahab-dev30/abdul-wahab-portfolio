import { useEffect } from 'react'
import { Preview } from '../components/Preview'
import { Arrow } from './Controls'
import { rooms } from './rooms'
import type { Room, Work } from './rooms'

function Workflow({booking}:{booking:boolean}) {
  const items=booking?['Request received','Time reserved','Booking confirmed','Invoice created']:['Google Calendar','Stripe','QuickBooks']
  return <div className={'workflow'+(booking?' booking':'')} aria-hidden="true">
    <div className="workflow-window">
      <div className="window-top"><i/><i/><i/></div>
      <strong>{booking?'Booking activity':'Connected apps'}</strong>
      {items.map((name,i)=><div className="task" key={name} style={{'--i':i} as React.CSSProperties}>
        <span>{booking?'✓':name[0]}</span>{name}
        <small>{booking?'0'+(i+1):['Events','Payments','Invoices'][i]}</small>
      </div>)}
    </div>
  </div>
}

function Mockup({item}:{item: Work}) {
  if(item.id==='finance') return <Preview project={item}/>
  if(item.id==='bookings'||item.id==='systems') return <Workflow booking={item.id==='bookings'}/>
  return <div className="monitor">
    <div className={'display'+(item.id==='pulsekit'?' pulsekit-display':'')}>
      {item.id==='travel'?<img loading="lazy" src="/travel.webp" width="1536" height="1024" alt=""/>:item.id==='pulsekit'?<img loading="lazy" src="/pulsekit-overview.png" width="1440" height="1179" alt="Pulsekit dashboard showing sample data and response latency"/>:<Preview project={item}/>}
    </div>
    <span/>
  </div>
}

function Showcase({item}:{item: Work}) {
  const url='url' in item?item.url:undefined
  const repo='repo' in item?item.repo:undefined
  const label='urlLabel' in item?item.urlLabel:undefined
  const privateWork=item.id==='bookings'||item.id==='systems'
  return <article className="showcase">
    <div className="project-text">
      <p>{privateWork?'Private work':item.id==='namma'?'Collaboration case study':'Selected project'}</p>
      <h2>{item.name}</h2>
      <h3>{item.kind}</h3>
      <p>{item.summary}</p>
      <p>{item.contribution}</p>
      <ul>{item.stack.map(skill=><li key={skill}>{skill}</li>)}</ul>
      <details>
        <summary>Project notes</summary>
        <p>{item.detail}</p>
      </details>
      <div className="project-links">
        {url&&<a href={url} rel="noreferrer" target="_blank">{label??'Visit project'} <Arrow angle={-45}/></a>}
        {repo&&<a href={repo} rel="noreferrer" target="_blank">Source code <Arrow angle={-45}/></a>}
        {!url&&!repo&&<a href="#contact">Discuss a similar project <Arrow angle={-45}/></a>}
      </div>
    </div>
    <figure className="device-wrap">
      {url?<a href={url} aria-label={'Visit '+item.name} rel="noreferrer" target="_blank">
        <Mockup item={item}/>
      </a>:<Mockup item={item}/>}
      <figcaption>{item.preview}</figcaption>
    </figure>
  </article>
}

export function RoomPage({room}:{room:Room}) {
  const next=rooms[(rooms.indexOf(room)+1)%rooms.length]
  useEffect(()=>{
    const key=(e:KeyboardEvent)=>{
      if (e.key==='Escape' && !document.querySelector('.topbar.expanded')) location.hash='work'
    }
    window.addEventListener('keydown',key)
    return ()=>window.removeEventListener('keydown',key)
  },[])
  return <main className="room wrap" id={room.id} tabIndex={-1}>
    <a className="return" href="#work"><Arrow angle={180}/> Back to the doors</a>
    <h1>{room.title}</h1>
    <p>{room.intro}</p>
    {room.work.map(item=><Showcase key={item.id} item={item}/>)}
    <div className="next">
      <a href="#contact">Start a project <Arrow angle={-45}/></a>
      <a href={'#'+next.id}>{next.title}<Arrow/></a>
    </div>
  </main>
}
