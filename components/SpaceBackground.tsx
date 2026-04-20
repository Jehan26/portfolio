"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type NebulaMesh = THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;

function createStarMaterial() {
  return new THREE.ShaderMaterial({
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    vertexShader: `
      attribute float size;
      varying vec3 vColor;

      void main() {
        vColor = color;
        vec4 modelViewPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * (380.0 / -modelViewPosition.z);
        gl_Position = projectionMatrix * modelViewPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;

      void main() {
        vec2 point = gl_PointCoord - vec2(0.5);
        float distanceFromCenter = length(point);

        if (distanceFromCenter > 0.5) {
          discard;
        }

        float alpha = 1.0 - smoothstep(0.12, 0.5, distanceFromCenter);
        gl_FragColor = vec4(vColor, alpha);
      }
    `,
  });
}

function createNebulaTexture(color: THREE.ColorRepresentation) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const context = canvas.getContext("2d");
  if (!context) {
    return null;
  }

  const gradient = context.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  const threeColor = new THREE.Color(color);
  const hex = `#${threeColor.getHexString()}`;

  gradient.addColorStop(0, `${hex}f2`);
  gradient.addColorStop(0.3, `${hex}b3`);
  gradient.addColorStop(0.7, `${hex}29`);
  gradient.addColorStop(1, `${hex}00`);

  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);

  return new THREE.CanvasTexture(canvas);
}

export default function SpaceBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      70,
      window.innerWidth / window.innerHeight,
      0.1,
      2200
    );
    camera.position.z = 500;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = "h-full w-full";
    mount.appendChild(renderer.domElement);

    const starPalette = [
      new THREE.Color("#ffffff"),
      new THREE.Color("#dbeafe"),
      new THREE.Color("#93c5fd"),
      new THREE.Color("#67e8f9"),
      new THREE.Color("#a5b4fc"),
    ];

    const backgroundStarCount = 18000;
    const backgroundPositions = new Float32Array(backgroundStarCount * 3);
    const backgroundColors = new Float32Array(backgroundStarCount * 3);
    const backgroundSizes = new Float32Array(backgroundStarCount);

    for (let index = 0; index < backgroundStarCount; index += 1) {
      const radius = 420 + Math.random() * 820;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const color = starPalette[Math.floor(Math.random() * starPalette.length)];
      const brightness = 0.72 + Math.random() * 0.28;

      backgroundPositions[index * 3] =
        radius * Math.sin(phi) * Math.cos(theta);
      backgroundPositions[index * 3 + 1] =
        radius * Math.sin(phi) * Math.sin(theta);
      backgroundPositions[index * 3 + 2] = radius * Math.cos(phi);

      backgroundColors[index * 3] = Math.min(color.r * brightness, 1);
      backgroundColors[index * 3 + 1] = Math.min(color.g * brightness, 1);
      backgroundColors[index * 3 + 2] = Math.min(color.b * brightness, 1);

      backgroundSizes[index] = 0.55 + Math.random() * 2.7;
    }

    const backgroundGeometry = new THREE.BufferGeometry();
    backgroundGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(backgroundPositions, 3)
    );
    backgroundGeometry.setAttribute(
      "color",
      new THREE.BufferAttribute(backgroundColors, 3)
    );
    backgroundGeometry.setAttribute(
      "size",
      new THREE.BufferAttribute(backgroundSizes, 1)
    );

    const backgroundStars = new THREE.Points(
      backgroundGeometry,
      createStarMaterial()
    );
    scene.add(backgroundStars);

    const heroSparkleCount = 900;
    const sparklePositions = new Float32Array(heroSparkleCount * 3);
    const sparkleColors = new Float32Array(heroSparkleCount * 3);
    const sparkleSizes = new Float32Array(heroSparkleCount);

    for (let index = 0; index < heroSparkleCount; index += 1) {
      const color = starPalette[Math.floor(Math.random() * starPalette.length)];

      sparklePositions[index * 3] = (Math.random() - 0.5) * 1400;
      sparklePositions[index * 3 + 1] = (Math.random() - 0.5) * 980;
      sparklePositions[index * 3 + 2] = -120 - Math.random() * 540;

      sparkleColors[index * 3] = color.r;
      sparkleColors[index * 3 + 1] = color.g;
      sparkleColors[index * 3 + 2] = color.b;

      sparkleSizes[index] = 1.4 + Math.random() * 3.9;
    }

    const sparkleGeometry = new THREE.BufferGeometry();
    sparkleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(sparklePositions, 3)
    );
    sparkleGeometry.setAttribute(
      "color",
      new THREE.BufferAttribute(sparkleColors, 3)
    );
    sparkleGeometry.setAttribute(
      "size",
      new THREE.BufferAttribute(sparkleSizes, 1)
    );

    const sparkles = new THREE.Points(sparkleGeometry, createStarMaterial());
    scene.add(sparkles);

    const createNebula = (
      color: THREE.ColorRepresentation,
      opacity: number,
      x: number,
      y: number,
      z: number,
      rotationX: number,
      rotationY: number,
      scale: number
    ) => {
      const texture = createNebulaTexture(color);
      const geometry = new THREE.PlaneGeometry(scale, scale);
      const material = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const mesh: NebulaMesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      mesh.rotation.set(rotationX, rotationY, Math.random() * Math.PI);
      scene.add(mesh);

      return mesh;
    };

    const nebulas = [
      createNebula("#312e81", 0.18, 280, 140, -360, 0.24, 0.14, 1100),
      createNebula("#0f766e", 0.14, -320, -50, -300, -0.18, 0.35, 900),
      createNebula("#1d4ed8", 0.13, 60, -200, -520, 0.08, 0.08, 840),
      createNebula("#4f46e5", 0.1, -140, 240, -420, -0.12, 0.2, 690),
    ];

    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let animationFrameId = 0;

    const animate = () => {
      animationFrameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      backgroundStars.rotation.y = elapsed * 0.0045;
      backgroundStars.rotation.x = elapsed * 0.0015;
      sparkles.rotation.y = -elapsed * 0.003;

      nebulas.forEach((nebula, index) => {
        nebula.rotation.z += 0.00018 * (index % 2 === 0 ? 1 : -1);
        nebula.material.opacity =
          [0.18, 0.14, 0.13, 0.1][index] *
          (0.84 + Math.sin(elapsed * 0.34 + index) * 0.16);
      });

      camera.position.x += (mouseX * 18 - camera.position.x) * 0.02;
      camera.position.y += (-mouseY * 12 - camera.position.y) * 0.02;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);

      scene.traverse((object) => {
        if (object instanceof THREE.Points) {
          object.geometry.dispose();
          const material = object.material;
          if (material instanceof THREE.ShaderMaterial) {
            material.dispose();
          }
        }

        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          if (object.material.map) {
            object.material.map.dispose();
          }
          object.material.dispose();
        }
      });

      renderer.dispose();

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
