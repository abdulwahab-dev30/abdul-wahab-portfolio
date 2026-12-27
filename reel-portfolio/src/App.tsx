import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { Header, Cord } from './reel/Controls'
import { Hero } from './reel/Hero'
import { Doors } from './reel/Doors'
import { Skills, Story, Contact } from './reel/Story'
import { RoomPage } from './reel/RoomPage'
import { rooms } from './reel/rooms'

function routeId(hash: string) {
  const legacy: Record<string,string>={
    about:'story', journey:'story', expertise:'skills', engineering:'work', 'client-work':'bubble-development',
    finance:'app-development', 'lead-finder':'web-development', projects:'work'
  }
  const id=hash.slice(1)
  return Object.hasOwn(legacy,id)?legacy[id]:id || 'home'
}

function preference(key:string) {
  try { return localStorage.getItem('aw-'+key) } catch {return null}
}

function save(key:string,value:string) {
  try {localStorage.setItem('aw-'+key,value)} catch { /* Preferences remain in memory. */ }
}

function useNavigation(paused:boolean) {
  const [route,setRoute]=useState(()=>({id:routeId(location.hash),animate:false}))
  const room=rooms.find(item=>item.id===route.id)
  const [active,setActive]=useState(route.id)
  const scroller=useRef<Lenis|null>(null)

  useLayoutEffect(()=>{
    if (paused || !matchMedia('(pointer:fine)').matches) return
    const instance=new Lenis({autoRaf:true,lerp:.115,allowNestedScroll:true})
    scroller.current=instance
    return ()=>{instance.destroy(); scroller.current=null}
  },[paused,room])

  useLayoutEffect(()=>{
    const previous=history.scrollRestoration
    history.scrollRestoration='manual'
    const sync=()=>setRoute({id:routeId(location.hash),animate:false})
    function onAnchor(event:MouseEvent) {
      if (event.ctrlKey||event.shiftKey||event.altKey||event.metaKey||event.button!==0||event.defaultPrevented) return
      const link=(event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link) return
      event.preventDefault()
      const id=routeId(link.hash)
      // Preserve the doors as the browser Back destination even after manual scrolling.
      if (link.matches('.door-link')) history.replaceState(null,'','#work')
      if (location.hash!==link.hash) history.pushState(null,'',link.hash)
      setRoute({id,animate:!!document.getElementById(id)})
    }
    window.addEventListener('hashchange',sync)
    document.addEventListener('click',onAnchor)
    return ()=>{
      window.removeEventListener('hashchange',sync)
      document.removeEventListener('click',onAnchor)
      history.scrollRestoration=previous
    }
  },[])

  useLayoutEffect(()=>{
    document.title=(room?room.title+' — ':'')+'Abdul Wahab — Full-Stack Developer'
    const target=document.getElementById(route.id) || document.getElementById('home')
    if(!target) return
    const smooth=route.animate && !room && !document.documentElement.hasAttribute('data-still')
    if (scroller.current) {
      scroller.current.resize()
      scroller.current.scrollTo(target,{immediate:!smooth,duration:1.05})
    } else {
      target.scrollIntoView({behavior:smooth?'smooth':'instant'})
    }
    if (room || route.id!=='home' || route.animate) target.focus({preventScroll:true})
    if(room) return
    const sections=['home','work','skills','story','contact'].map(id=>document.getElementById(id)!)
    const onScroll=()=>{
      const section=sections.filter(el=>el.getBoundingClientRect().top<=innerHeight*.45).at(-1)
      setActive(section?.id || 'home')
    }
    onScroll()
    window.addEventListener('scroll',onScroll,{passive:true})
    return ()=>window.removeEventListener('scroll',onScroll)
  },[route,room])
  return {room,active:room?.id||active}
}

export function App() {
  const [dark,setDark]=useState(()=>preference('theme')==='dark')
  const [paused,setPaused]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches || preference('motion')==='off')
  const {room,active}=useNavigation(paused)
  useLayoutEffect(()=>{
    document.documentElement.dataset.theme=dark?'dark':'light'
    document.documentElement.toggleAttribute('data-still',paused)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#121313':'#f8f5ed')
  },[dark,paused])

  useEffect(()=>{
    const mq=matchMedia('(prefers-reduced-motion: reduce)')
    const update=()=>setPaused(mq.matches || preference('motion')==='off')
    mq.addEventListener('change',update)
    return ()=>mq.removeEventListener('change',update)
  },[])

  return <>
    <Header active={active} paused={paused} toggleMotion={()=>{
      save('motion',paused?'on':'off'); setPaused(!paused)
    }}/>
    <Cord dark={dark} paused={paused} toggle={()=>{save('theme',dark?'light':'dark');setDark(!dark)}}/>
    {room?<RoomPage key={room.id} room={room}/>:<main>
      <Hero paused={paused}/>
      <Doors paused={paused}/>
      <Skills/>
      <Story/>
      <Contact/>
    </main>}
  </>
}
