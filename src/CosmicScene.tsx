import { useEffect, useRef, useState } from 'react'
import { Sparkles } from 'lucide-react'

export default function CosmicScene() {
  const mount = useRef<HTMLDivElement>(null)
  const [rendererName, setRendererName] = useState('PREPARING SCENE')
  useEffect(() => {
    const host = mount.current
    if (!host) return
    let renderer: import('three').WebGLRenderer | import('three/webgpu').WebGPURenderer | undefined
    let frame = 0
    let disposed = false
    let resize: () => void = () => {}
    let release: () => void = () => {}
    const pointer = { x: 0, y: 0 }
    const onMove = (event: PointerEvent) => { const box = host.getBoundingClientRect(); pointer.x = ((event.clientX - box.left) / box.width - 0.5) * 0.12; pointer.y = ((event.clientY - box.top) / box.height - 0.5) * 0.08 }
    host.addEventListener('pointermove', onMove)
    const observer = new ResizeObserver(() => resize())
    observer.observe(host)
    const start = async () => {
      try {
        const THREE = await import('three')
        if (disposed) return
        const scene = new THREE.Scene()
        scene.fog = new THREE.FogExp2(0x090b18, 0.035)
        const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
        camera.position.set(0, 0, 8)
        const group = new THREE.Group(); scene.add(group)
        const planet = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, 5), new THREE.MeshPhysicalMaterial({ color: 0x7269e8, metalness: 0.17, roughness: 0.24, transmission: 0.15, thickness: 0.6, clearcoat: 1, emissive: 0x20175d, emissiveIntensity: 0.7 })); group.add(planet)
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.008, 7, 110), new THREE.MeshBasicMaterial({ color: 0xaebaff, transparent: true, opacity: 0.52 })); ring.rotation.set(0.85, 0.1, -0.25); group.add(ring)
        const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.005, 6, 120), new THREE.MeshBasicMaterial({ color: 0x89d8e6, transparent: true, opacity: 0.26 })); ring2.rotation.set(1.34, 0.4, 0.2); group.add(ring2)
        scene.add(new THREE.AmbientLight(0x8794ff, 1.6))
        const key = new THREE.PointLight(0xd7e0ff, 19, 13); key.position.set(-3, 3, 4); scene.add(key)
        const fill = new THREE.PointLight(0x6ae0e5, 13, 12); fill.position.set(3, -2, -1); scene.add(fill)
        const count = window.innerWidth < 600 ? 420 : 850
        const positions = new Float32Array(count * 3)
        for (let i = 0; i < count; i++) { const radius = 2.5 + Math.random() * 4.8; const angle = Math.random() * Math.PI * 2; positions[i * 3] = Math.cos(angle) * radius; positions[i * 3 + 1] = (Math.random() - 0.5) * 5.5; positions[i * 3 + 2] = Math.sin(angle) * radius - 1 }
        const geometry = new THREE.BufferGeometry(); geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        const stars = new THREE.Points(geometry, new THREE.PointsMaterial({ color: 0xcbd8ff, size: 0.018, transparent: true, opacity: 0.72, sizeAttenuation: true })); scene.add(stars)
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        resize = () => { if (!renderer) return; const width = host.clientWidth; const height = host.clientHeight; renderer.setSize(width, height, false); camera.aspect = width / Math.max(height, 1); camera.updateProjectionMatrix() }
        const animate = () => { if (disposed || !renderer) return; if (!reduced && !document.hidden) { group.rotation.y += 0.0012; group.rotation.x += (pointer.y - group.rotation.x) * 0.02; group.rotation.y += (pointer.x - (group.rotation.y % (Math.PI * 2))) * 0.008; stars.rotation.y -= 0.00013 }; renderer.render(scene, camera); frame = requestAnimationFrame(animate) }
        if ('gpu' in navigator) {
          try { const { WebGPURenderer } = await import('three/webgpu'); const webgpu = new WebGPURenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); await webgpu.init(); if (disposed) { webgpu.dispose(); return }; renderer = webgpu; setRendererName('WEBGPU READY') } catch { setRendererName('WEBGL 2 FALLBACK') }
        } else setRendererName('WEBGL 2 FALLBACK')
        if (!renderer) { try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); setRendererName('WEBGL 2 READY') } catch { setRendererName('STATIC STARFIELD') } }
        if (!renderer || disposed) { geometry.dispose(); (planet.material as import('three').Material).dispose(); ring.geometry.dispose(); (ring.material as import('three').Material).dispose(); ring2.geometry.dispose(); (ring2.material as import('three').Material).dispose(); return }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35)); renderer.setClearColor(0x000000, 0); renderer.outputColorSpace = THREE.SRGBColorSpace; host.appendChild(renderer.domElement); resize(); frame = requestAnimationFrame(animate)
        release = () => { geometry.dispose(); (planet.material as import('three').Material).dispose(); ring.geometry.dispose(); (ring.material as import('three').Material).dispose(); ring2.geometry.dispose(); (ring2.material as import('three').Material).dispose() }
      } catch { setRendererName('STATIC STARFIELD') }
    }
    void start()
    return () => { disposed = true; cancelAnimationFrame(frame); observer.disconnect(); host.removeEventListener('pointermove', onMove); renderer?.dispose(); release(); host.replaceChildren() }
  }, [])
  return <div className="cosmos" aria-label="Slowly drifting three-dimensional glass planet and star field" role="img"><div className="cosmos-canvas" ref={mount}/><div className="cosmos-glow"/><div className="cosmos-ring ring-a"/><div className="cosmos-ring ring-b"/><div className="cosmos-sphere-fallback"/><div className="scene-card card-top"><span className="mini-orbit"><Sparkles size={14}/></span><span>OPEN UNIVERSE<br/><b>YOUR OWN PACE</b></span></div><div className="scene-card card-bottom"><span className="signal"><i/><i/><i/></span><span>GRAPHICS ENGINE<br/><b>{rendererName}</b></span></div><span className="scene-caption">FIELD NOTES · 001</span></div>
}
