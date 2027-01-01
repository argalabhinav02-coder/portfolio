import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface DepthSculptureCanvasProps {
  variant: 'twisted' | 'torus';
  accentHex: string;
  className?: string;
  ariaLabel: string;
}

const VERTEX_SHADER = `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vWorldPos;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRAGMENT_SHADER = `
  uniform vec3 uAccent;
  uniform float uTime;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vWorldPos;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);

    // Base obsidian liquid-metal tone
    vec3 baseCol = vec3(0.11, 0.11, 0.13);

    // Key neutral light + soft fill
    vec3 L1 = normalize(vec3(0.55, 0.72, 0.65));
    vec3 L2 = normalize(vec3(-0.7, -0.35, 0.55));
    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);

    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);

    // Crisp metallic specular reflections matching reference WebGL Depth Objects
    float spec1 = pow(max(dot(N, H1), 0.0), 46.0) * 1.45;
    float spec2 = pow(max(dot(N, H2), 0.0), 28.0) * 0.65;
    float broad = pow(max(dot(N, H1), 0.0), 5.0) * 0.42;

    // Dramatic accent Fresnel rim glow
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.05);
    float rimSide = clamp(dot(N, normalize(vec3(-0.85, -0.25, 0.15))) * 0.5 + 0.55, 0.0, 1.0);
    float rimWave = 0.88 + 0.12 * sin(uTime * 1.2 + vWorldPos.y * 2.2);

    vec3 col = baseCol;
    col += vec3(0.68, 0.67, 0.7) * diff1 * 0.38;
    col += vec3(0.95, 0.94, 0.96) * broad;
    col += uAccent * (diff2 * 0.48 + fresnel * rimSide * 1.55 * rimWave);
    col += vec3(1.0) * (spec1 + spec2 * 0.8);

    // Soft silver inner highlight lift
    float topSheen = pow(max(dot(N, normalize(vec3(0.15, 0.9, 0.4))), 0.0), 3.0);
    col += mix(vec3(0.28), uAccent * 0.45, 0.25) * topSheen * 0.5;

    // Slight warm highlight blending at grazing edges
    col = mix(col, uAccent * 1.25 + vec3(0.16), fresnel * 0.38);

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

function createTwistedSculptureGeometry(): THREE.BufferGeometry {
  // High-density rounded box twisted organically around Y to recreate the reference About sculpture
  const geo = new THREE.BoxGeometry(1.75, 2.25, 1.15, 44, 56, 36);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);

    // Smooth pillow/superellipsoid rounding
    const sx = v.x / 0.875;
    const sy = v.y / 1.125;
    const sz = v.z / 0.575;
    const len = Math.pow(Math.pow(Math.abs(sx), 4.0) + Math.pow(Math.abs(sy), 4.0) + Math.pow(Math.abs(sz), 4.0), 0.25);
    if (len > 0.0001) {
      const blend = 0.78;
      v.x = v.x * (1 - blend) + (v.x / len) * blend;
      v.y = v.y * (1 - blend) + (v.y / len) * blend;
      v.z = v.z * (1 - blend) + (v.z / len) * blend;
    }

    // Organic helical twist along Y axis
    const angle = v.y * 0.82 + Math.sin(v.y * 1.1) * 0.25;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const rx = v.x * cosA - v.z * sinA;
    const rz = v.x * sinA + v.z * cosA;
    v.x = rx;
    v.z = rz;

    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

export function DepthSculptureCanvas({
  variant,
  accentHex,
  className = '',
  ariaLabel,
}: DepthSculptureCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const accentColorRef = useRef(new THREE.Color(accentHex));

  useEffect(() => {
    accentColorRef.current.set(accentHex);
  }, [accentHex]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const width = Math.max(host.clientWidth, 260);
    const height = Math.max(host.clientHeight, 260);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        premultipliedAlpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.background = 'transparent';
    host.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0, variant === 'torus' ? 6.9 : 6.1);

    const geometry =
      variant === 'torus'
        ? new THREE.TorusGeometry(1.06, 0.39, 64, 128)
        : createTwistedSculptureGeometry();

    const uniforms = {
      uAccent: { value: accentColorRef.current.clone() },
      uTime: { value: 0 },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.set(variant === 'torus' ? 0.34 : 0.25, variant === 'torus' ? -0.58 : 0.4, variant === 'torus' ? 0.18 : -0.18);
    scene.add(mesh);

    // Interactive pointer tilt
    let pointerX = 0;
    let pointerY = 0;
    let isVisible = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      const nx = (e.clientX - (rect.left + rect.width / 2)) / Math.max(window.innerWidth * 0.5, 250);
      const ny = (e.clientY - (rect.top + rect.height / 2)) / Math.max(window.innerHeight * 0.5, 250);
      pointerX = Math.max(-1, Math.min(1, nx));
      pointerY = Math.max(-1, Math.min(1, ny));
    };

    let resizeRaf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        const nw = Math.max(host.clientWidth, 120);
        const nh = Math.max(host.clientHeight, 120);
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      });
    });
    ro.observe(host);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(host);

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      uniforms.uTime.value = t;
      uniforms.uAccent.value.lerp(accentColorRef.current, 0.12);

      if (!reduced) {
        // Keep torus gracefully tilted toward camera so it never collapses edge-on
        const baseY =
          variant === 'torus'
            ? -0.58 + Math.sin(t * 0.52) * 0.36
            : t * 0.32;
        const baseX =
          variant === 'torus'
            ? 0.28 + Math.cos(t * 0.44) * 0.2
            : 0.2 + Math.sin(t * 0.5) * 0.15;
        mesh.rotation.y += (baseY + pointerX * 0.42 - mesh.rotation.y) * 0.08;
        mesh.rotation.x += (baseX + pointerY * 0.34 - mesh.rotation.x) * 0.08;
        mesh.position.y = Math.sin(t * 0.85) * 0.07;
      }

      renderer.clear();
      renderer.render(scene, camera);
    };

    // Paint initial frame synchronously so canvas is never blank on mount
    renderer.clear();
    renderer.render(scene, camera);
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return (
    <div className={`depth-object-wrap depth-object-wrap--${variant} ${className}`} aria-label={ariaLabel} role="img">
      <div className="depth-object-glow" aria-hidden="true" />
      <div ref={hostRef} className="depth-object-canvas" />
    </div>
  );
}
