'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const duneVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixel;
  varying float vH;
  varying float vDist;
  varying float vX;

  float dune(vec2 p) {
    float h = 0.0;
    h += sin(p.x * 0.07 - p.y * 0.11 + 1.3) * 2.2;
    h += sin(p.x * 0.18 + p.y * 0.05 + uTime * 0.12) * 1.1;
    h += abs(sin(p.x * 0.09 + p.y * 0.04 + uTime * 0.05)) * 1.8;
    h += sin(p.y * 0.34 + p.x * 0.12 - uTime * 0.3) * 0.25;
    return h;
  }

  void main() {
    vec3 p = position;
    p.y = dune(p.xz);
    vH = p.y;
    vX = p.x;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uPixel * (16.0 / vDist);
  }
`

const duneFragment = /* glsl */ `
  uniform vec3 uLow;
  uniform vec3 uMid;
  uniform vec3 uHigh;
  uniform vec3 uCoral;
  uniform float uTime;
  varying float vH;
  varying float vDist;
  varying float vX;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    if (dot(c, c) > 0.25) discard;
    float t = smoothstep(-2.5, 4.5, vH);
    float band = 0.5 + 0.5 * sin(vX * 0.045 + uTime * 0.15);
    vec3 crest = mix(uHigh, uCoral, band);
    vec3 col = mix(uLow, uMid, smoothstep(0.35, 0.8, t));
    col = mix(col, crest, smoothstep(0.62, 1.0, t));
    float fade = 1.0 - smoothstep(25.0, 95.0, vDist);
    gl_FragColor = vec4(col, fade * (0.35 + t * 0.65));
  }
`

const sunFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uColor2;
  varying vec2 vUv;
  void main() {
    float d = distance(vUv, vec2(0.5));
    float disc = 1.0 - smoothstep(0.22, 0.225, d);
    float glow = pow(1.0 - smoothstep(0.0, 0.5, d), 2.6) * 0.55;
    vec3 col = mix(uColor, uColor2, smoothstep(0.72, 0.28, vUv.y));
    gl_FragColor = vec4(col, disc + glow);
  }
`

const passVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export function DuneScene() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    const dpr = Math.min(window.devicePixelRatio, 2)
    renderer.setPixelRatio(dpr)
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, mount.clientWidth / mount.clientHeight, 0.1, 200)
    camera.position.set(0, 7, 30)

    const isSmall = mount.clientWidth < 768
    const segments = isSmall ? 140 : 230
    const duneGeo = new THREE.PlaneGeometry(170, 170, segments, segments)
    duneGeo.rotateX(-Math.PI / 2)
    const duneMat = new THREE.ShaderMaterial({
      vertexShader: duneVertex,
      fragmentShader: duneFragment,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uPixel: { value: dpr * 2.1 },
        uLow: { value: new THREE.Color('#1d8f72') },
        uMid: { value: new THREE.Color('#2fc79d') },
        uHigh: { value: new THREE.Color('#ffb41c') },
        uCoral: { value: new THREE.Color('#f2542d') },
      },
    })
    const dunes = new THREE.Points(duneGeo, duneMat)
    scene.add(dunes)

    const sunGroup = new THREE.Group()
    sunGroup.position.set(0, 9, -70)
    const sun = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 60),
      new THREE.ShaderMaterial({
        vertexShader: passVertex,
        fragmentShader: sunFragment,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uColor: { value: new THREE.Color('#ffb41c') },
          uColor2: { value: new THREE.Color('#f2542d') },
        },
      }),
    )
    sunGroup.add(sun)

    const ringMat = new THREE.MeshBasicMaterial({ color: '#f1f6ef', transparent: true, opacity: 0.55 })
    const ring = new THREE.Mesh(new THREE.TorusGeometry(19, 0.06, 8, 200), ringMat)
    ring.rotation.x = Math.PI * 0.42
    sunGroup.add(ring)
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(23, 0.035, 8, 200),
      new THREE.MeshBasicMaterial({ color: '#2fc79d', transparent: true, opacity: 0.7 }),
    )
    ring2.rotation.set(Math.PI * 0.5, Math.PI * 0.18, 0)
    sunGroup.add(ring2)
    scene.add(sunGroup)

    const scroll = { p: 0 }
    const st = gsap.to(scroll, {
      p: 1,
      ease: 'none',
      scrollTrigger: { trigger: mount, start: 'top top', end: 'bottom top', scrub: 0.8 },
    })

    const intro = { y: 26 }
    gsap.to(intro, { y: 9, duration: reduceMotion ? 0 : 2.6, ease: 'power3.out', delay: 0.2 })

    const pointer = { x: 0, y: 0 }
    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointer)

    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let visible = true
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(mount)

    const clock = new THREE.Clock()
    let raf = 0
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      const t = clock.getElapsedTime()
      duneMat.uniforms.uTime.value = reduceMotion ? 0 : t

      const p = scroll.p
      camera.position.x += (pointer.x * 2.2 - camera.position.x) * 0.04
      camera.position.y = 7 - p * 3.5 + -pointer.y * 0.6
      camera.position.z = 30 - p * 18
      camera.lookAt(0, 3 - p * 2, -40)

      sunGroup.position.y = intro.y - p * 10
      ring.rotation.z = t * 0.08
      ring2.rotation.z = -t * 0.05
      ringMat.opacity = 0.55 * (1 - p)

      renderer.render(scene, camera)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      st.scrollTrigger?.kill()
      st.kill()
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('resize', onResize)
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose()
          ;(obj.material as THREE.Material).dispose()
        }
      })
      renderer.dispose()
      mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} aria-hidden="true" className="absolute inset-0" />
}
