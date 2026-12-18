import React, { useEffect, useRef } from "react";
import * as THREE from "three";

// Serene architectural 3D backdrop: brushed-gold halo rings & soft warm light dust
export default function Ambient3DScene({ orbitAngleRef, reducedMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 11;

    const ambient = new THREE.AmbientLight(0xfff1dc, 0.7);
    const keyLight = new THREE.DirectionalLight(0xd4b27a, 1.2);
    keyLight.position.set(4, 6, 5);
    scene.add(ambient, keyLight);

    const rig = new THREE.Group();
    scene.add(rig);

    // Thin architectural champagne-gold rings
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xc9a66b,
      roughness: 0.3,
      metalness: 0.85,
      transparent: true,
      opacity: 0.24
    });

    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.014, 16, 120), ringMat);
    outerRing.rotation.x = Math.PI * 0.38;

    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.01, 16, 100), ringMat);
    innerRing.rotation.x = -Math.PI * 0.28;
    innerRing.rotation.y = Math.PI * 0.2;

    rig.add(outerRing, innerRing);

    // Subtle warm dust particles
    const count = 48;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xe6cfa8,
      size: 0.045,
      transparent: true,
      opacity: 0.45
    });
    const dust = new THREE.Points(particleGeo, particleMat);
    rig.add(dust);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const animate = (t) => {
      rafId = requestAnimationFrame(animate);
      const sec = t * 0.001;
      const scrollRad = (orbitAngleRef.current || 0) * 0.035;

      rig.rotation.y = scrollRad * 0.35 + sec * 0.03;
      outerRing.rotation.z = sec * 0.05;
      innerRing.rotation.z = -sec * 0.04;

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, [orbitAngleRef, reducedMotion]);

  return <canvas ref={canvasRef} className="ambient-3d-canvas" aria-hidden="true" />;
}
