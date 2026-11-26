import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { prefersReducedMotion, supportsWebGL } from '../utils/motion';

export default function ThreeHeroObject() {
  const mountRef = useRef(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    if (prefersReducedMotion() || !supportsWebGL()) {
      setFallbackMode(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      setFallbackMode(true);
      return;
    }

    const width = mount.clientWidth || 360;
    const height = mount.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 7.4;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    mount.appendChild(renderer.domElement);

    // Three-point engineering studio lighting
    const ambient = new THREE.AmbientLight(0xc8d3dc, 0.45);
    scene.add(ambient);

    const limeLight = new THREE.PointLight(0xc6ff5e, 7, 22);
    limeLight.position.set(3.8, 3.8, 4.6);
    scene.add(limeLight);

    const tealLight = new THREE.PointLight(0x3e6b6b, 6, 22);
    tealLight.position.set(-4.2, -3.5, 3.8);
    scene.add(tealLight);

    const violetRim = new THREE.PointLight(0x6d5cae, 4.5, 20);
    violetRim.position.set(0, -4.5, -3.5);
    scene.add(violetRim);

    const artifact = new THREE.Group();
    scene.add(artifact);

    // 1. Inner pulsing energy core (#C6FF5E)
    const energyGeo = new THREE.IcosahedronGeometry(0.88, 2);
    const energyMat = new THREE.MeshStandardMaterial({
      color: 0x090b0d,
      emissive: 0xc6ff5e,
      emissiveIntensity: 0.65,
      roughness: 0.3,
      metalness: 0.4,
    });
    const energyCore = new THREE.Mesh(energyGeo, energyMat);
    artifact.add(energyCore);

    // 2. Faceted metallic chassis with physical clearcoat reflections
    const chassisGeo = new THREE.IcosahedronGeometry(1.52, 0);
    const chassisMat = new THREE.MeshPhysicalMaterial({
      color: 0x151a1e,
      metalness: 0.92,
      roughness: 0.22,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
      flatShading: true,
      transparent: true,
      opacity: 0.88,
    });
    const chassis = new THREE.Mesh(chassisGeo, chassisMat);
    artifact.add(chassis);

    // 3. Outer precision geodesic cage
    const cageGeo = new THREE.IcosahedronGeometry(1.98, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xc8d3dc,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const cage = new THREE.Mesh(cageGeo, cageMat);
    artifact.add(cage);

    // 4. Primary Electric Lime gimbal ring + secondary Cool Silver ring
    const ring1Geo = new THREE.TorusGeometry(2.55, 0.022, 16, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xc6ff5e,
      transparent: true,
      opacity: 0.58,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    artifact.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.92, 0.018, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xc8d3dc,
      transparent: true,
      opacity: 0.32,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 3;
    ring2.rotation.x = -Math.PI / 5;
    artifact.add(ring2);

    // 5. Instanced precision calibration ticks along equatorial orbit
    const tickCount = 36;
    const tickGeo = new THREE.BoxGeometry(0.025, 0.11, 0.025);
    const tickMat = new THREE.MeshBasicMaterial({
      color: 0x77828c,
      transparent: true,
      opacity: 0.55,
    });
    const ticks = new THREE.InstancedMesh(tickGeo, tickMat, tickCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const r = 2.73;
      dummy.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
      dummy.rotation.set(0, 0, angle + Math.PI / 2);
      dummy.updateMatrix();
      ticks.setMatrixAt(i, dummy.matrix);
    }
    ticks.instanceMatrix.needsUpdate = true;
    ring1.add(ticks);

    // 6. Satellite nodes
    const satGeo = new THREE.SphereGeometry(0.09, 14, 14);
    const sat1Mat = new THREE.MeshBasicMaterial({ color: 0xc6ff5e });
    const sat2Mat = new THREE.MeshBasicMaterial({ color: 0xc8d3dc });
    const sat1 = new THREE.Mesh(satGeo, sat1Mat);
    const sat2 = new THREE.Mesh(satGeo, sat2Mat);
    sat1.position.set(2.55, 0, 0);
    sat2.position.set(-2.92, 0, 0);
    ring1.add(sat1);
    ring2.add(sat2);

    // Interaction state
    let isDragging = false;
    let isVisible = true;
    let isHovered = false;
    let prev = { x: 0, y: 0 };
    let velocity = { x: 0.0025, y: 0.0055 };
    let pointerTilt = { x: 0, y: 0 };
    let scrollY = window.scrollY;

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';

    const onPointerDown = (e) => {
      isDragging = true;
      dom.style.cursor = 'grabbing';
      prev = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e) => {
      const rect = mount.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointerTilt.x = ((e.clientY - rect.top) / rect.height - 0.5) * 0.35;
        pointerTilt.y = ((e.clientX - rect.left) / rect.width - 0.5) * 0.35;
      }
      if (!isDragging) return;
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      velocity.y = dx * 0.008;
      velocity.x = dy * 0.008;
      artifact.rotation.y += velocity.y;
      artifact.rotation.x += velocity.x;
      prev = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = () => {
      isDragging = false;
      dom.style.cursor = 'grab';
    };

    const onEnter = () => {
      isHovered = true;
    };

    const onLeave = () => {
      isHovered = false;
      pointerTilt.x = 0;
      pointerTilt.y = 0;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || 360;
      const h = mount.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(mount);

    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('pointerenter', onEnter);
    dom.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const t = clock.getElapsedTime();
      if (!isDragging) {
        artifact.rotation.y += velocity.y;
        artifact.rotation.x += velocity.x;
        velocity.x += (0.0018 - velocity.x) * 0.03;
        velocity.y += (0.0045 - velocity.y) * 0.03;
      }

      // Subtle pointer proximity tilt & scroll-linked gimbal sweep
      artifact.position.x += (pointerTilt.y * 0.45 - artifact.position.x) * 0.06;
      artifact.position.y += (-pointerTilt.x * 0.45 - artifact.position.y) * 0.06;

      ring1.rotation.z = t * 0.35 + scrollY * 0.0018;
      ring2.rotation.z = -t * 0.28 - scrollY * 0.0014;
      cage.rotation.y = -t * 0.14;

      // Dynamic emissive pulse + proximity illumination
      const targetIntensity = isHovered ? 1.05 : 0.65 + Math.sin(t * 2.2) * 0.2;
      energyMat.emissiveIntensity += (targetIntensity - energyMat.emissiveIntensity) * 0.08;
      limeLight.intensity += ((isHovered ? 10 : 7) - limeLight.intensity) * 0.08;
      limeLight.position.x = Math.cos(t * 0.5) * 4.2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('pointerenter', onEnter);
      dom.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (mount.contains(dom)) {
        mount.removeChild(dom);
      }
      energyGeo.dispose();
      energyMat.dispose();
      chassisGeo.dispose();
      chassisMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      tickGeo.dispose();
      tickMat.dispose();
      satGeo.dispose();
      sat1Mat.dispose();
      sat2Mat.dispose();
      renderer.dispose();
    };
  }, []);

  if (fallbackMode) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-56 w-56 rounded-full border border-dashed border-[#C6FF5E]/35 flex items-center justify-center">
          <div className="h-40 w-40 rounded-full border border-white/15 bg-[#151A1E]/70" />
        </div>
      </div>
    );
  }

  return <div ref={mountRef} className="h-full w-full select-none touch-none" />;
}
