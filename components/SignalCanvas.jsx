"use client";

import { useEffect, useRef } from "react";

const palette = ["#e95f47", "#0d7c66", "#276caa", "#d79a21", "#20242b"];

export default function SignalCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const pointer = { x: 0, y: 0, active: false };
    let frameId = 0;
    let width = 0;
    let height = 0;
    let nodes = [];

    function resize() {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = Math.max(34, Math.min(86, Math.floor((width * height) / 18000)));
      nodes = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        radius: 2 + Math.random() * 2.8,
        color: palette[index % palette.length]
      }));
    }

    function drawLines(node, index) {
      for (let nextIndex = index + 1; nextIndex < nodes.length; nextIndex += 1) {
        const other = nodes[nextIndex];
        const distance = Math.hypot(node.x - other.x, node.y - other.y);

        if (distance < 150) {
          context.globalAlpha = (150 - distance) / 760;
          context.strokeStyle = "#111317";
          context.beginPath();
          context.moveTo(node.x, node.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }
    }

    function drawPointerPull(node) {
      if (!pointer.active) return;

      const distance = Math.hypot(node.x - pointer.x, node.y - pointer.y);

      if (distance < 220) {
        context.globalAlpha = (220 - distance) / 300;
        context.strokeStyle = node.color;
        context.beginPath();
        context.moveTo(node.x, node.y);
        context.lineTo(pointer.x, pointer.y);
        context.stroke();
      }
    }

    function tick() {
      context.clearRect(0, 0, width, height);
      context.lineWidth = 1;

      nodes.forEach((node, index) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < -20) node.x = width + 20;
        if (node.x > width + 20) node.x = -20;
        if (node.y < -20) node.y = height + 20;
        if (node.y > height + 20) node.y = -20;

        drawLines(node, index);
        drawPointerPull(node);

        context.globalAlpha = 0.72;
        context.fillStyle = node.color;
        context.beginPath();
        context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        context.fill();
      });

      context.globalAlpha = 1;
      frameId = requestAnimationFrame(tick);
    }

    function handlePointerMove(event) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    }

    function handlePointerLeave() {
      pointer.active = false;
    }

    resize();
    tick();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 h-full w-full opacity-[0.58]"
    />
  );
}
