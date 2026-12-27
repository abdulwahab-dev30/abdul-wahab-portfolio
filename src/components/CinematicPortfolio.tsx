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
    let raf=0, start=performance.now(), w=0,h=0
    let points:{x:number;y:number;dx:number;dy:number;alpha:number;size:number}[]=[]
    const resize=()=>{
      w=c.clientWidth;h=c.clientHeight;const ratio=Math.min(devicePixelRatio,1.5)
      c.width=Math.round(w*ratio);c.height=Math.round(h*ratio);ctx.setTransform(ratio,0,0,ratio,0,0)
      const glyph=document.createElement('canvas');glyph.width=w;glyph.height=h
      const g=glyph.getContext('2d',{willReadFrequently:true})!
      g.font='900 '+Math.min(w*.15,h*.18)+'px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='white'
      g.fillText('ABDUL WAHAB',w/2,h/2,w*.88)
      const data=g.getImageData(0,0,w,h).data;points=[]
      const stride=w<600?3:5
      for(let y=0;y<h;y+=stride)for(let x=0;x<w;x+=stride)if(data[(y*w+x)*4+3]>100){
        const a=Math.random()*Math.PI*2,d=Math.random()*Math.max(w,h)*.55
        points.push({x,y,dx:Math.cos(a)*d,dy:Math.sin(a)*d,alpha:.54+Math.random()*.46,size:1.25+Math.random()*1.3})
      }
    }
    resize()
    const bounce=(x:number)=>{const n=7.5625,d=2.75;if(x<1/d)return n*x*x;if(x<2/d){x-=1.5/d;return n*x*x+.75}if(x<2.5/d){x-=2.25/d;return n*x*x+.9375}x-=2.625/d;return n*x*x+.984375}
    const tick=(now:number)=>{
      const t=(now-start)/1000,cx=w/2,cy=h/2
      ctx.fillStyle='#050505';ctx.fillRect(0,0,w,h)
      if(t<1.48){
        const unit=Math.min(w,h),d=unit*.32
        const y=t<.94?cy-d*(1-bounce(Math.min(1,t/.94))):cy
        const glow=ctx.createRadialGradient(cx,y,0,cx,y,unit*.14);glow.addColorStop(0,'rgba(216,222,255,.22)');glow.addColorStop(1,'rgba(255,255,255,0)')
        ctx.fillStyle=glow;ctx.fillRect(cx-unit*.15,y-unit*.15,unit*.3,unit*.3)
        ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(cx,y,unit*.012,0,Math.PI*2);ctx.fill()
        if(t>.93){const q=ease((t-.93)/.33);ctx.globalAlpha=q;const bh=unit*.055*q;ctx.fillRect(cx-unit*.008,y-unit*.021-bh,unit*.016,bh);ctx.globalAlpha=1}
      }else{
        const p=Math.max(0,Math.min(1,(t-1.48)/.96)),gather=ease(p),burst=Math.sin(p*Math.PI)
        for(const a of points){
          const x=cx+(a.x-cx)*gather+a.dx*burst*.72,y=cy+(a.y-cy)*gather+a.dy*burst*.72
          ctx.globalAlpha=a.alpha;ctx.fillStyle='#fff';ctx.fillRect(x,y,a.size,a.size)
        }
        ctx.globalAlpha=1
        if(t<1.72){const flash=(1-(t-1.48)/.24)*.65;ctx.fillStyle='rgba(245,248,255,'+flash+')';ctx.fillRect(0,0,w,h)}
      }
      if(t<2.88)raf=requestAnimationFrame(tick);else finish()
    }
    raf=requestAnimationFrame(tick);window.addEventListener('resize',resize)
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize)}
  },[finish])
  useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==='Escape')finish()};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[finish])
  return <div className="cp-intro cp-dot-intro" aria-label="Bouncing dot and particle opening"><canvas ref={ref} aria-hidden="true"/><button className="cp-skip" onClick={finish}>SKIP INTRO <span>↗</span></button></div>
}

function ParticlePortrait(){
  const surface=useRef<HTMLCanvasElement>(null)
  const [ready,setReady]=useState(false)
  useEffect(()=>{
    const canvas=surface.current!,ctx=canvas.getContext('2d')
    if(!ctx)return
    const portrait=new Image();let cancelled=false
    const draw=()=>{
      if(cancelled||!portrait.complete||!portrait.naturalWidth)return
      const rect=canvas.getBoundingClientRect()
      if(rect.width<10||rect.height<10)return
      const width=Math.min(850,Math.round(rect.width*1.3)),height=Math.round(width*rect.height/rect.width)
      canvas.width=width;canvas.height=height
      const sample=document.createElement('canvas');sample.width=width;sample.height=height
      const sc=sample.getContext('2d',{willReadFrequently:true})!
      const scale=Math.max(width/portrait.naturalWidth,height/portrait.naturalHeight)
      const iw=portrait.naturalWidth*scale,ih=portrait.naturalHeight*scale
      sc.drawImage(portrait,(width-iw)/2,(height-ih)*.39,iw,ih)
      const pixels=sc.getImageData(0,0,width,height).data
      let seed=278591
      const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
      ctx.clearRect(0,0,width,height)
      const lum=(x:number,y:number)=>{const n=(y*width+x)*4;return(pixels[n]*.2126+pixels[n+1]*.7152+pixels[n+2]*.0722)/255}
      const step=width<600?2:2.5
      for(let y=2;y<height-2;y+=step)for(let x=2;x<width-2;x+=step){
        const sx=Math.floor(x),sy=Math.floor(y),l=lum(sx,sy)
        const edge=Math.max(Math.abs(l-lum(sx+1,sy)),Math.abs(l-lum(sx,sy+1)))
        // Preserve the original facial geometry; scatter only where the real photo is illuminated.
        const intensity=Math.min(1,Math.max(0,(l-.075)/.80)*1.55+edge*1.1)
        if(rand()>Math.pow(intensity,.85)*.98)continue
        const opacity=.36+Math.pow(intensity,.68)*.64
        ctx.globalAlpha=opacity*(.68+rand()*.32)
        ctx.fillStyle='#f6f7f9';const size=.85+intensity*1.55+rand()*.45
        ctx.fillRect(x+(rand()-.5)*1.8,y+(rand()-.5)*1.8,size,size)
      }
      ctx.globalAlpha=1
      // Sparse suspended grain surrounding the portrait is deliberately separate from face data.
      const halo=ctx.createRadialGradient(width*.5,height*.25,0,width*.5,height*.25,width*.53)
      halo.addColorStop(0,'rgba(230,235,242,.09)');halo.addColorStop(.5,'rgba(230,235,242,.025)');halo.addColorStop(1,'rgba(255,255,255,0)')
      ctx.fillStyle=halo;ctx.globalCompositeOperation='destination-over';ctx.fillRect(0,0,width,height);ctx.globalCompositeOperation='source-over'
      setReady(true)
    }
    let request=0
    const schedule=()=>{cancelAnimationFrame(request);request=requestAnimationFrame(draw)}
    portrait.onload=schedule;portrait.src='/hero-portrait-studio.webp'
    const observer=new ResizeObserver(schedule);observer.observe(canvas)
    return()=>{cancelled=true;observer.disconnect();cancelAnimationFrame(request);portrait.onload=null}
  },[])
  return <><img className={'cp-portrait-source'+(ready?' cp-rendered':'')} src="/hero-portrait-studio.webp" alt="Abdul Wahab" fetchPriority="high" width="1000" height="1250"/><canvas ref={surface} className="cp-particle-portrait" aria-hidden="true"/><div className="cp-portrait-grain" aria-hidden="true"/></>
}

function Hero({go}:{go:(n:number)=>void}) {
  const face=useRef<HTMLDivElement>(null)
  return <div className="cp-hero ed-hero" onPointerMove={e=>{
    if(e.pointerType!=='mouse'||motionOff())return
    const box=e.currentTarget.getBoundingClientRect()
    face.current?.style.setProperty('--mx', ((e.clientX-box.left)/box.width-.5)*22+'px')
    face.current?.style.setProperty('--my', ((e.clientY-box.top)/box.height-.5)*16+'px')
  }} onPointerLeave={()=>{face.current?.style.setProperty('--mx','0px');face.current?.style.setProperty('--my','0px')}}>
    <div className="cp-hero-backdrop" aria-hidden="true"/>
    <div className="ed-hero-slash ed-hero-slash-top" aria-hidden="true"/>
    <div className="ed-hero-slash ed-hero-slash-bottom" aria-hidden="true"/>
    <div className="cp-portrait ed-portrait" ref={face}><ParticlePortrait/></div>
    <div className="ed-hero-index cp-fade"><span>[ 001 ]</span><i/></div>
    <div className="cp-hero-type ed-hero-copy">
      <h1 className="ed-display ed-hero-heading" aria-label="Building what's next."><span className="ed-word-mask"><span>BUILDING</span></span><span className="ed-word-mask"><span>WHAT’S NEXT<span className="ed-red">.</span></span></span></h1>
      <p className="ed-role cp-fade">FULL-STACK DEVELOPER <b>/</b> SENIOR BUBBLE DEVELOPER</p>
      <button className="ed-hero-cta cp-fade" onClick={()=>go(3)}>SELECTED WORK <b>→</b></button>
    </div>
    <div className="ed-hero-footer cp-fade"><div className="ed-jump-links">{[[3,'WORK'],[1,'ABOUT'],[2,'EXPERTISE'],[6,'CONTACT']].map(([n,label],i)=><button key={label} onClick={()=>go(Number(n))}><span>{pad(i+1)}</span> {label}</button>)}</div><i/><button onClick={()=>go(1)}>SCROLL <b>↓</b></button></div>
  </div>
}
function About({go}:{go:(n:number)=>void}) {
  const [expanded,setExpanded]=useState<number|null>(null)
  return <div className="cp-content ed-about">
    <div className="ed-side"><Label>01 / ABOUT</Label><Headline>ALWAYS<br/>BUILDING<span>.</span></Headline><p className="cp-description cp-fade">I'm Abdul Wahab, a full-stack developer and senior Bubble.io specialist based in Pakistan.</p></div>
    <div className="ed-about-body"><h3 className="ed-about-statement cp-unmask">From first idea to<br/> <span>working product.</span></h3><p className="cp-description cp-fade">I build web and mobile applications from the first interface to the infrastructure behind it. I care about how a product works, how it feels and how easily it can evolve.</p><div className="ed-proof-grid" aria-label="Professional profile"><div><strong>03<span>.</span></strong><small>Years of experience</small></div><div><strong>{pad(projects.length)}</strong><small>Selected projects</small></div><div><strong>PK</strong><small>Remote / worldwide</small></div></div><div className="cp-about-journey">{journey.map((j,i)=><div className="cp-journey-row" key={j.title} style={{'--delay':i*85+'ms'} as CSSProperties}><button onClick={()=>setExpanded(expanded===i?null:i)} aria-expanded={expanded===i}><span>{pad(i+1)}</span><strong>{j.title}</strong><b>{expanded===i?'−':'+'}</b></button>{expanded===i&&<p>{j.description}</p>}</div>)}</div><button className="cp-arrow-link" onClick={()=>go(2)}>Explore my capabilities <b>↗</b></button></div>
    <div className="ed-about-graphic cp-fade" aria-hidden="true"><div className="ed-orbit"><i/><i/><i/><i/><span>AW</span></div><div className="ed-orbit-caption"><span>DESIGN</span><span>ENGINEER</span><span>SHIP</span></div></div>
  </div>
}
const skillNames=['NO-CODE SYSTEMS','WEB DEVELOPMENT','MOBILE APPS','BACKEND & APIS','INTEGRATIONS','TOOLS & DEPLOYMENT']
const codeLines=['const product = {','  stack: ["React", "Flutter", "Supabase"],','  goal: "ship real, useful products"','};']
function Capabilities(){
  const [open,setOpen]=useState<number|null>(null)
  return <div className="cp-content ed-capabilities">
    <div className="ed-side"><Label>02 / EXPERTISE</Label><Headline>WHAT<br/>I BUILD<span>.</span></Headline><p className="cp-description cp-fade">I design, build and ship web, mobile and automation systems, from an idea to a working product.</p></div>
    <div className="cp-accordion ed-skill-matrix">{skills.map(([name,tech,detail],i)=><div className={'cp-skill '+(i===open?'expanded':'')} key={name} style={{'--delay':i*85+'ms'} as CSSProperties}>
      <button aria-expanded={i===open} aria-controls={'skill-'+i} onClick={()=>setOpen(open===i?null:i)}><span>{pad(i+1)}</span><strong>{skillNames[i]}</strong><small className="ed-tech-tags">{tech.split(", ").map(t=><span key={t}>{t}</span>)}</small><b>{i===open?'−':'+'}</b></button>
      <div className="cp-skill-collapse" id={'skill-'+i} inert={i!==open}><div><p>{detail}</p></div></div>
    </div>)}</div>
    <div className="ed-system cp-fade"><p className="ed-system-label">// SYSTEM OVERVIEW</p><div className="ed-diagram" aria-hidden="true"><div className="ed-node">USER</div><div className="ed-connector"><i/></div><div className="ed-node ed-node-main">APP</div><div className="ed-tree"><i/><i/><i/></div><div className="ed-node-list"><span>WEB</span><span>MOBILE</span><span>API</span></div></div><p className="ed-system-label">// BUILD (SIMPLIFIED)</p><div className="ed-code">{codeLines.map((line,i)=><div key={line} style={{'--delay':(i+1)*140+'ms'} as CSSProperties}><span>{pad(i+1)}</span><code>{line}</code></div>)}</div><div className="ed-system-status"><i/> SYSTEM ONLINE</div></div>
  </div>
}
function CaseModal({project,close}:{project:Project;close:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null)
  useEffect(()=>{const d=dialog.current!;d.showModal();return()=>{if(d.open)d.close()}},[])
  return <dialog className="cp-modal" ref={dialog} onClose={close} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}} aria-labelledby="cp-case-title">
    <div className="cp-modal-inner"><button className="cp-modal-close" onClick={()=>dialog.current?.close()} aria-label="Close case study">×</button><Preview project={project}/><div className="cp-case-copy"><Label>{project.kind} / CASE STUDY</Label><h2 id="cp-case-title">{project.name}</h2><p>{project.summary}</p><h3>MY CONTRIBUTION</h3><p>{project.contribution} {project.detail}</p><div className="cp-case-stack">{project.stack.map(s=><span key={s}>{s}</span>)}</div><div className="cp-actions">{project.url&&<a className="cp-primary" href={project.url} target="_blank" rel="noreferrer">{project.urlLabel??"Visit website"} ↗</a>}{project.repo&&<a className="cp-outline" href={project.repo} target="_blank" rel="noreferrer">Source ↗</a>}</div></div></div>
  </dialog>
}
function ProjectGallery({open,still}:{open:(p:Project)=>void;still:boolean}){
  const [opening,setOpening]=useState<string|null>(null)
  const timer=useRef<number|undefined>(undefined)
  useEffect(()=>()=>clearTimeout(timer.current),[])
  const enter=(p:Project)=>{
    if(opening)return
    if(still||motionOff()){open(p);return}
    setOpening(p.id);timer.current=window.setTimeout(()=>{open(p);setOpening(null)},900)
  }
  return <div className="cp-content ed-gallery">
    <div className="ed-side ed-gallery-side"><Label>03 / PROJECTS</Label><Headline>SELECTED<br/>WORK<span>.</span></Headline><p className="ed-range cp-fade">01 — {pad(projects.length)}</p><p className="cp-description cp-fade">A few projects that show how I turn ideas into real, usable products.</p></div>
    <div className="ed-project-list">{projects.map((p,i)=><article className="cp-project ed-project" key={p.id} style={{'--delay':i*140+'ms'} as CSSProperties}>
      <div className="ed-project-copy"><span className="ed-project-index">{pad(i+1)}</span><h3>{p.name}</h3><p className="ed-project-kind">{p.kind}</p><p>{p.summary}</p><div className="ed-project-stack">{p.stack.slice(0,4).map(t=><span key={t}>{t}</span>)}</div><button className="ed-project-link" onClick={()=>enter(p)}>VIEW PROJECT <b>↗</b></button></div>
      <button className={'cp-door ed-door'+(opening===p.id?' cp-door-active':'')} onClick={()=>enter(p)} aria-label={'Open project door: '+p.name} aria-haspopup="dialog" aria-busy={opening===p.id}>
        <div className="cp-door-inner"><Preview project={p}/></div>
        <div className="cp-door-panel cp-door-left" aria-hidden="true"/><div className="cp-door-panel cp-door-right" aria-hidden="true"/>
        <div className="ed-door-hint" aria-hidden="true">OPEN CASE <b>↗</b></div>
      </button></article>)}</div>
  </div>
}
function PixelLab(){
  const surface=useRef<HTMLCanvasElement>(null)
  const [compact,setCompact]=useState(()=>matchMedia('(max-width: 700px)').matches)
  const [playing,setPlaying]=useState(false)
  const [score,setScore]=useState(0)
  const [result,setResult]=useState('')
  const player=useRef(.5)
  const hold=useRef({left:false,right:false})
  const running=useRef(false)
  const boardWidth=compact?420:760,boardHeight=580
  useEffect(()=>{
    const media=matchMedia('(max-width: 700px)')
    const update=()=>{setCompact(media.matches);setPlaying(false);setResult('')}
    media.addEventListener('change',update)
    return()=>media.removeEventListener('change',update)
  },[])
  useEffect(()=>{
    const c=surface.current!,ctx=c.getContext('2d')!
    const W=boardWidth,H=boardHeight,cell=12,brick=10,paddleWidth=compact?92:116,ballRadius=compact?6:7
    const cols=Math.floor((W-4)/cell),rows=27
    let raf=0, last=0, hits=0
    let x=W/2,y=H-64,vx=compact?2.4:3.2,vy=-3.6
    const textMap=document.createElement('canvas');textMap.width=cols;textMap.height=rows
    const g=textMap.getContext('2d',{willReadFrequently:true})!
    g.fillStyle='#fff';g.font=compact?'900 9px monospace':'900 15px monospace';g.textAlign='center';g.textBaseline='middle';g.fillText('BUILD',cols/2,8);g.fillText('& SHIP',cols/2,21)
    const data=g.getImageData(0,0,cols,rows).data
    const blocks:{x:number;y:number;live:boolean}[]=[]
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)if(data[(j*cols+i)*4+3]>100)blocks.push({x:i*cell+2,y:j*10+13,live:true})
    const draw=()=>{
      ctx.fillStyle='#080808';ctx.fillRect(0,0,W,H)
      ctx.fillStyle='#111';for(let i=0;i<W;i+=12)for(let j=0;j<H;j+=12)ctx.fillRect(i,j,1,1)
      for(let i=0;i<blocks.length;i++){const b=blocks[i];if(!b.live)continue;ctx.fillStyle=i%13===0?'#888':'#e8e8e8';ctx.fillRect(b.x,b.y,brick,brick*.78)}
      const p=player.current*W;ctx.fillStyle='#f26655';ctx.fillRect(Math.max(0,Math.min(W-paddleWidth,p-paddleWidth/2)),H-19,paddleWidth,8)
      ctx.beginPath();ctx.fillStyle='#f26655';ctx.arc(x,y,ballRadius,0,Math.PI*2);ctx.fill()
    }
    draw()
    const tick=(t:number)=>{
      if(!running.current)return
      const f=last?Math.min(2,(t-last)/16.67):1;last=t
      if(hold.current.left)player.current=Math.max(.07,player.current-.014*f)
      if(hold.current.right)player.current=Math.min(.93,player.current+.014*f)
      x+=vx*f;y+=vy*f
      if(x<ballRadius){x=ballRadius;vx=Math.abs(vx)}else if(x>W-ballRadius){x=W-ballRadius;vx=-Math.abs(vx)}
      if(y<ballRadius){y=ballRadius;vy=Math.abs(vy)}
      for(const b of blocks){if(b.live&&x>b.x-4&&x<b.x+brick+4&&y>b.y-4&&y<b.y+brick*.78+4){b.live=false;hits++;vy=-vy;setScore(hits);break}}
      const paddle=Math.max(0,Math.min(W-paddleWidth,player.current*W-paddleWidth/2))
      if(vy>0&&y>=H-19-ballRadius&&y<=H-10&&x>paddle-ballRadius&&x<paddle+paddleWidth+ballRadius){y=H-20-ballRadius;vy=-Math.abs(vy);vx=(x-paddle-paddleWidth/2)/(paddleWidth/9)}
      if(y>H+10||hits===blocks.length){running.current=false;setPlaying(false);setResult(hits===blocks.length?'Build complete.':'Try another run.');draw();return}
      draw();raf=requestAnimationFrame(tick)
    }
    if(playing){running.current=true;raf=requestAnimationFrame(tick)}
    const down=(e:KeyboardEvent)=>{if(!running.current)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();hold.current[e.key==='ArrowLeft'?'left':'right']=true}}
    const up=(e:KeyboardEvent)=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')hold.current[e.key==='ArrowLeft'?'left':'right']=false}
    window.addEventListener('keydown',down,true);window.addEventListener('keyup',up)
    return()=>{running.current=false;cancelAnimationFrame(raf);window.removeEventListener('keydown',down,true);window.removeEventListener('keyup',up)}
  },[playing,boardWidth,boardHeight,compact])
  const move=(e:ReactPointerEvent<HTMLCanvasElement>)=>{const rect=e.currentTarget.getBoundingClientRect();player.current=Math.min(.94,Math.max(.06,(e.clientX-rect.left)/rect.width))}
  return <div className="cp-content cp-lab"><Label>04 / INTERACTIVE EXPERIMENT</Label><Headline>PLAY THE CODE<span>.</span></Headline><p className="cp-description">A tiny browser-built arcade. Move the paddle, break the pixels.</p><div className="cp-lab-machine"><div className="cp-machine-top"><span><i/> BUILD / SHIP</span><span>HITS {pad(score)}</span><span>CANVAS 2D</span></div><canvas ref={surface} width={boardWidth} height={boardHeight} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);move(e)}} onPointerMove={move} aria-label="Pixel breakout playing field" data-game="true"/><div className="cp-machine-bottom"><span aria-live="polite">{result||'Drag or use ← → to control.'}</span><button className="cp-primary" onClick={()=>{if(playing){setPlaying(false);setResult('Paused.')}else{setScore(0);setResult('');setPlaying(true);requestAnimationFrame(()=>surface.current?.closest('.cp-lab-machine')?.scrollIntoView({block:'center',behavior:motionOff()?'instant':'smooth'}))}}}>{playing?'Stop run':'Start game'} <b>{playing?'■':'▶'}</b></button></div></div></div>
}

function PrivateWork({go}:{go:(n:number)=>void}){
  return <div className="cp-content ed-private"><div className="ed-side"><Label>05 / PROFESSIONAL WORK</Label><Headline>WORK<br/>UNDER NDA<span>.</span></Headline></div><div className="ed-private-copy cp-fade"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="11" y="21" width="26" height="21" rx="2"/><path d="M16 21v-7a8 8 0 0116 0v7M24 29v6"/></svg><p>Much of my professional work is confidential. Client names, screenshots and proprietary details are not published here.</p></div><div className="ed-private-copy cp-fade"><p>I can discuss my role, technical approach and approved examples during an interview.</p><button className="cp-arrow-link" onClick={()=>go(6)}>Discuss my experience <b>↗</b></button></div></div>
}
function Contact(){
  const [copied,setCopied]=useState(false)
  return <div className="cp-content ed-contact"><div><Label>06 / CONTACT</Label><h2 className="ed-display ed-contact-title cp-unmask">LET’S<br/>BUILD<span>.</span></h2></div><div className="ed-contact-details cp-fade"><p className="cp-description">Have a project in mind? Let's talk and make it real.</p><a className="ed-contact-email" href={'mailto:'+email}>{email}<b>↗</b></a><div className="ed-contact-links"><a href={github} target="_blank" rel="noreferrer">GITHUB ↗</a><button aria-live="polite" onClick={async()=>{try{await navigator.clipboard.writeText(email);setCopied(true)}catch{location.href='mailto:'+email}}}>{copied?'EMAIL COPIED':'COPY EMAIL'}</button><span>PAKISTAN / REMOTE</span></div></div></div>
}

export function CinematicPortfolio(){
  const [scene,setScene]=useState(readScene)
  const [intro,setIntro]=useState(()=>readScene()===0&&!motionOff())
  const [still,setStill]=useState(motionOff)
  const [selected,setSelected]=useState<Project|null>(null)
  const [menu,setMenu]=useState(false)
  const [mobileNav,setMobileNav]=useState(false)
  const stage=useRef<HTMLElement>(null)
  const progress=useRef<HTMLDivElement>(null)
  const activeRef=useRef(scene)
  const endIntro=useCallback(()=>setIntro(false),[])
  const change=useCallback((n:number)=>{
    const target=limit(n);setMenu(false)
    document.getElementById(scenes[target].id)?.scrollIntoView({behavior:still?'instant':'smooth',block:'start'})
    history.replaceState(null,'',target===0?location.pathname+location.search:'#'+scenes[target].id)
  },[still])
  useEffect(()=>{
    const html=document.documentElement
    if(intro||selected)html.classList.add('cp-scroll-locked')
    else html.classList.remove('cp-scroll-locked')
    return()=>html.classList.remove('cp-scroll-locked')
  },[intro,selected])
  useEffect(()=>{
    const m=matchMedia('(prefers-reduced-motion: reduce)')
    const update=()=>{setStill(m.matches);if(m.matches)setIntro(false)}
    m.addEventListener('change',update);return()=>m.removeEventListener('change',update)
  },[])
  useEffect(()=>{
    const m=matchMedia('(max-width: 700px)');const update=()=>setMobileNav(m.matches);update()
    m.addEventListener('change',update);return()=>m.removeEventListener('change',update)
  },[])
  useEffect(()=>{
    const initial=readScene()
    if(initial===0&&location.hash==='')window.scrollTo({top:0,behavior:'instant'})
    if(initial!==0)requestAnimationFrame(()=>document.getElementById(scenes[initial].id)?.scrollIntoView({block:'start',behavior:'instant'}))
    const onHash=()=>{setIntro(false);document.getElementById(scenes[readScene()].id)?.scrollIntoView({block:'start',behavior:motionOff()?'instant':'smooth'})}
    window.addEventListener('hashchange',onHash);return()=>window.removeEventListener('hashchange',onHash)
  },[])
  useEffect(()=>{
    const sections=Array.from(stage.current?.querySelectorAll<HTMLElement>('.cp-flow-section')??[])
    if(!sections.length)return
    const observed=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('cp-entered');observed.unobserve(entry.target)}
    },{threshold:.01,rootMargin:'0px 0px 10% 0px'})
    sections.forEach(s=>{if(!s.classList.contains('cp-entered'))observed.observe(s)})
    // Each panel reveals on its own viewport entry, not all at once on a long section.
    const details=Array.from(stage.current?.querySelectorAll<HTMLElement>('.ed-project,.cp-skill,.ed-system,.ed-about-graphic,.ed-private-copy,.ed-contact-details,.cp-lab-machine')??[])
    const detailObserver=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('ed-in-view');detailObserver.unobserve(entry.target)}
    },{threshold:.12,rootMargin:'0px 0px 2% 0px'})
    details.forEach(el=>{if(!el.classList.contains('ed-in-view'))detailObserver.observe(el)})
    let raf=0
    const update=()=>{
      raf=0;const y=window.scrollY,vh=window.innerHeight
      const doc=document.documentElement
      const fraction=y/Math.max(1,doc.scrollHeight-vh)
      progress.current?.style.setProperty('--cp-progress',String(Math.max(0,Math.min(1,fraction))))
      let index=0
      for(let i=0;i<sections.length;i++){if(sections[i].getBoundingClientRect().top<vh*.42)index=i}
      if(y>0&&y+vh>=doc.scrollHeight-5)index=sections.length-1
      if(index!==activeRef.current){activeRef.current=index;setScene(index)}
      const hero=sections[0];const p=Math.min(1,y/Math.max(1,hero.offsetHeight))
      hero.style.setProperty('--cp-hero-scroll',String(still?0:p))
      for(const section of sections.slice(1)){
        const rect=section.getBoundingClientRect()
        const phase=Math.max(0,Math.min(1,(vh-rect.top)/(vh+Math.min(rect.height,vh))))
        section.style.setProperty('--ed-scroll',String(still?0:phase))
      }
    }
    const listener=()=>{if(!raf)raf=requestAnimationFrame(update)}
    update();window.addEventListener('scroll',listener,{passive:true});window.addEventListener('resize',listener)
    return()=>{observed.disconnect();detailObserver.disconnect();cancelAnimationFrame(raf);window.removeEventListener('scroll',listener);window.removeEventListener('resize',listener)}
  },[still,intro])
  const content=[<Hero go={change}/>,<About go={change}/>,<Capabilities/>,<ProjectGallery open={setSelected} still={still}/>,<PixelLab/>,<PrivateWork go={change}/>,<Contact/>]
  return <div className={'cp-app cp-flow ed-app'+(still?' cp-still':'')+(intro?' cp-opening':'')}>
    <div className="cp-stage" inert={intro||selected!==null}>
      <header className="cp-header"><button className="cp-brand" onClick={()=>change(0)}><span>/</span> ABDUL WAHAB</button><div className="ed-nav-rule" aria-hidden="true"/><nav aria-label="Portfolio sections" className={'cp-nav'+(menu?' cp-nav-open':'')} inert={mobileNav&&!menu}>{scenes.map((s,i)=>[1,2,3,4,6].includes(i)&&<button key={s.id} aria-current={scene===i?'page':undefined} onClick={()=>change(i)}>{s.id==='work'?'Work':s.name}</button>)}</nav><button className="cp-menu" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label={menu?'Close navigation':'Open navigation'}>{menu?'CLOSE ×':'MENU ≡'}</button><div ref={progress} className="cp-top-progress"><i/></div></header>
      <main className="cp-main" ref={stage} aria-label="Portfolio">
        {scenes.map((s,i)=><section id={s.id} key={s.id} className={'cp-flow-section cp-flow-'+s.id+(i===0?' cp-entered':'')} aria-label={s.name}>{content[i]}</section>)}
      </main>
      <footer className="cp-footer"><div className="cp-scene-counter">© {new Date().getFullYear()} ABDUL WAHAB</div><div className="cp-footer-middle">DESIGNED &amp; DEVELOPED IN PAKISTAN</div><div className="cp-controls"><button className="cp-motion" title="Toggle motion" aria-label={still?'Enable motion':'Pause motion'} aria-pressed={still} onClick={()=>setStill(!still)}>{still?'▶':'Ⅱ'}</button><button onClick={()=>change(0)} aria-label="Back to top">↑</button></div></footer>
    </div>
    {intro&&<Intro finish={endIntro}/>}
    {selected&&<CaseModal project={selected} close={()=>setSelected(null)}/>}
  </div>
}
