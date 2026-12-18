import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * A quiet three.js backdrop: 1600 points that sit on a sphere and flatten
 * into a wave grid as the page scrolls. It reacts to the pointer and never
 * takes a click.
 */
export function Backdrop() {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const count = 1600
    const radius = 1.35
    const sphere = new Float32Array(count * 3)
    const grid = new Float32Array(count * 3)

    for (let i = 0; i < count; i += 1) {
      // even points on a sphere (golden angle)
      const y = 1 - (i / (count - 1)) * 2
      const r = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = i * 2.399963
      sphere[i * 3] = Math.cos(theta) * r * radius
      sphere[i * 3 + 1] = y * radius
      sphere[i * 3 + 2] = Math.sin(theta) * r * radius

      // the same points on a wavy sheet
      const cols = 40
      const col = i % cols
      const row = Math.floor(i / cols)
      const rows = Math.ceil(count / cols)
      grid[i * 3] = (col / (cols - 1) - 0.5) * 3.7
      grid[i * 3 + 1] = (0.5 - row / (rows - 1)) * 2.3
      grid[i * 3 + 2] = Math.sin(col * 0.42 + row * 0.24) * 0.16
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 60)
    camera.position.z = 3.7

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)

    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(sphere)
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const material = new THREE.PointsMaterial({
      color: new THREE.Color('#5b57ef'),
      size: 0.017,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    })

    const points = new THREE.Points(geometry, material)
    points.rotation.z = 0.2
    scene.add(points)

    const pointer = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }
    let morph = 0
    let scrollTarget = 0

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 0.6
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 0.5
    }

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      scrollTarget = Math.min(1, p * 1.8)
    }

    const resize = () => {
      const w = el.clientWidth || window.innerWidth
      const h = el.clientHeight || window.innerHeight
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }

    resize()
    onScroll()
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onPointerMove)

    const start = performance.now()
    const attr = geometry.getAttribute('position') as THREE.BufferAttribute
    const array = attr.array as Float32Array
    let raf = 0

    const frame = () => {
      const t = (performance.now() - start) / 1000
      raf = window.requestAnimationFrame(frame)

      morph += (scrollTarget - morph) * 0.045
      target.x += (pointer.y - target.x) * 0.05
      target.y += (pointer.x - target.y) * 0.05

      if (!reduce) {
        for (let i = 0; i < count * 3; i += 1) {
          array[i] += (sphere[i] + (grid[i] - sphere[i]) * morph - array[i]) * 0.08
        }
        attr.needsUpdate = true
        points.rotation.y = t * 0.06 + target.y
        points.rotation.x = -target.x * 0.6
        points.rotation.z = 0.2 + Math.sin(t * 0.12) * 0.05 + morph * 0.3
        points.scale.setScalar(1 + Math.sin(t * 0.5) * 0.006)
      }

      renderer.render(scene, camera)
    }
    frame()

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointerMove)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={host} className="backdrop" aria-hidden />
}
