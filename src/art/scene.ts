import { Mesh, OrthographicCamera, Scene, ShaderMaterial, WebGLRenderer } from 'three'
import { makeForm, pose, radius } from './form'
import { fragmentShader, vertexShader } from './metal'

export function mountScene(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, compact: boolean) {
  const renderer = new WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true })
  const scene = new Scene()
  const camera = new OrthographicCamera(-radius, radius, radius, -radius, 0.1, 40)
  camera.position.z = 12
  const material = new ShaderMaterial({ vertexShader, fragmentShader })
  const geometry = makeForm(compact)
  const knot = new Mesh(geometry, material)
  scene.add(knot)

  const resize = () => {
    const size = Math.min(compact ? 760 : 1440, Math.round(canvas.clientWidth * window.devicePixelRatio))
    renderer.setSize(size, size, false)
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()
  return {
    render(x: number, y: number, z: number) {
      knot.rotation.set(pose[0] + x, pose[1] + y, pose[2] + z)
      renderer.render(scene, camera)
    },
    dispose() {
      observer.disconnect()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}
