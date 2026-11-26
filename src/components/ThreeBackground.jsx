import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { prefersReducedMotion, supportsWebGL } from '../utils/motion';

const CODE_TOKENS = ['</>', '{}', '=>', '()', '[]', '&&', '@', '::', '!=', '01'];

function createMonochromeSymbolTexture(symbol) {
  const canvas = document.createElement('canvas');
  canvas.width = 96;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, 96, 96);
  ctx.font = '600 34px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(symbol, 48, 48);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// Section-aware atmospheric mood palette (Obsidian base + Muted Teal / Olive-Lime / Cool Silver / Restrained Violet)
const SECTION_MOODS = [
  new THREE.Color(0x3e6b6b), // 00 Hero — Muted Teal
  new THREE.Color(0x6e943b), // 01 Ganit-Kaksha — Controlled Olive-Lime
  new THREE.Color(0x52697a), // 02 Experience — Cool Silver Slate
  new THREE.Color(0x3a706c), // 03 GitHub — Deep Teal
  new THREE.Color(0x5c4f94), // 04 Case Studies — Restrained Violet
  new THREE.Color(0x78a142), // 05 Architecture — Electric Olive
  new THREE.Color(0x52697a), // 06 Credentials — Cool Silver Slate
  new THREE.Color(0x3e6b6b), // 07 Connect — Muted Teal
];

export default function ThreeBackground() {
  const containerRef = useRef(null);
  const cursorHaloRef = useRef(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (prefersReducedMotion() || !supportsWebGL()) {
      setFallbackMode(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const scene = new THREE.Scene();
    // Controlled atmospheric fog so midground & deep-space layers stay clearly legible
    scene.fog = new THREE.FogExp2(0x090b0d, 0.0075);

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      180
    );
    camera.position.set(0, 0.4, 28);

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    container.appendChild(renderer.domElement);

    // ------------------------------------------------------------------
    // 1. VOLUMETRIC & CURSOR-REACTIVE DYNAMIC LIGHTING
    // ------------------------------------------------------------------
    const ambientLight = new THREE.AmbientLight(0xc8d3dc, 0.55);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xc8d3dc, 0x151a1e, 0.65);
    scene.add(hemiLight);

    const cursorLight = new THREE.PointLight(0xc6ff5e, 18, 46, 1.25);
    cursorLight.position.set(0, 2, 12);
    scene.add(cursorLight);

    const sectionLight = new THREE.PointLight(0x3e6b6b, 24, 90, 1.0);
    sectionLight.position.set(-16, 10, -10);
    scene.add(sectionLight);

    const rimLight = new THREE.PointLight(0xc8d3dc, 16, 75, 1.15);
    rimLight.position.set(18, -8, -8);
    scene.add(rimLight);

    // ------------------------------------------------------------------
    // 2. GPU INTERACTIVE RIPPLE & LIQUID-METAL SURFACE (1 draw call)
    //    Reacts to pointer movement, click shockwaves & section transitions
    // ------------------------------------------------------------------
    const rippleGeo = new THREE.PlaneGeometry(
      136,
      82,
      isMobile ? 24 : 60,
      isMobile ? 16 : 36
    );
    const rippleUniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uPulseTime: { value: -10.0 },
      uPulseOrigin: { value: new THREE.Vector2(0, 0) },
      uTint: { value: new THREE.Color(0x3e6b6b) },
      uAccent: { value: new THREE.Color(0xc6ff5e) },
      uSilver: { value: new THREE.Color(0xc8d3dc) },
    };

    const rippleMat = new THREE.ShaderMaterial({
      uniforms: rippleUniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        uniform float uTime;
        uniform float uScroll;
        uniform vec2 uMouse;
        uniform float uPulseTime;
        uniform vec2 uPulseOrigin;
        varying float vWave;
        varying float vCursorDist;
        varying vec2 vUv;

        void main() {
          vUv = uv;
          vec3 pos = position;

          // Organic liquid-metal surface undulation shifted gently by scroll
          float w1 = sin(pos.x * 0.11 + uTime * 0.55 + uScroll * 3.0) *
                     cos(pos.y * 0.13 + uTime * 0.42);
          float w2 = sin((pos.x + pos.y) * 0.08 - uTime * 0.35) * 0.6;
          float baseWave = (w1 + w2) * 0.95;

          // Interactive spatial cursor ripple & subtle distortion
          vec2 cursorWorld = uMouse * vec2(34.0, 20.0);
          float dCursor = length(pos.xy - cursorWorld);
          float cursorRipple = sin(dCursor * 0.55 - uTime * 3.6) * exp(-dCursor * 0.075) * 1.5;

          // Click shockwave ring
          float age = max(0.0, uTime - uPulseTime);
          float pulseDist = length(pos.xy - uPulseOrigin);
          float shockwave = 0.0;
          if (age < 3.2) {
            float radius = age * 24.0;
            float band = exp(-pow((pulseDist - radius) * 0.24, 2.0));
            shockwave = sin((pulseDist - radius) * 0.85) * band * exp(-age * 0.9) * 2.4;
          }

          float totalWave = baseWave + cursorRipple + shockwave;
          pos.z += totalWave;
          vWave = totalWave;
          vCursorDist = dCursor;

          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uTint;
        uniform vec3 uAccent;
        uniform vec3 uSilver;
        varying float vWave;
        varying float vCursorDist;
        varying vec2 vUv;

        void main() {
          float crest = smoothstep(-0.6, 1.9, vWave);
          float cursorGlow = smoothstep(24.0, 0.0, vCursorDist);

          float vignette = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x) *
                           smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.8, vUv.y);

          // Micro architectural dot lattice modulated by wave & cursor proximity
          vec2 cell = abs(fract(vUv * vec2(48.0, 28.0) - 0.5) - 0.5);
          float dotMask = smoothstep(0.095, 0.03, length(cell));

          vec3 obsidianBase = vec3(0.045, 0.06, 0.072);
          vec3 col = mix(obsidianBase, uTint, crest * 0.68);
          col = mix(col, uSilver, pow(crest, 2.0) * 0.24);
          col = mix(col, uAccent, cursorGlow * 0.34 + pow(max(0.0, crest), 3.0) * 0.2);

          float alpha = (0.16 + crest * 0.26 + dotMask * (0.08 + cursorGlow * 0.26)) * vignette;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.58));
        }
      `,
    });

    const ripplePlane = new THREE.Mesh(rippleGeo, rippleMat);
    ripplePlane.position.set(0, 0, -24);
    scene.add(ripplePlane);

    // ------------------------------------------------------------------
    // 3. INFINITE PERSPECTIVE ENGINEERING GRID FLOOR (1 draw call)
    // ------------------------------------------------------------------
    const gridGeo = new THREE.PlaneGeometry(220, 220, 1, 1);
    const gridUniforms = {
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uAccent: { value: new THREE.Color(0xc6ff5e) },
      uLineColor: { value: new THREE.Color(0xc8d3dc) },
    };

    const gridMat = new THREE.ShaderMaterial({
      uniforms: gridUniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldPos = worldPos.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform float uScroll;
        uniform vec2 uMouse;
        uniform vec3 uAccent;
        uniform vec3 uLineColor;
        varying vec3 vWorldPos;

        float gridFactor(vec2 coord, float scale, float width) {
          vec2 p = coord / scale;
          vec2 grid = abs(fract(p - 0.5) - 0.5) / fwidth(p);
          float line = min(grid.x, grid.y);
          return 1.0 - min(line / width, 1.0);
        }

        void main() {
          vec2 scrolledCoord = vWorldPos.xz + vec2(0.0, -uScroll * 26.0);
          float minorGrid = gridFactor(scrolledCoord, 2.4, 1.05) * 0.09;
          float majorGrid = gridFactor(scrolledCoord, 12.0, 1.35) * 0.18;

          vec2 cursorWorld = vec2(uMouse.x * 26.0, -5.0 + uMouse.y * 12.0);
          float distToCursor = length(vWorldPos.xz - cursorWorld);
          float cursorGlow = smoothstep(26.0, 0.0, distToCursor) * 0.38;

          float distFade = smoothstep(105.0, 12.0, length(vWorldPos.xz));
          vec3 color = mix(uLineColor, uAccent, cursorGlow * 1.9);
          float alpha = (minorGrid + majorGrid + majorGrid * cursorGlow * 2.4) * distFade;

          gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.34));
        }
      `,
    });

    const perspectiveGrid = new THREE.Mesh(gridGeo, gridMat);
    perspectiveGrid.rotation.x = -Math.PI / 2;
    perspectiveGrid.position.set(0, -9.2, -18);
    scene.add(perspectiveGrid);

    // ------------------------------------------------------------------
    // 4. CINEMATIC SECTION-TRANSITION DEPTH RINGS (Continuous World)
    // ------------------------------------------------------------------
    const tunnelCount = isMobile ? 7 : 12;
    const tunnelSpacing = 12;
    const tunnelLength = tunnelCount * tunnelSpacing;
    const tunnelGroup = new THREE.Group();
    scene.add(tunnelGroup);

    const tunnelRingGeo = new THREE.RingGeometry(15.2, 15.33, 6);
    const tunnelRings = [];
    for (let i = 0; i < tunnelCount; i++) {
      const isAccent = i % 3 === 0;
      const mat = new THREE.MeshBasicMaterial({
        color: isAccent ? 0xc6ff5e : 0x3e6b6b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: isAccent ? 0.14 : 0.16,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(tunnelRingGeo, mat);
      mesh.rotation.z = (i * Math.PI) / 10;
      const baseZ = 10 - i * tunnelSpacing;
      mesh.position.z = baseZ;
      tunnelGroup.add(mesh);
      tunnelRings.push({ mesh, mat, baseZ, isAccent });
    }

    // ------------------------------------------------------------------
    // 5. DEEP-SPACE DUST & METALLIC GEOMETRIC FRAGMENTS (InstancedMesh)
    // ------------------------------------------------------------------
    const dustCount = isMobile ? 160 : 400;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 120;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 90;
      dustPositions[i * 3 + 2] = -20 - Math.random() * 42;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xc8d3dc,
      size: 0.16,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    });
    const dustField = new THREE.Points(dustGeo, dustMat);
    scene.add(dustField);

    const shardCount = isMobile ? 8 : 20;
    const shardGeo = new THREE.OctahedronGeometry(0.55, 0);
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0x3b4854,
      emissive: 0x0f161b,
      emissiveIntensity: 0.45,
      metalness: 0.78,
      roughness: 0.24,
      flatShading: true,
    });
    const shardsMesh = new THREE.InstancedMesh(shardGeo, shardMat, shardCount);
    const shardData = [];
    const shardDummy = new THREE.Object3D();

    for (let i = 0; i < shardCount; i++) {
      const layerType = i % 3;
      const zDepth =
        layerType === 0
          ? -20 - Math.random() * 10
          : layerType === 1
          ? -11 + Math.random() * 7
          : -1 + Math.random() * 7;

      const scale =
        layerType === 0
          ? 0.5 + Math.random() * 0.4
          : layerType === 1
          ? 0.68 + Math.random() * 0.55
          : 0.38 + Math.random() * 0.35;

      shardData.push({
        basePos: new THREE.Vector3(
          (Math.random() - 0.5) * (layerType === 2 ? 42 : 66),
          (Math.random() - 0.5) * 34,
          zDepth
        ),
        rotSpeed: new THREE.Vector3(
          (Math.random() - 0.5) * 0.45,
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.35
        ),
        scale,
        layerType,
        phase: Math.random() * Math.PI * 2,
      });
    }
    scene.add(shardsMesh);

    // ------------------------------------------------------------------
    // 6. PRESERVED FLOATING CODE SYMBOLS + PROXIMITY NETWORK
    // ------------------------------------------------------------------
    const textures = CODE_TOKENS.map(createMonochromeSymbolTexture);
    const palette = [
      { hex: 0xc8d3dc, weight: 0.46 },
      { hex: 0x4f8a8a, weight: 0.24 },
      { hex: 0x8272cc, weight: 0.14 },
      { hex: 0xc6ff5e, weight: 0.16 },
    ];

    const pickColor = (idx) => {
      const r = ((idx * 37) % 100) / 100;
      let acc = 0;
      for (const p of palette) {
        acc += p.weight;
        if (r <= acc) return p.hex;
      }
      return 0xc8d3dc;
    };

    const symbolCount = isMobile ? 34 : 74;
    const midGroup = new THREE.Group();
    const nearGroup = new THREE.Group();
    scene.add(midGroup);
    scene.add(nearGroup);

    const sprites = [];
    const spriteMats = [];

    for (let i = 0; i < symbolCount; i++) {
      const tex = textures[i % textures.length];
      const baseHex = pickColor(i);
      const isNearPlane = i % 4 === 0;
      const zPos = isNearPlane ? -1 + Math.random() * 9 : -19 + Math.random() * 15;

      const mat = new THREE.SpriteMaterial({
        map: tex,
        color: baseHex,
        transparent: true,
        opacity: isNearPlane ? 0.14 + Math.random() * 0.12 : 0.18 + Math.random() * 0.18,
        depthWrite: false,
      });
      spriteMats.push(mat);

      const sprite = new THREE.Sprite(mat);
      const basePos = new THREE.Vector3(
        (Math.random() - 0.5) * (isNearPlane ? 48 : 74),
        (Math.random() - 0.5) * (isNearPlane ? 36 : 56),
        zPos
      );
      sprite.position.copy(basePos);

      const baseScale = isNearPlane ? 1.5 + Math.random() * 0.8 : 1.0 + Math.random() * 0.9;
      sprite.scale.set(baseScale, baseScale, 1);

      (isNearPlane ? nearGroup : midGroup).add(sprite);
      sprites.push({
        sprite,
        basePos,
        baseScale,
        baseOpacity: mat.opacity,
        isNearPlane,
        speed: 0.22 + Math.random() * 0.44,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const maxLineSegments = isMobile ? 0 : 48;
    let lineSegments = null;
    let lineGeo = null;
    let lineMat = null;
    let linePositions = null;

    if (maxLineSegments > 0) {
      linePositions = new Float32Array(maxLineSegments * 2 * 3);
      lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
      lineGeo.setDrawRange(0, 0);
      lineMat = new THREE.LineBasicMaterial({
        color: 0xc6ff5e,
        transparent: true,
        opacity: 0.26,
      });
      lineSegments = new THREE.LineSegments(lineGeo, lineMat);
      scene.add(lineSegments);
    }

    // ------------------------------------------------------------------
    // 7. PRESERVED TORUSKNOT & ICOSAHEDRON WIREFRAME MANIFOLDS (Perimeter Framing)
    // ------------------------------------------------------------------
    const torusGeo = new THREE.TorusKnotGeometry(4.4, 1.0, 96, 14);
    const torusMat = new THREE.MeshBasicMaterial({
      color: 0xc8d3dc,
      wireframe: true,
      transparent: true,
      opacity: 0.065,
    });
    const torusKnot = new THREE.Mesh(torusGeo, torusMat);
    torusKnot.position.set(-24, -4, -24);
    scene.add(torusKnot);

    const icoGeo = new THREE.IcosahedronGeometry(5.2, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x3e6b6b,
      wireframe: true,
      transparent: true,
      opacity: 0.085,
    });
    const icosahedron = new THREE.Mesh(icoGeo, icoMat);
    icosahedron.position.set(23, 8, -24);
    scene.add(icosahedron);

    // ------------------------------------------------------------------
    // 8. INTERACTIVE CURSOR INERTIA, LIVING SURGE & LIFECYCLE
    // ------------------------------------------------------------------
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const haloPos = { x: window.innerWidth / 2, y: window.innerHeight / 2, tx: window.innerWidth / 2, ty: window.innerHeight / 2 };
    let scrollY = window.scrollY;
    let paused = document.hidden;
    let interactionSurge = 0;
    const clock = new THREE.Clock();

    const onMouseMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
      haloPos.tx = e.clientX;
      haloPos.ty = e.clientY;
    };

    const onPointerDown = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = -(e.clientY / window.innerHeight - 0.5) * 2;
      if (isMobile) {
        mouse.tx = nx;
        mouse.ty = ny;
      }
      rippleUniforms.uPulseTime.value = clock.getElapsedTime();
      rippleUniforms.uPulseOrigin.value.set(nx * 34.0, ny * 20.0);
      interactionSurge = 1.0;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onVisibility = () => {
      paused = document.hidden;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onMouseMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize);

    const targetMoodColor = new THREE.Color(0x3e6b6b);
    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (paused) return;

      const t = clock.getElapsedTime();
      mouse.x += (mouse.tx - mouse.x) * 0.065;
      mouse.y += (mouse.ty - mouse.y) * 0.065;
      interactionSurge *= 0.94;

      // Smooth organic cursor halo with inertia (zero React re-renders)
      if (cursorHaloRef.current && !isMobile) {
        haloPos.x += (haloPos.tx - haloPos.x) * 0.12;
        haloPos.y += (haloPos.ty - haloPos.y) * 0.12;
        cursorHaloRef.current.style.transform = `translate3d(${haloPos.x.toFixed(1)}px, ${haloPos.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
        cursorHaloRef.current.style.opacity = '1';
      }

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollFactor = Math.min(1, scrollY / maxScroll);

      // Section-aware environmental color interpolation
      const moodFloat = scrollFactor * (SECTION_MOODS.length - 1);
      const moodIdx = Math.min(SECTION_MOODS.length - 2, Math.floor(moodFloat));
      const moodAlpha = moodFloat - moodIdx;
      targetMoodColor.copy(SECTION_MOODS[moodIdx]).lerp(SECTION_MOODS[moodIdx + 1], moodAlpha);

      sectionLight.color.lerp(targetMoodColor, 0.05);
      icoMat.color.lerp(targetMoodColor, 0.05);
      rippleUniforms.uTint.value.lerp(targetMoodColor, 0.05);

      // Shader uniforms
      rippleUniforms.uTime.value = t;
      rippleUniforms.uScroll.value = scrollFactor;
      rippleUniforms.uMouse.value.set(mouse.x, mouse.y);
      gridUniforms.uScroll.value = scrollFactor;
      gridUniforms.uMouse.value.set(mouse.x, mouse.y);

      // Cursor-reactive dynamic light + click surge
      const cursorWorldX = mouse.x * 24;
      const cursorWorldY = mouse.y * 15;
      cursorLight.position.x += (cursorWorldX * 0.75 - cursorLight.position.x) * 0.09;
      cursorLight.position.y += (cursorWorldY * 0.75 - cursorLight.position.y) * 0.09;
      cursorLight.intensity = 18 + interactionSurge * 14;

      // Scroll-driven depth tunnel rings
      const tunnelOffset = scrollFactor * tunnelLength * 1.35;
      for (let i = 0; i < tunnelRings.length; i++) {
        const tr = tunnelRings[i];
        let z = tr.baseZ + tunnelOffset;
        while (z > 20) z -= tunnelLength;
        tr.mesh.position.z = z;
        tr.mesh.rotation.z += 0.0008 * (tr.isAccent ? 1 : -1);
        const fade = Math.max(0, Math.min(1, 1 - Math.abs(z + 24) / 56));
        tr.mat.opacity = (tr.isAccent ? 0.14 : 0.16) * fade;
      }
      tunnelGroup.rotation.x = mouse.y * 0.03;
      tunnelGroup.rotation.y = -mouse.x * 0.04;

      // Multi-layer parallax across Z-depths
      dustField.rotation.y = t * 0.008 - mouse.x * 0.025;
      dustField.position.y = scrollFactor * 3.5;

      midGroup.rotation.y = mouse.x * 0.05 + scrollFactor * 0.18;
      midGroup.rotation.x = -mouse.y * 0.035;

      nearGroup.rotation.y = mouse.x * 0.11;
      nearGroup.rotation.x = -mouse.y * 0.08;

      // Floating metallic fragments
      for (let i = 0; i < shardCount; i++) {
        const sd = shardData[i];
        const pFactor = sd.layerType === 0 ? 0.7 : sd.layerType === 1 ? 1.6 : 2.9;
        shardDummy.position.set(
          sd.basePos.x + Math.cos(t * 0.35 + sd.phase) * 0.85 - mouse.x * pFactor,
          sd.basePos.y + Math.sin(t * 0.45 + sd.phase) * 0.95 - mouse.y * pFactor + scrollFactor * pFactor * 1.5,
          sd.basePos.z
        );
        shardDummy.rotation.set(
          t * sd.rotSpeed.x + scrollFactor * 1.6,
          t * sd.rotSpeed.y,
          t * sd.rotSpeed.z
        );
        shardDummy.scale.setScalar(sd.scale);
        shardDummy.updateMatrix();
        shardsMesh.setMatrixAt(i, shardDummy.matrix);
      }
      shardsMesh.instanceMatrix.needsUpdate = true;

      // Interactive floating code tokens + proximity connections
      const nearCursorNodes = [];
      for (let i = 0; i < sprites.length; i++) {
        const s = sprites[i];
        const driftY = Math.sin(t * s.speed + s.phase) * (s.isNearPlane ? 1.05 : 0.72);
        const driftX = Math.cos(t * s.speed * 0.65 + s.phase) * 0.52;

        let targetX = s.basePos.x + driftX;
        let targetY = s.basePos.y + driftY;

        if (!isMobile) {
          const dx = targetX - cursorWorldX;
          const dy = targetY - cursorWorldY;
          const dist = Math.hypot(dx, dy);
          if (dist < 14 && dist > 0.01) {
            const influence = 1 - dist / 14;
            const push = influence * (2.2 + interactionSurge * 1.4);
            targetX += (dx / dist) * push;
            targetY += (dy / dist) * push;
            const boost = 1 + influence * 0.42;
            s.sprite.scale.set(s.baseScale * boost, s.baseScale * boost, 1);
            s.sprite.material.opacity = Math.min(0.95, s.baseOpacity + influence * 0.4);
            if (!s.isNearPlane && nearCursorNodes.length < 13) {
              nearCursorNodes.push(s.sprite.position);
            }
          } else {
            s.sprite.scale.set(s.baseScale, s.baseScale, 1);
            s.sprite.material.opacity = s.baseOpacity;
          }
        }

        s.sprite.position.x += (targetX - s.sprite.position.x) * 0.09;
        s.sprite.position.y += (targetY - s.sprite.position.y) * 0.09;
      }

      if (lineSegments && linePositions) {
        let segIdx = 0;
        for (let i = 0; i < nearCursorNodes.length && segIdx < maxLineSegments; i++) {
          for (let j = i + 1; j < nearCursorNodes.length && segIdx < maxLineSegments; j++) {
            const a = nearCursorNodes[i];
            const b = nearCursorNodes[j];
            if (a.distanceTo(b) < 15.5) {
              const offset = segIdx * 6;
              linePositions[offset] = a.x;
              linePositions[offset + 1] = a.y;
              linePositions[offset + 2] = a.z;
              linePositions[offset + 3] = b.x;
              linePositions[offset + 4] = b.y;
              linePositions[offset + 5] = b.z;
              segIdx++;
            }
          }
        }
        lineGeo.setDrawRange(0, segIdx * 2);
        lineGeo.attributes.position.needsUpdate = true;
      }

      // Wireframe manifolds transform subtly with scroll & time
      torusKnot.rotation.x = t * 0.08 + scrollFactor * 1.6;
      torusKnot.rotation.y = t * 0.11;
      torusKnot.position.y = 6 - scrollFactor * 4.5;

      icosahedron.rotation.x = -t * 0.07;
      icosahedron.rotation.y = t * 0.09 + scrollFactor * 1.4;
      icosahedron.position.y = -7 + scrollFactor * 4.0;

      // Scroll-reactive camera trajectory
      camera.position.x += (mouse.x * 2.5 - camera.position.x) * 0.04;
      camera.position.y += (0.4 + mouse.y * 1.6 - scrollFactor * 3.4 - camera.position.y) * 0.04;
      camera.position.z += (28 - scrollFactor * 5.5 - camera.position.z) * 0.04;
      camera.lookAt(0, -1.0 - scrollFactor * 2.0, -12);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onMouseMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      textures.forEach((tex) => tex.dispose());
      spriteMats.forEach((m) => m.dispose());
      dustGeo.dispose();
      dustMat.dispose();
      gridGeo.dispose();
      gridMat.dispose();
      rippleGeo.dispose();
      rippleMat.dispose();
      tunnelRingGeo.dispose();
      tunnelRings.forEach((tr) => tr.mat.dispose());
      shardGeo.dispose();
      shardMat.dispose();
      if (lineGeo) lineGeo.dispose();
      if (lineMat) lineMat.dispose();
      torusGeo.dispose();
      torusMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 bg-[#090B0D] overflow-hidden"
      aria-hidden="true"
    >
      <div className="bg-coord-grid absolute inset-0 opacity-60" />
      <div className="bg-film-grain absolute inset-0" />

      {/* Restrained Volumetric Environmental Glows */}
      <div
        className="absolute -top-36 -left-24 h-[600px] w-[600px] rounded-full opacity-35 blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(62,107,107,0.48) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-1/3 right-[-120px] h-[520px] w-[520px] rounded-full opacity-25 blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(109,92,174,0.35) 0%, transparent 70%)' }}
      />

      {/* Interactive Spatial Cursor Light Field (with smooth inertia) */}
      <div
        ref={cursorHaloRef}
        className="hidden md:block fixed top-0 left-0 h-[440px] w-[440px] rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle, rgba(198,255,94,0.11) 0%, rgba(62,107,107,0.09) 38%, transparent 70%)',
        }}
      />

      {!fallbackMode && <div ref={containerRef} className="absolute inset-0" />}
    </div>
  );
}
