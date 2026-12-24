import { useEffect, useRef } from 'react'
import { Star } from './Marks'

type SculptureScene = ReturnType<typeof import('../art/scene').mountScene>

export function Sculpture({ motion }: { motion: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = host.current, surface = canvas.current
    if (!el || !surface || !motion) return
    const compact = matchMedia('(max-width: 760px), (pointer: coarse)').matches
    let scene: SculptureScene | undefined
    let visible = false, disposed = false, attempted = false
    let frame = 0, last = 0, elapsed = 0
    let tx = 0, ty = 0, px = 0, py = 0, scroll = 0

    // The poster is an offline render of this exact mesh and shader.
    // It stays interactive on browsers without accelerated WebGL.
    async function startScene() {
      if (attempted || disposed) return
      attempted = true
      const gl = surface!.getContext('webgl2', {
        alpha: true, antialias: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true,
      })
      if (!gl) return
      try {
        const { mountScene } = await import('../art/scene')
        if (!disposed && !gl.isContextLost()) scene = mountScene(surface!, gl, compact)
      } catch {
        fallback()
      }
    }

    function fallback() {
      scene?.dispose()
      scene = undefined
      el?.classList.remove('live')
    }
    function draw(now: number) {
      frame = requestAnimationFrame(draw)
      const delta = Math.min(60, now - last)
      if (delta < (compact ? 32 : 16)) return
      last = now
      elapsed += delta / 1000
      const damp = 1 - Math.exp(-delta * 0.005)
      px += (tx - px) * damp
      py += (ty - py) * damp
      scroll += (Math.min(1, Math.max(0, window.scrollY / window.innerHeight)) - scroll) * damp * 2
      const x = py * .16 + Math.sin(elapsed * .37) * .085 + scroll * .64
      const y = px * .22 + Math.sin(elapsed * .29) * .14 + scroll * .49
      const z = Math.sin(elapsed * .24) * .14 - scroll * .64
      if (scene) {
        scene.render(x, y, z)
        if (!el!.classList.contains('live')) el!.classList.add('live')
      } else {
        el!.style.setProperty('--turn', `rotateX(${x * 40}deg) rotateY(${y * 48}deg) rotateZ(${z * 29}deg)`)
      }
      el!.style.setProperty('--drift', `translate3d(${px * 9}px, ${Math.sin(elapsed * .66) * 6 + py * 7}px, 0)`)
    }
    function sync() {
      cancelAnimationFrame(frame)
      if (visible && !document.hidden) {
        void startScene()
        last = performance.now()
        frame = requestAnimationFrame(draw)
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    const track = (e: PointerEvent) => {
      if (!visible || e.pointerType !== 'mouse') return
      tx = e.clientX / innerWidth * 2 - 1
      ty = e.clientY / innerHeight * 2 - 1
    }
    const reset = () => { tx = ty = 0 }
    const lost = (e: Event) => { e.preventDefault(); fallback() }
    const restore = () => { attempted = false; sync() }
    observer.observe(el)
    window.addEventListener('pointermove', track, { passive: true })
    document.documentElement.addEventListener('pointerleave', reset)
    document.addEventListener('visibilitychange', sync)
    surface.addEventListener('webglcontextlost', lost)
    surface.addEventListener('webglcontextrestored', restore)
    return () => {
      disposed = true
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', track)
      document.documentElement.removeEventListener('pointerleave', reset)
      document.removeEventListener('visibilitychange', sync)
      surface.removeEventListener('webglcontextlost', lost)
      surface.removeEventListener('webglcontextrestored', restore)
      fallback()
      el.style.removeProperty('--drift')
      el.style.removeProperty('--turn')
    }
  }, [motion])

  return (
    <div className="art-stage" aria-hidden="true">
      <div className="sculpture" ref={host}>
        <div className="orbit"><i /><i /></div>
        <Star className="glint glint-one" />
        <Star className="glint glint-two" />
        <div className="knot">
          <img src="/knot.webp" width="1440" height="1440" alt="" fetchPriority="high"
            srcSet="/knot-small.webp 740w, /knot.webp 1440w" sizes="(max-width: 700px) 89vw, 58vw" />
          <canvas ref={canvas} />
        </div>
      </div>
    </div>
  )
}
