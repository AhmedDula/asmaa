"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { stars } from "../data/stars";
import { backgroundStars } from "../data/background";
import { constellations } from "../data/constellations";

function SkyScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    // Scene
    const scene = new THREE.Scene();
    const sky = new THREE.Group();
    scene.add(sky);

    // Camera
    const camera = new THREE.PerspectiveCamera(62, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 0);

    // Convert catalogue coordinates (right ascension in hours, declination in degrees) to a point on a sphere
    const RADIUS = 4;
    const toVector = (ra: number, dec: number, radius: number) => {
      const phi = (ra / 24) * Math.PI * 2;
      const theta = (dec * Math.PI) / 180;
      return new THREE.Vector3(
        radius * Math.cos(theta) * Math.cos(phi),
        radius * Math.sin(theta),
        -radius * Math.cos(theta) * Math.sin(phi)
      );
    };

    // Background
    const backdrop = new Float32Array(backgroundStars.length * 3);
    backgroundStars.forEach(([ra, dec], index) => {
      const point = toVector(ra, dec, RADIUS);
      backdrop[index * 3] = point.x;
      backdrop[index * 3 + 1] = point.y;
      backdrop[index * 3 + 2] = point.z;
    });

    const backdropGeometry = new THREE.BufferGeometry();
    backdropGeometry.setAttribute("position", new THREE.BufferAttribute(backdrop, 3));
    const backdropMaterial = new THREE.PointsMaterial({
      color: new THREE.Color("#eef0e9"),
      size: 1.4,
      sizeAttenuation: false,
      transparent: true,
      opacity: 0.42,
    });
    const backdropPoints = new THREE.Points(backdropGeometry, backdropMaterial);
    sky.add(backdropPoints);

    // The charted stars
    const chart = new Float32Array(stars.length * 3);
    const chartColours = new Float32Array(stars.length * 3);
    const chalk = new THREE.Color("#eef0e9");
    const acid = new THREE.Color("#d8f24d");

    stars.forEach((star, index) => {
      const point = toVector(star.ra, star.dec, RADIUS);
      chart[index * 3] = point.x;
      chart[index * 3 + 1] = point.y;
      chart[index * 3 + 2] = point.z;
      const colour = star.mag < 1.7 ? acid : chalk;
      chartColours[index * 3] = colour.r;
      chartColours[index * 3 + 1] = colour.g;
      chartColours[index * 3 + 2] = colour.b;
    });

    const chartGeometry = new THREE.BufferGeometry();
    chartGeometry.setAttribute("position", new THREE.BufferAttribute(chart, 3));
    chartGeometry.setAttribute("color", new THREE.BufferAttribute(chartColours, 3));
    const chartMaterial = new THREE.PointsMaterial({
      size: 2.8,
      sizeAttenuation: false,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
    });
    const chartPoints = new THREE.Points(chartGeometry, chartMaterial);
    sky.add(chartPoints);

    // Figures
    const bySlug = new Map(stars.map((star) => [star.slug, star]));
    const segments: number[] = [];
    constellations.forEach((constellation) => {
      constellation.figure.forEach(([from, to]) => {
        const a = bySlug.get(from);
        const b = bySlug.get(to);
        if (!a || !b) return;
        const start = toVector(a.ra, a.dec, RADIUS);
        const end = toVector(b.ra, b.dec, RADIUS);
        segments.push(start.x, start.y, start.z, end.x, end.y, end.z);
      });
    });

    const figureGeometry = new THREE.BufferGeometry();
    figureGeometry.setAttribute("position", new THREE.Float32BufferAttribute(segments, 3));
    const figureMaterial = new THREE.LineBasicMaterial({
      color: new THREE.Color("#d8f24d"),
      transparent: true,
      opacity: 0.28,
    });
    const figures = new THREE.LineSegments(figureGeometry, figureMaterial);
    sky.add(figures);

    // Resize
    const frame = container;

    function resizeRendererToDisplaySize() {
      const width = frame.clientWidth;
      const height = frame.clientHeight;
      const resized = renderer.domElement.width !== width * renderer.getPixelRatio();
      if (resized) {
        renderer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      }
      return resized;
    }

    // Pointer
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove);

    // frame Requiest
    let animationId: number;
    const clock = new THREE.Clock();

    function animate() {
      animationId = requestAnimationFrame(animate);
      resizeRendererToDisplaySize();

      const elapsed = clock.getElapsedTime();
      sky.rotation.y = elapsed * 0.012 + pointer.x * 0.14;
      sky.rotation.x = Math.sin(elapsed * 0.08) * 0.02 + pointer.y * 0.08;

      renderer.render(scene, camera);
    }

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("pointermove", onPointerMove);
      backdropGeometry.dispose();
      backdropMaterial.dispose();
      chartGeometry.dispose();
      chartMaterial.dispose();
      figureGeometry.dispose();
      figureMaterial.dispose();
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 h-full w-full" />;
}

export default SkyScene;
