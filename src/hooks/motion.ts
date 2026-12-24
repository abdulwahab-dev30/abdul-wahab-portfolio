import { useLayoutEffect, useSyncExternalStore } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
gsap.ticker.lagSmoothing(0)
const media = matchMedia('(prefers-reduced-motion: reduce)')
function subscribe(update: () => void) {
  media.addEventListener('change', update)
  return () => media.removeEventListener('change', update)
}
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => media.matches)
}

let lenis: Lenis | undefined
export function goTo(y: number, instant = false, duration = .92) {
  if (lenis) lenis.scrollTo(y, { immediate: instant, duration, easing: t => 1 - (1 - t) ** 4 })
  else window.scrollTo({ top: y, behavior: instant ? 'instant' : 'smooth' })
}

export function useNavigation(motion: boolean) {
  useLayoutEffect(() => {
    const wide = matchMedia('(pointer: fine)')
    const tick = (time: number) => lenis?.raf(time * 1000)
    const setup = () => {
      lenis?.destroy()
      lenis = undefined
      gsap.ticker.remove(tick)
      if (!motion || !wide.matches) return
      lenis = new Lenis({ autoRaf: false, lerp: 0.115, smoothWheel: true })
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
    }
    setup()
    wide.addEventListener('change', setup)

    const navigate = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link) return
      const section = document.getElementById(link.hash.slice(1))
      if (!section) return
      event.preventDefault()
      if (location.hash !== link.hash) history.pushState(null, '', link.hash)
      section.focus({ preventScroll: true })
      goTo(section.getBoundingClientRect().top + scrollY, !motion)
    }
    document.addEventListener('click', navigate)
    return () => {
      wide.removeEventListener('change', setup)
      document.removeEventListener('click', navigate)
      gsap.ticker.remove(tick)
      lenis?.destroy()
      lenis = undefined
    }
  }, [motion])
}

export function useStoryMotion(motion: boolean) {
  useLayoutEffect(() => {
    if (!motion) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.art-stage', { '--art-shift': '0%' }, { '--art-shift': '22%', ease: 'none', scrollTrigger: {
        trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true,
      } })
      gsap.from('.manifesto span', { opacity: .26, stagger: .085, ease: 'none',
        scrollTrigger: { trigger: '.manifesto', start: 'top 85%', end: 'bottom 52%', scrub: .35 },
      })
      gsap.utils.toArray<HTMLElement>('.reveal').forEach(el => {
        gsap.from(el, { y: 38, opacity: 0, ease: 'power3.out', duration: 1,
          scrollTrigger: { trigger: el, start: 'top 94%', once: true } })
      })
      gsap.utils.toArray<HTMLElement>('.journey li').forEach(el => {
        gsap.from(el, { y: 24, opacity: .3, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 91%', end: 'top 58%', scrub: true } })
      })
      gsap.fromTo('.journey ol', { '--progress': 0 }, { '--progress': 1, ease: 'none',
        scrollTrigger: { trigger: '.journey ol', start: 'top 65%', end: 'bottom 52%', scrub: true } })
      gsap.from('.horizon', { scaleX: .16, yPercent: 36, ease: 'power1.out',
        scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'top 29%', scrub: true } })
    })
    const refresh = () => ScrollTrigger.refresh()
    const updateSkills = (e: TransitionEvent) => {
      if (e.propertyName === 'grid-template-rows') refresh()
    }
    document.addEventListener('transitionend', updateSkills)
    document.fonts.addEventListener('loadingdone', refresh)
    return () => {
      ctx.revert()
      document.fonts.removeEventListener('loadingdone', refresh)
      document.removeEventListener('transitionend', updateSkills)
    }
  }, [motion])
}

export function useMagnets(motion: boolean) {
  useLayoutEffect(() => {
    if (!motion || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const events = new AbortController()
    const ctx = gsap.context(() => {
      document.querySelectorAll<HTMLElement>('.open-preview').forEach(button => {
        const target = button.querySelector<HTMLElement>('.plus')!
        const trackX = gsap.quickTo(target, 'x', { duration: .32, ease: 'power3.out' })
        const trackY = gsap.quickTo(target, 'y', { duration: .32, ease: 'power3.out' })
        button.addEventListener('pointermove', e => {
          const r = button.getBoundingClientRect()
          const x = Math.max(32, Math.min(r.width - 32, e.clientX - r.left))
          const y = Math.max(32, Math.min(r.height - 32, e.clientY - r.top))
          trackX(x - target.offsetLeft - target.offsetWidth / 2)
          trackY(y - target.offsetTop - target.offsetHeight / 2)
        }, { signal: events.signal })
        button.addEventListener('pointerleave', () => {
          trackX(0)
          trackY(0)
        }, { signal: events.signal })
      })
      document.querySelectorAll<HTMLElement>('.magnet').forEach(el => {
        const moveX = gsap.quickTo(el, 'x', { duration: .45, ease: 'power3.out' })
        const moveY = gsap.quickTo(el, 'y', { duration: .45, ease: 'power3.out' })
        el.addEventListener('pointermove', e => {
          const b = el.getBoundingClientRect()
          moveX((e.clientX - b.left - b.width / 2) * .13)
          moveY((e.clientY - b.top - b.height / 2) * .18)
        }, { signal: events.signal })
        el.addEventListener('pointerleave', () => { moveX(0); moveY(0) }, { signal: events.signal })
      })
    })
    return () => { events.abort(); ctx.revert() }
  }, [motion])
}
