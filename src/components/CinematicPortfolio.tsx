import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react'
import { email, github, projects, skills, journey } from '../content'
import type { Project } from '../content'
import { Preview } from './Preview'

const scenes = [
  { id: 'home', name: 'Home' }, { id: 'about', name: 'About' }, 
  { id: 'expertise', name: 'Expertise' }, { id: 'work', name: 'Projects' },
  { id: 'play', name: 'Lab' }, { id: 'client-work', name: 'Private work' }, { id: 'contact', name: 'Contact' }
]
const limit = (n: number) => Math.max(0, Math.min(scenes.length - 1, n))
const readScene = () => {
  const h = location.hash.slice(1)
  const map: Record<string, number> = { journey: 1, engineering: 1, integrations: 1, finance: 3, 'lead-finder': 3 }
  return limit(map[h] ?? Math.max(0, scenes.findIndex(s => s.id === h)))
}
const motionOff = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const pad = (n:number) => String(n).padStart(2,'0')
const ease = (v:number) => 1 - Math.pow(1-Math.max(0,Math.min(1,v)),3)

function Label({children}:{children:React.ReactNode}) { return <p className="cp-label"><i/>{children}</p> }
function Headline({children,className=''}:{children:React.ReactNode;className?:string}) {
  return <h2 className={'cp-headline cp-unmask '+className}>{children}</h2>
}
function Intro({finish}:{finish:()=>void}) {
  const ref=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const c=ref.current!, ctx=c.getContext('2d')!
    let raf=0, start=performance.now(), w=0,h=0,ratio=1
    let points:{x:number;y:number;dx:number;dy:number;alpha:number}[]=[]
    const resize=()=>{
      w=c.clientWidth;h=c.clientHeight;ratio=Math.min(devicePixelRatio,1.5);c.width=w*ratio;c.height=h*ratio
      ctx.setTransform(ratio,0,0,ratio,0,0)
      const glyph=document.createElement('canvas');glyph.width=w;glyph.height=h
      const g=glyph.getContext('2d',{willReadFrequently:true})!
      g.font='900 '+Math.min(w*.158,h*.20)+'px Arial, sans-serif'
      g.textAlign='center';g.textBaseline='middle';g.fillStyle='white'
      g.fillText('PORTFOLIO',w/2,h/2,w*.88)
      const pixels=g.getImageData(0,0,w,h).data
      points=[]
      const stride=w<600?4:6
      for(let y=0;y<h;y+=stride)for(let x=0;x<w;x+=stride)if(pixels[(y*w+x)*4+3]>100){
        const a=Math.random()*Math.PI*2, d=Math.random()*Math.max(w,h)*.7
        points.push({x,y,dx:Math.cos(a)*d,dy:Math.sin(a)*d,alpha:.5+Math.random()*.5})
      }
    }
    resize()
    const tick=(now:number)=>{
      const t=(now-start)/1000
      ctx.fillStyle='#050505';ctx.fillRect(0,0,w,h)
      const cx=w/2,cy=h/2
      if(t<.95){
        const p=Math.min(1,t/.75), y=cy-(1-p)*h*.36+Math.sin(p*Math.PI*3)*(1-p)*h*.08
        const glow=ctx.createRadialGradient(cx,y,0,cx,y,65)
        glow.addColorStop(0,'rgba(213,223,255,.21)');glow.addColorStop(1,'rgba(255,255,255,0)')
        ctx.fillStyle=glow;ctx.fillRect(cx-65,y-65,130,130);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(cx,y,5+3*ease(p),0,Math.PI*2);ctx.fill()
      } else {
        const gather=ease((t-.95)/1.08), fade=1-ease((t-2.5)/.5)
        for(const p of points){
          const x=cx+(p.x-cx)*gather+p.dx*Math.sin(Math.PI*gather)*.46
          const y=cy+(p.y-cy)*gather+p.dy*Math.sin(Math.PI*gather)*.46
          ctx.globalAlpha=p.alpha*fade;ctx.fillStyle='#f2f2f2';ctx.fillRect(x,y,w<600?2:3,w<600?2:3)
        }
        ctx.globalAlpha=1
      }
      if(t<3.05)raf=requestAnimationFrame(tick);else finish()
    }
    raf=requestAnimationFrame(tick)
    window.addEventListener('resize',resize)
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize)}
  },[finish])
  useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==='Escape')finish()};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[finish])
  return <div className="cp-intro" aria-label="Cinematic portfolio opening"><canvas ref={ref} aria-hidden="true"/><div className="cp-intro-brand">ABDUL WAHAB <sup>©</sup></div><div className="cp-intro-line"><i/></div><button className="cp-skip" onClick={finish}>SKIP INTRO <span>↗</span></button></div>
}

function Hero({go}:{go:(n:number)=>void}) {
  const face=useRef<HTMLDivElement>(null)
  return <div className="cp-hero" onPointerMove={e=>{
    if(e.pointerType!=='mouse'||motionOff())return
    const box=e.currentTarget.getBoundingClientRect()
    face.current?.style.setProperty('--mx', ((e.clientX-box.left)/box.width-.5)*16+'px')
    face.current?.style.setProperty('--my', ((e.clientY-box.top)/box.height-.5)*10+'px')
  }} onPointerLeave={()=>{face.current?.style.setProperty('--mx','0px');face.current?.style.setProperty('--my','0px')}}>
    <div className="cp-hero-backdrop" aria-hidden="true"/>
    <div className="cp-portrait" ref={face}>
      <img src="/hero-portrait-studio.webp" alt="Abdul Wahab" fetchPriority="high" width="1000" height="1250"/>
      <div className="cp-portrait-grain" aria-hidden="true"/>
    </div>
    <div className="cp-hero-index cp-fade"><span>DESIGN / DEVELOPMENT</span><span>INDEPENDENT DIGITAL CRAFT</span></div>
    <div className="cp-hero-type">
      <Label>FULL-STACK DEVELOPER · PAKISTAN</Label>
      <h1 aria-label="Abdul Wahab portfolio" className="cp-hero-title">{'PORTFOLIO'.split('').map((l,i)=><span key={i} aria-hidden="true" style={{'--letter':i} as CSSProperties}>{l}</span>)}</h1>
      <div className="cp-hero-caption cp-fade"><div><strong>Abdul Wahab</strong><span>Full-stack developer / Senior Bubble.io</span></div><button className="cp-arrow-link" onClick={()=>go(1)}>Discover my work <b>↘</b></button></div>
    </div>
  </div>
}

function About({go}:{go:(n:number)=>void}) {
  const [expanded,setExpanded]=useState<number|null>(null)
  return <div className="cp-content cp-about">
    <div className="cp-about-art" aria-hidden="true"><img src="/hero-portrait-studio.webp" alt="" width="1000" height="1250"/><span className="cp-coordinate">[ AW / 01 ]</span></div>
    <div className="cp-about-copy"><Label>01 / THE DEVELOPER</Label><Headline>I BUILD<br/>DIGITAL<br/><em>EXPERIENCES.</em></Headline><p className="cp-description cp-fade">I’m Abdul Wahab, a full-stack developer and senior Bubble.io specialist. I build web and mobile applications from the first interface to the infrastructure behind it.</p>
      <div className="cp-about-journey">{journey.map((j,i)=><div className="cp-journey-row" key={j.title} style={{'--delay':i*65+'ms'} as CSSProperties}><button onClick={()=>setExpanded(expanded===i?null:i)} aria-expanded={expanded===i}><span>{pad(i+1)}</span><strong>{j.title}</strong><b>{expanded===i?'−':'↘'}</b></button>{expanded===i&&<p>{j.description}</p>}</div>)}</div>
      <button className="cp-arrow-link" onClick={()=>go(2)}>Explore my capabilities <b>↗</b></button>
    </div>
  </div>
}

function Capabilities(){
  const [open,setOpen]=useState<number|null>(0)
  return <div className="cp-content cp-capabilities">
    <div className="cp-toolset cp-fade"><Label>02 / THE TOOLKIT</Label><div className="cp-tech-list">{[...new Set(skills.flatMap(s=>s[1].split(', ')))].map((name,i)=><span key={name} style={{'--delay':i*18+'ms'} as CSSProperties}>{name}{name==='Bubble.io'&&<i> SENIOR</i>}</span>)}</div></div>
    <div className="cp-cap-title"><p>THE STACK IS ONLY<br/>THE BEGINNING.</p><Headline>WHAT I<br/>CAN DO<span>.</span></Headline></div>
    <div className="cp-accordion">{skills.map(([name,tech,detail],i)=><div className={'cp-skill '+(i===open?'expanded':'')} key={name} style={{'--delay':i*60+'ms'} as CSSProperties}>
      <button aria-expanded={i===open} aria-controls={'skill-'+i} onClick={()=>setOpen(open===i?null:i)}><span>{pad(i+1)}</span><strong>{name}</strong><b>{i===open?'−':'↘'}</b></button>
      <div className="cp-skill-collapse" id={'skill-'+i} inert={i!==open}><div><p>{detail}</p><small>{tech}</small></div></div>
    </div>)}</div>
  </div>
}
function CaseModal({project,close}:{project:Project;close:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null)
  useEffect(()=>{const d=dialog.current!;d.showModal();return()=>{if(d.open)d.close()}},[])
  return <dialog className="cp-modal" ref={dialog} onClose={close} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}} aria-labelledby="cp-case-title">
    <div className="cp-modal-inner"><button className="cp-modal-close" onClick={()=>dialog.current?.close()} aria-label="Close case study">×</button><Preview project={project}/><div className="cp-case-copy"><Label>{project.kind} / CASE STUDY</Label><h2 id="cp-case-title">{project.name}</h2><p>{project.summary}</p><h3>WHAT I BUILT</h3><p>{project.contribution} {project.detail}</p><div className="cp-case-stack">{project.stack.map(s=><span key={s}>{s}</span>)}</div><div className="cp-actions"><a className="cp-primary" href={project.url} target="_blank" rel="noreferrer">Visit website ↗</a><a className="cp-outline" href={project.repo} target="_blank" rel="noreferrer">Source ↗</a></div></div></div>
  </dialog>
}
function ProjectGallery({open,still}:{open:(p:Project)=>void;still:boolean}){
  const [opening,setOpening]=useState<string|null>(null)
  const timer=useRef<number|undefined>(undefined)
  useEffect(()=>()=>clearTimeout(timer.current),[])
  const enter=(p:Project)=>{
    if(opening)return
    if(still||motionOff()){open(p);return}
    setOpening(p.id);timer.current=window.setTimeout(()=>{open(p);setOpening(null)},750)
  }
  return <div className="cp-content cp-gallery"><Label>03 / PUBLIC PROJECT ARCHIVE</Label><div className="cp-gallery-title"><Headline>SELECTED<br/>WORK<span>.</span></Headline><p className="cp-description cp-fade">Three products, three different problems. Open any project to see the experience and the engineering behind it.</p></div>
    <div className="cp-project-grid">{projects.map((p,i)=><div className="cp-project" key={p.id} style={{'--delay':i*100+'ms'} as CSSProperties}>
      <button className={'cp-door'+(opening===p.id?' cp-door-active':'')} onClick={()=>enter(p)} aria-label={'Open project door: '+p.name} aria-haspopup="dialog" aria-busy={opening===p.id}>
        <div className="cp-door-inner"><Preview project={p}/></div>
        <div className="cp-door-panel cp-door-left" aria-hidden="true"/><div className="cp-door-panel cp-door-right" aria-hidden="true"/>
        <div className="cp-door-face" aria-hidden="true"><span>PROJECT / {pad(i+1)}</span><b>{pad(i+1)}</b><span>OPEN CASE ↗</span></div>
      </button>
      <div className="cp-project-info"><div><strong>{p.name}</strong><small>{p.kind}</small></div><button onClick={()=>enter(p)} aria-label={'View '+p.name} className="cp-project-arrow">↗</button></div>
    </div>)}</div>
  </div>
}

function PixelLab(){
  const surface=useRef<HTMLCanvasElement>(null)
  const [playing,setPlaying]=useState(false)
  const [score,setScore]=useState(0)
  const [result,setResult]=useState('')
  const player=useRef(.5)
  const hold=useRef({left:false,right:false})
  const running=useRef(false)
  useEffect(()=>{
    const c=surface.current!,ctx=c.getContext('2d')!
    const W=760,H=350,cell=12,brick=10
    let raf=0, last=0, hits=0
    let x=W/2,y=H-55,vx=3.2,vy=-4.0
    const textMap=document.createElement('canvas');textMap.width=63;textMap.height=27
    const g=textMap.getContext('2d',{willReadFrequently:true})!
    g.fillStyle='#fff';g.font='900 15px monospace';g.textAlign='center';g.textBaseline='middle';g.fillText('BUILD',31.5,8);g.fillText('& SHIP',31.5,21)
    const data=g.getImageData(0,0,63,27).data
    const blocks:{x:number;y:number;live:boolean}[]=[]
    for(let j=0;j<27;j++)for(let i=0;i<63;i++)if(data[(j*63+i)*4+3]>100)blocks.push({x:i*cell+2,y:j*10+13,live:true})
    const draw=()=>{
      ctx.fillStyle='#080808';ctx.fillRect(0,0,W,H)
      ctx.fillStyle='#111';for(let i=0;i<W;i+=12)for(let j=0;j<H;j+=12)ctx.fillRect(i,j,1,1)
      for(let i=0;i<blocks.length;i++){const b=blocks[i];if(!b.live)continue;ctx.fillStyle=i%13===0?'#888':'#e8e8e8';ctx.fillRect(b.x,b.y,brick,brick*.78)}
      const p=player.current*W, width=100;ctx.fillStyle='#f26655';ctx.fillRect(Math.max(0,Math.min(W-width,p-width/2)),H-15,width,5)
      ctx.beginPath();ctx.fillStyle='#f26655';ctx.arc(x,y,5,0,Math.PI*2);ctx.fill()
    }
    draw()
    const tick=(t:number)=>{
      if(!running.current)return
      const f=last?Math.min(2,(t-last)/16.67):1;last=t
      if(hold.current.left)player.current=Math.max(.07,player.current-.014*f)
      if(hold.current.right)player.current=Math.min(.93,player.current+.014*f)
      x+=vx*f;y+=vy*f
      if(x<5){x=5;vx=Math.abs(vx)}else if(x>W-5){x=W-5;vx=-Math.abs(vx)}
      if(y<5){y=5;vy=Math.abs(vy)}
      for(const b of blocks){if(b.live&&x>b.x-4&&x<b.x+brick+4&&y>b.y-4&&y<b.y+brick*.78+4){b.live=false;hits++;vy=-vy;setScore(hits);break}}
      const paddle=Math.max(0,Math.min(W-100,player.current*W-50))
      if(vy>0&&y>=H-21&&y<=H-8&&x>paddle-5&&x<paddle+105){y=H-22;vy=-Math.abs(vy);vx=(x-paddle-50)/11}
      if(y>H+10||hits===blocks.length){running.current=false;setPlaying(false);setResult(hits===blocks.length?'Build complete.':'Try another run.');draw();return}
      draw();raf=requestAnimationFrame(tick)
    }
    if(playing){running.current=true;raf=requestAnimationFrame(tick)}
    const down=(e:KeyboardEvent)=>{if(!running.current)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();hold.current[e.key==='ArrowLeft'?'left':'right']=true}}
    const up=(e:KeyboardEvent)=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')hold.current[e.key==='ArrowLeft'?'left':'right']=false}
    window.addEventListener('keydown',down,true);window.addEventListener('keyup',up)
    return()=>{running.current=false;cancelAnimationFrame(raf);window.removeEventListener('keydown',down,true);window.removeEventListener('keyup',up)}
  },[playing])
  const move=(e:ReactPointerEvent<HTMLCanvasElement>)=>{const rect=e.currentTarget.getBoundingClientRect();player.current=Math.min(.94,Math.max(.06,(e.clientX-rect.left)/rect.width))}
  return <div className="cp-content cp-lab"><Label>04 / INTERACTIVE EXPERIMENT</Label><Headline>PLAY THE CODE<span>.</span></Headline><p className="cp-description">A tiny browser-built arcade. Move the paddle, break the pixels.</p><div className="cp-lab-machine"><div className="cp-machine-top"><span><i/> BUILD / SHIP</span><span>HITS {pad(score)}</span><span>CANVAS 2D</span></div><canvas ref={surface} width="760" height="350" onPointerDown={move} onPointerMove={move} aria-label="Pixel breakout playing field" data-game="true"/><div className="cp-machine-bottom"><span aria-live="polite">{result||'Drag or use ← → to control.'}</span><button className="cp-primary" onClick={()=>{if(playing){setPlaying(false);setResult('Paused.')}else{setScore(0);setResult('');setPlaying(true)}}}>{playing?'Stop run':'Start game'} <b>{playing?'■':'▶'}</b></button></div></div></div>
}

function PrivateWork({go}:{go:(n:number)=>void}){
  return <div className="cp-content cp-private"><div className="cp-private-art" aria-hidden="true"><div className="cp-lock"><svg viewBox="0 0 140 140" fill="none"><circle cx="70" cy="70" r="62"/><circle cx="70" cy="70" r="50" strokeDasharray="2 5"/><rect x="49" y="61" width="42" height="38" rx="4"/><path d="M56 61V47a14 14 0 0128 0v14M70 76v11"/></svg></div><span>RESTRICTED / CLIENT AUTHORIZATION REQUIRED</span></div><div><Label>05 / CLIENT CONFIDENTIALITY</Label><Headline>MORE THAN<br/>MEETS<br/><em>THE EYE.</em></Headline><p className="cp-description">Much of my professional development work is confidential. Client names, screenshots and proprietary details are not published here.</p><p className="cp-description">I can discuss my role, technical approach and approved examples during an interview.</p><button className="cp-arrow-link" onClick={()=>go(6)}>Discuss my experience <b>↗</b></button></div></div>
}
function Contact(){
  const [copied,setCopied]=useState(false)
  return <div className="cp-content cp-contact"><div><Label>06 / CONTACT</Label><Headline>LET’S BUILD<br/><em>SOMETHING</em><br/>THAT LASTS<span>.</span></Headline><p className="cp-description">Have a product in mind? Let’s talk about the interface, the code and everything in between.</p><div className="cp-actions"><a className="cp-primary" href={'mailto:'+email}>Start a conversation ↗</a><a className="cp-outline" href={github} target="_blank" rel="noreferrer">GitHub ↗</a></div></div><div className="cp-contact-card"><span className="cp-label"><i/> CONNECT DIRECTLY</span><div><small>EMAIL</small><a href={'mailto:'+email}>{email}</a></div><div><small>LOCATION</small><b>Pakistan · Remote</b></div><div><small>FOCUS</small><b>Full-stack &amp; no-code engineering</b></div><button className="cp-arrow-link" aria-live="polite" onClick={async()=>{try{await navigator.clipboard.writeText(email);setCopied(true)}catch{location.href='mailto:'+email}}}>{copied?'Email copied':'Copy email'} <b>↗</b></button></div></div>
}

export function CinematicPortfolio(){
  const [scene,setScene]=useState(readScene)
  const [intro,setIntro]=useState(()=>readScene()===0&&!motionOff())
  const [still,setStill]=useState(motionOff)
  const [selected,setSelected]=useState<Project|null>(null)
  const [menu,setMenu]=useState(false)
  const [direction,setDirection]=useState(1)
  const stage=useRef<HTMLElement>(null)
  const selectedRef=useRef(scene);selectedRef.current=scene
  const locked=useRef(0)
  const touch=useRef<{x:number;y:number;scroll:Element|null;top:number}|null>(null)
  const endIntro=useCallback(()=>setIntro(false),[])
  const change=useCallback((n:number)=>{
    const target=limit(n);if(target===selectedRef.current){setMenu(false);return}
    setDirection(target>selectedRef.current?1:-1);selectedRef.current=target;setScene(target);setMenu(false)
    history.replaceState(null,'',target===0?location.pathname+location.search:'#'+scenes[target].id)
    locked.current=performance.now()+650
  },[])
  useEffect(()=>{const onHash=()=>{setDirection(readScene()>=selectedRef.current?1:-1);setScene(readScene());setIntro(false)};window.addEventListener('hashchange',onHash);return()=>window.removeEventListener('hashchange',onHash)},[])
  useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)');const update=()=>{setStill(m.matches);if(m.matches)setIntro(false)};m.addEventListener('change',update);return()=>m.removeEventListener('change',update)},[])
  useEffect(()=>{
    const el=stage.current!
    const scrollable=(target:EventTarget|null)=>target instanceof Element?target.closest('.cp-content'):null
    const gameOrDialog=(target:EventTarget|null)=>target instanceof Element&&!!target.closest('dialog,[data-game]')
    const wheel=(e:WheelEvent)=>{
      if(intro||selected||menu)return
      if(gameOrDialog(e.target))return
      const dy=e.deltaY||e.deltaX;if(Math.abs(dy)<8)return
      const sc=scrollable(e.target);if(sc&&sc.scrollHeight>sc.clientHeight+2&&((dy>0&&sc.scrollTop+sc.clientHeight<sc.scrollHeight-2)||(dy<0&&sc.scrollTop>2)))return
      e.preventDefault();if(performance.now()<locked.current)return;change(selectedRef.current+(dy>0?1:-1))
    }
    const key=(e:KeyboardEvent)=>{
      if(intro||selected||menu||e.defaultPrevented||gameOrDialog(e.target))return
      if(['ArrowDown','ArrowRight','PageDown','ArrowUp','ArrowLeft','PageUp','Home','End'].includes(e.key)){
        e.preventDefault()
        const n=e.key==='Home'?0:e.key==='End'?scenes.length-1:selectedRef.current+(['ArrowDown','ArrowRight','PageDown'].includes(e.key)?1:-1)
        change(n)
      }
    }
    const start=(e:TouchEvent)=>{if(intro||selected||menu||gameOrDialog(e.target)){touch.current=null;return}const scroll=scrollable(e.target);touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY,scroll,top:scroll?.scrollTop??0}}
    const end=(e:TouchEvent)=>{if(!touch.current||performance.now()<locked.current)return;const a=touch.current;touch.current=null;if(a.scroll&&Math.abs(a.scroll.scrollTop-a.top)>5)return;const dx=a.x-e.changedTouches[0].clientX,dy=a.y-e.changedTouches[0].clientY;if(Math.max(Math.abs(dx),Math.abs(dy))<45)return;change(selectedRef.current+((Math.abs(dy)>Math.abs(dx)?dy:dx)>0?1:-1))}
    el.addEventListener('wheel',wheel,{passive:false});el.addEventListener('touchstart',start,{passive:true});el.addEventListener('touchend',end,{passive:true});window.addEventListener('keydown',key)
    return()=>{el.removeEventListener('wheel',wheel);el.removeEventListener('touchstart',start);el.removeEventListener('touchend',end);window.removeEventListener('keydown',key)}
  },[intro,selected,menu,change])
  const [mobileNav,setMobileNav]=useState(false)
  useEffect(()=>{const m=matchMedia('(max-width: 700px)');const update=()=>setMobileNav(m.matches);update();m.addEventListener('change',update);return()=>m.removeEventListener('change',update)},[])
  const content=[<Hero go={change}/>,<About go={change}/>,<Capabilities/>,<ProjectGallery open={setSelected} still={still}/>,<PixelLab/>,<PrivateWork go={change}/>,<Contact/>][scene]
  return <div className={'cp-app'+(still?' cp-still':'')+(intro?' cp-opening':'')} >
    <div className="cp-stage" inert={intro||selected!==null}>
      <header className="cp-header"><button className="cp-brand" onClick={()=>change(0)}>ABDUL WAHAB<span>.</span></button><nav aria-label="Portfolio sections" className={'cp-nav'+(menu?' cp-nav-open':'')} inert={mobileNav&&!menu}>{scenes.map((s,i)=><button key={s.id} aria-current={scene===i?'page':undefined} onClick={()=>change(i)}>{s.name}</button>)}</nav><button className="cp-menu" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label={menu?'Close navigation':'Open navigation'}>{menu?'CLOSE ×':'MENU ≡'}</button></header>
      <div className="cp-top-progress"><i style={{width:(scene+1)/scenes.length*100+'%'}}/></div>
      <main className="cp-main" ref={stage} aria-label={scenes[scene].name}>
        <section key={scene} className="cp-scene" style={{'--direction':direction} as CSSProperties}>{content}</section>
        <div className="cp-cut" key={'cut-'+scene} aria-hidden="true"/>
      </main>
      <footer className="cp-footer"><div className="cp-scene-counter"><b>{pad(scene+1)}</b><span>/ {pad(scenes.length)}</span></div><div className="cp-footer-middle">{scenes[scene].name.toUpperCase()} <i/> SWIPE TO EXPLORE</div><div className="cp-controls"><button className="cp-motion" title="Toggle motion" aria-label={still?'Enable motion':'Pause motion'} aria-pressed={still} onClick={()=>setStill(!still)}>{still?'▶':'Ⅱ'}</button><button onClick={()=>change(scene-1)} aria-label="Previous scene" disabled={scene===0}>↑</button><button onClick={()=>change(scene+1)} aria-label="Next scene" disabled={scene===scenes.length-1}>↓</button></div></footer>
    </div>
    {intro&&<Intro finish={endIntro}/>}
    {selected&&<CaseModal project={selected} close={()=>setSelected(null)}/>}
  </div>
}
