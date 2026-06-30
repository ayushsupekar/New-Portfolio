"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const START_FRAME = 1;
const END_FRAME = 40;
const FRAME_COUNT = END_FRAME - START_FRAME + 1; // 40

const currentFrame = (index: number) =>
  `/sequence/ezgif-frame-${index.toString().padStart(3, "0")}.png?v=4`;

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  // Preload images
  useEffect(() => {
    const preloadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = START_FRAME; i <= END_FRAME; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      img.onload = () => {
        loadedCount++;
        // We can optionally track loading progress here
      };
      preloadedImages.push(img);
    }

    setImages(preloadedImages);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Section 1: 0% to 12% (shorter display)
  const opacity1 = useTransform(scrollYProgress, [0, 0.05, 0.12, 1], [1, 1, 0, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.12, 1], [0, -100, -100]);

  // Section 2: 15% to 35% (shorter display)
  const opacity2 = useTransform(scrollYProgress, [0, 0.15, 0.2, 0.30, 0.35, 1], [0, 0, 1, 1, 0, 0]);
  const y2 = useTransform(scrollYProgress, [0, 0.15, 0.35, 1], [100, 100, -100, -100]);

  // Section 3: 35% to 65%
  const opacity3 = useTransform(scrollYProgress, [0, 0.35, 0.40, 0.60, 0.65, 1], [0, 0, 1, 1, 0, 0]);
  const y3 = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [100, 100, -100, -100]);

  // Render function to draw the current image to canvas covering the screen
  const renderFrame = (index: number) => {
    if (!canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[index];
    if (!img || !img.complete) return; // Ensure image is fully loaded

    // Ensure canvas dimensions match its display size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    // Object-fit: cover logic
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;

    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      // Canvas is wider than image (relative)
      drawHeight = canvas.width / imgRatio;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      // Image is wider than canvas
      drawWidth = canvas.height * imgRatio;
      offsetX = (canvas.width - drawWidth) / 2;
    }

    // Clear canvas before drawing
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw with slight smoothing
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Initially draw the first frame when images are loaded
  useEffect(() => {
    if (images.length > 0) {
      renderFrame(0);
    }
  }, [images]);

  // Hook into scroll events to update canvas
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (images.length === 0) return;
    // Map scroll progress (0 to 1) to frame index (0 to 39)
    const frameIndex = Math.min(
      FRAME_COUNT - 1,
      Math.floor(latest * FRAME_COUNT)
    );
    // Use requestAnimationFrame for smoother rendering
    requestAnimationFrame(() => renderFrame(frameIndex));
  });

  // Handle resize events
  useEffect(() => {
    const handleResize = () => {
      // Re-render current frame on resize
      const latest = scrollYProgress.get();
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(latest * FRAME_COUNT)
      );
      renderFrame(frameIndex);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [images, scrollYProgress]);

  return (
    <div ref={containerRef} className="h-[500vh] bg-black relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
        />
        {/* Overlays */}
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-center items-center px-8 md:px-24">

          {/* Section 1 - Center */}
          <motion.div
            style={{ opacity: opacity1, y: y1 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white drop-shadow-2xl">
              Ayush Supekar. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 to-neutral-500">
                Computer Science Engineer.
              </span>
            </h1>
          </motion.div>

          {/* Section 2 - Left Aligned */}
          <motion.div
            style={{ opacity: opacity2, y: y2 }}
            className="absolute inset-0 flex flex-col items-start justify-center px-8 md:px-32 text-left"
          >
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-white max-w-2xl drop-shadow-xl">
              I build intelligent solutions.
            </h2>
            <p className="mt-6 text-xl text-neutral-400 max-w-lg drop-shadow-md">
              Specializing in AI-driven applications, system automation, and scalable software architecture.
            </p>
          </motion.div>

          {/* Section 3 - Right Aligned */}
          <motion.div
            style={{ opacity: opacity3, y: y3 }}
            className="absolute inset-0 flex flex-col items-end justify-center px-8 md:px-32 text-right"
          >
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-white max-w-2xl drop-shadow-xl">
              Bridging data <br /> and engineering.
            </h2>
            <p className="mt-6 text-xl text-neutral-400 max-w-lg drop-shadow-md">
              Where practical algorithms meet robust, user-centric system design.
            </p>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
