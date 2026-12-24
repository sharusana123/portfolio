import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import * as THREE from "three";
import { FontLoader } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";

const TITLE_TEXT = "SHARULEKHA G";

function createSkyTealVioletTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, "#38bdf8"); // sky-400
  grad.addColorStop(0.5, "#5eead4"); // teal-300
  grad.addColorStop(1, "#a78bfa"); // violet-400

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function IntroOverlay({ onComplete }) {
  const containerRef = useRef(null);
  const canvasHostRef = useRef(null);
  const lineRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    const host = canvasHostRef.current;
    const container = containerRef.current;
    if (!host || !container) return;

    const width = host.clientWidth || window.innerWidth;
    const height = host.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#030712");

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 11);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    scene.environmentIntensity = 0.75;

    const ambientLight = new THREE.AmbientLight("#1e3a8a", 0.55);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight("#dbeafe", 2.2);
    keyLight.position.set(4, 6, 8);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#3b82f6", 1.8);
    rimLight.position.set(-6, -3, -4);
    scene.add(rimLight);

    const backGlowLight = new THREE.PointLight("#2563eb", 3.5, 22);
    backGlowLight.position.set(0, 0.2, -2.5);
    scene.add(backGlowLight);

    const sweepLight = new THREE.PointLight("#e0f2fe", 0, 12, 1.5);
    sweepLight.position.set(-10, 0.8, 3.2);
    scene.add(sweepLight);

    const particleCount = 45;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
      speeds[i] = 0.15 + Math.random() * 0.35;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: "#60a5fa",
      size: 0.055,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const titleGroup = new THREE.Group();
    titleGroup.position.y = 0.45;
    scene.add(titleGroup);

    let totalWidth = 10;
    let tiltEnabled = false;
    const targetTilt = { x: 0, y: 0 };
    let gsCtx = null;

    const updateResponsiveScale = () => {
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      const vFov = (camera.fov * Math.PI) / 180;
      const visibleHeight = 2 * Math.tan(vFov / 2) * camera.position.z;
      const visibleWidth = visibleHeight * camera.aspect;
      const desiredWidth = visibleWidth * 0.84;
      const scale = Math.min(1.05, desiredWidth / Math.max(totalWidth, 1));
      titleGroup.scale.setScalar(scale);
    };

    const handlePointerMove = (e) => {
      if (!tiltEnabled) return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetTilt.y = nx * 0.14;
      targetTilt.x = -ny * 0.09;
    };

    const handlePointerLeave = () => {
      targetTilt.x = 0;
      targetTilt.y = 0;
    };

    window.addEventListener("resize", updateResponsiveScale);
    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);

    const fontLoader = new FontLoader();
    const iceTexture = createSkyTealVioletTexture();

    const letterMaterial = new THREE.MeshPhysicalMaterial({
      map: iceTexture,
      color: new THREE.Color("#ffffff"),
      metalness: 0.45,
      roughness: 0.22,
      clearcoat: 0.85,
      clearcoatRoughness: 0.15,
      reflectivity: 0.9,
      transparent: true,
      opacity: 0,
    });

    let disposed = false;
    const letterMaterials = [];
    const letterGeometries = [];
    let endTimer = null;

    fontLoader.load("/fonts/Montserrat-ExtraBold.typeface.json", (font) => {
      if (disposed) return;

      const fontSize = 0.95;
      const letterSpacing = 0.11;
      const spaceWidth = 0.42;

      const chars = TITLE_TEXT.split("");
      const charData = [];
      let cursorX = 0;

      chars.forEach((ch) => {
        if (ch === " ") {
          cursorX += spaceWidth;
          return;
        }
        const geo = new TextGeometry(ch, {
          font,
          size: fontSize,
          depth: 0.24,
          curveSegments: 8,
          bevelEnabled: true,
          bevelThickness: 0.04,
          bevelSize: 0.026,
          bevelOffset: 0,
          bevelSegments: 3,
        });
        geo.computeBoundingBox();
        const bb = geo.boundingBox;
        const charWidth = bb.max.x - bb.min.x;
        const centerX = (bb.min.x + bb.max.x) / 2;
        const centerY = (bb.min.y + bb.max.y) / 2;
        geo.translate(-centerX, -centerY, -0.13);

        charData.push({
          geo,
          x: cursorX + charWidth / 2,
        });
        cursorX += charWidth + letterSpacing;
      });

      totalWidth = cursorX - letterSpacing;
      const offsetX = totalWidth / 2;

      const skyColor = new THREE.Color("#38bdf8");
      const tealColor = new THREE.Color("#5eead4");
      const violetColor = new THREE.Color("#a78bfa");

      const letterWrappers = charData.map((item, idx) => {
        const mat = letterMaterial.clone();
        const t = charData.length > 1 ? idx / (charData.length - 1) : 0;
        mat.color =
          t < 0.5
            ? new THREE.Color().lerpColors(skyColor, tealColor, t * 2)
            : new THREE.Color().lerpColors(tealColor, violetColor, (t - 0.5) * 2);
        letterMaterials.push(mat);
        letterGeometries.push(item.geo);

        const mesh = new THREE.Mesh(item.geo, mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const wrapper = new THREE.Group();
        wrapper.position.set(item.x - offsetX, 0, -1.4);
        wrapper.rotation.y = -Math.PI * 0.65;
        wrapper.scale.setScalar(0.65);
        wrapper.add(mesh);

        titleGroup.add(wrapper);
        return { wrapper, mat };
      });

      updateResponsiveScale();

      gsCtx = gsap.context(() => {
        const tl = gsap.timeline();

        // Fast, crisp sequential reveal (0.11s stagger, 0.42s turn)
        letterWrappers.forEach(({ wrapper, mat }, idx) => {
          const startAt = 0.1 + idx * 0.11;
          tl.to(mat, { opacity: 1, duration: 0.25, ease: "power2.out" }, startAt)
            .to(wrapper.position, { z: 0, duration: 0.42, ease: "power3.out" }, startAt)
            .to(wrapper.rotation, { y: 0, duration: 0.42, ease: "power3.out" }, startAt)
            .to(
              wrapper.scale,
              { x: 1, y: 1, z: 1, duration: 0.42, ease: "power3.out" },
              startAt
            );
        });

        const afterLetters = 0.1 + (letterWrappers.length - 1) * 0.11 + 0.42;

        // Sweep silver-blue reflection across the name
        tl.set(sweepLight.position, { x: -totalWidth * 0.65 }, afterLetters)
          .to(sweepLight, { intensity: 14, duration: 0.2, ease: "power2.in" }, afterLetters)
          .to(
            sweepLight.position,
            { x: totalWidth * 0.65, duration: 0.65, ease: "power2.inOut" },
            afterLetters
          )
          .to(sweepLight, { intensity: 0, duration: 0.25, ease: "power2.out" }, afterLetters + 0.5);

        // Expand glowing blue horizontal line
        if (lineRef.current) {
          tl.fromTo(
            lineRef.current,
            { scaleX: 0, opacity: 0 },
            { scaleX: 1, opacity: 1, duration: 0.45, ease: "power3.out" },
            afterLetters + 0.2
          );
        }

        // Reveal JAVA DEVELOPER below the line
        if (subtitleRef.current) {
          tl.fromTo(
            subtitleRef.current,
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
              ease: "power3.out",
              onComplete: () => {
                tiltEnabled = true;
                endTimer = setTimeout(() => {
                  onComplete();
                }, 700);
              },
            },
            afterLetters + 0.4
          );
        }
      }, containerRef);
    });

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      const posAttr = particleGeo.attributes.position;
      for (let i = 0; i < particleCount; i++) {
        posAttr.array[i * 3 + 1] += speeds[i] * 0.004;
        if (posAttr.array[i * 3 + 1] > 6) {
          posAttr.array[i * 3 + 1] = -6;
        }
      }
      posAttr.needsUpdate = true;
      particles.rotation.y = elapsed * 0.015;

      if (tiltEnabled) {
        titleGroup.rotation.y += (targetTilt.y - titleGroup.rotation.y) * 0.06;
        titleGroup.rotation.x += (targetTilt.x - titleGroup.rotation.x) * 0.06;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      if (endTimer) clearTimeout(endTimer);
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateResponsiveScale);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      if (gsCtx) gsCtx.revert();
      letterGeometries.forEach((g) => g.dispose());
      letterMaterials.forEach((m) => m.dispose());
      letterMaterial.dispose();
      iceTexture.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      envTexture.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [onComplete]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[200] h-screen w-full overflow-hidden bg-[#030712] flex flex-col items-center justify-center select-none"
    >
      {/* Subtle Blue Radial Lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 46%, rgba(37, 99, 235, 0.22) 0%, rgba(15, 23, 42, 0.35) 38%, rgba(3, 7, 18, 0.95) 75%)",
        }}
      />

      {/* Three.js WebGL Canvas */}
      <div ref={canvasHostRef} className="absolute inset-0 w-full h-full" />

      {/* Glowing Line & JAVA DEVELOPER */}
      <div className="relative z-10 pointer-events-none flex flex-col items-center mt-24 sm:mt-28 md:mt-32 px-4">
        <div
          ref={lineRef}
          style={{ transform: "scaleX(0)", opacity: 0 }}
          className="h-[1.5px] w-44 sm:w-56 md:w-72 bg-gradient-to-r from-transparent via-sky-400 to-transparent shadow-[0_0_14px_rgba(56,189,248,0.65)] origin-center"
        />
        <p
          ref={subtitleRef}
          style={{ opacity: 0, fontFamily: "'Montserrat', sans-serif" }}
          className="mt-5 text-xs sm:text-sm md:text-base font-bold uppercase tracking-[0.45em] text-sky-200/90 text-center"
        >
          JAVA DEVELOPER
        </p>
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="absolute bottom-8 z-20 text-xs font-mono text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
      >
        Skip intro →
      </button>
    </motion.div>
  );
}
