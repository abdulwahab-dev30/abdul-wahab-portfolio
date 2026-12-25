import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { journey } from '../content'

const manifesto = 'I turn complex ideas into effortless digital experiences.'
const chapterTitles = [['I began with','visual','development.'],['Then came','full-stack','engineering.'],['Now I connect','web, mobile','and systems.']]
const chapterLabels = ['Visual development','Full-stack engineering','Mobile & integrations']

function Letters({text}:{text:string}) {
  return <span className="kinetic-line" aria-label={text}>{Array.from(text).map((c,i)=><span className="letter" aria-hidden="true" key={i}>{c===' '?'\u00a0':c}</span>)}</span>
}

export function Story({motion}:{motion:boolean}) {
  const root=useRef<HTMLDivElement>(null)
  useLayoutEffect(()=>{
    if(!motion || !root.current) return
    const element=root.current
    const ctx=gsap.context(()=>{
      const track=element.querySelector<HTMLElement>('.manifest-track')!
      const ribbon=element.querySelector<HTMLElement>('.manifest-ribbon')!
      const glyphs=[...ribbon.querySelectorAll<HTMLElement>('.letter')]
      const head=element.querySelector<HTMLElement>('.manifest-intro')!
      const tail=element.querySelector<HTMLElement>('.manifest-outro')!
      const scrub={p:0}
      function draw(){
        const w=track.clientWidth, h=track.clientHeight, full=ribbon.scrollWidth
        const p=scrub.p
        const x=w*.10-(full-w*.72)*p
        ribbon.style.transform='translate3d('+x+'px,0,0)'
        const freq=2*Math.PI/(w*.94)
        // Every glyph rides a spatially travelling wave, including when scrolling backwards.
        glyphs.forEach((g,i)=>{
          const pos=x+g.offsetLeft+g.offsetWidth*.5
          const a=pos*freq+p*Math.PI*2.4
          const amplitude=Math.min(w*.11,h*.14)*(Math.sin(Math.PI*p)*.65+.35)
          const y=Math.sin(a)*amplitude + Math.sin(a*2.1+i*.12)*amplitude*.19
          const rot=Math.cos(a)*13 + Math.sin(i*.47+p*5)*3
          g.style.transform='translate3d(0,'+y+'px,0) rotate('+rot+'deg)'
        })
        head.style.opacity=String(Math.max(.16,1-p*3.5))
        tail.style.opacity=String(Math.min(1,Math.max(.18,(p-.62)*2.6)))
      }
      gsap.to(scrub,{p:1,ease:'none',onUpdate:draw,scrollTrigger:{trigger:element.querySelector('.kinetic-section'),start:'top top',end:'bottom bottom',scrub:.3,onRefresh:draw}})
      draw()
      const scenes=gsap.utils.toArray<HTMLElement>('.chapter-film',element)
      const movie=element.querySelector<HTMLElement>('.journey-film')!
      const timeline=gsap.timeline({scrollTrigger:{trigger:movie,start:'top top',end:'bottom bottom',scrub:.35}})
      scenes.forEach((scene,i)=>{
        const lines=[...scene.querySelectorAll<HTMLElement>('.film-line')]
        const chars=lines.flatMap(l=>[...l.querySelectorAll<HTMLElement>('.letter')])
        const copy=scene.querySelector('.film-copy')
        const at=i*3
        if(i>0){
          gsap.set(scene,{clipPath:'inset(100% 0 0 0)'})
          timeline.to(scene,{clipPath:'inset(0% 0 0% 0)',duration:.68,ease:'power2.inOut'},at)
        }
        lines.forEach((line,j)=>{
          const letters=line.querySelectorAll('.letter')
          timeline.fromTo(letters,{yPercent:(k)=>((j%2?1:-1)*(100+Math.sin(k*.69)*180)),xPercent:(k)=>Math.sin(k*.85+j)*95,rotation:(k)=>Math.cos(k*.73+j)*29,opacity:i===0?.5:0},{yPercent:0,xPercent:0,rotation:0,opacity:1,duration:.8,stagger:{each:.042,from:j===1?'center':'start'},ease:'power2.out'},at+(i===0?.08:.32)+j*.44)
        })
        timeline.fromTo(copy,{y:65,opacity:0},{y:0,opacity:1,duration:.48},at+1.43)
        if(i<scenes.length-1){
          timeline.to(chars,{yPercent:(k)=>-75+Math.sin(k*.6)*145,rotation:(k)=>Math.sin(k*.63)*28,opacity:.25,duration:.75,stagger:{each:.011,from:'edges'},ease:'power2.inOut'},at+2.23)
          timeline.to(copy,{y:-35,opacity:0,duration:.5},at+2.4)
        }
      })
      timeline.to({}, {duration:.6},8.8)
      return ()=>{ribbon.style.removeProperty('transform');head.style.removeProperty('opacity');tail.style.removeProperty('opacity');glyphs.forEach(g=>g.style.removeProperty('transform'))}
    },root)
    return()=>ctx.revert()
  },[motion])
  return <div ref={root} className={'story'+(motion?' moving':'')}>
    <section className="kinetic-section" id="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="manifest-track">
        <h2 id="about-title" className="manifest-intro">A little about me</h2>
        <div className="manifest-ribbon" aria-label={manifesto}><Letters text={manifesto}/></div>
        <div className="manifest-outro">From the interaction to the infrastructure.</div>
      </div>
    </section>
    <div className="journey-film" id="journey" aria-label="My journey">
      <div className="journey-stage">
        {journey.map((step,i)=><section key={step.title} className={'chapter-film film-'+i}>
          <div className="film-sticky">
            <div className="film-meta"><span>My journey</span><span>{chapterLabels[i]}</span></div>
            <h2 className="film-title">{chapterTitles[i].map((line,j)=><span className={'film-line line-'+j} key={line}><Letters text={line}/></span>)}</h2>
            <div className="film-copy"><p>{step.description}</p><span>{['Bubble.io / Webflow','React / Supabase','Flutter / APIs'][i]}</span></div>
          </div>
        </section>)}
      </div>
    </div>
  </div>
}
