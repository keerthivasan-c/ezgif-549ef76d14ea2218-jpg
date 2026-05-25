"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const TOTAL_FRAMES = 200;

export default function Scrollytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      // Format number to 3 digits (e.g. 001, 012, 120)
      const frameNum = i.toString().padStart(3, "0");
      img.src = `/sequence/ezgif-frame-${frameNum}.jpg`;
      
      img.onload = () => {
        loadedCount++;
        setImagesLoaded(loadedCount);
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // Update canvas on scroll
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (images.length === 0 || !canvasRef.current) return;

    // Calculate current frame (0 to 199)
    const frameIndex = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.floor(latest * TOTAL_FRAMES))
    );

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[frameIndex];
    if (!img.complete) return;

    // Draw image maintaining aspect ratio and covering the canvas (like object-fit: cover)
    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.width;
    const ih = img.height;

    const scale = Math.max(cw / iw, ch / ih);
    const w = iw * scale;
    const h = ih * scale;
    const x = cw / 2 - w / 2;
    const y = ch / 2 - h / 2;

    // Fill with background color to blend seamlessly with the image edges
    ctx.fillStyle = "#09030A";
    ctx.fillRect(0, 0, cw, ch);
    
    // Use globalAlpha to slightly fade the image in at the very start if needed, but here we just draw it
    ctx.drawImage(img, x, y, w, h);
  });

  // Handle canvas resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      // Use device pixel ratio for sharper image on retina displays
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      
      // Force a redraw
      const evt = new Event('resize-complete');
      window.dispatchEvent(evt);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  // Storytelling Opacity Transforms
  // Section 1: Hero (0-15%)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  // Section 2: Packaging (15-40%)
  const packOpacity = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.4], [0, 1, 1, 0]);
  const packY = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.4], [50, 0, 0, -50]);

  // Section 3: Lychee Burst (40-65%)
  const lycheeOpacity = useTransform(scrollYProgress, [0.4, 0.45, 0.6, 0.65], [0, 1, 1, 0]);
  const lycheeY = useTransform(scrollYProgress, [0.4, 0.45, 0.6, 0.65], [50, 0, 0, -50]);

  // Section 4: Caffeine Core (65-85%)
  const coreOpacity = useTransform(scrollYProgress, [0.65, 0.7, 0.8, 0.85], [0, 1, 1, 0]);
  const coreY = useTransform(scrollYProgress, [0.65, 0.7, 0.8, 0.85], [50, 0, 0, -50]);

  // Section 5: Reassembly (85-100%)
  const endOpacity = useTransform(scrollYProgress, [0.85, 0.9, 1], [0, 1, 1]);
  const endY = useTransform(scrollYProgress, [0.85, 0.9, 1], [50, 0, 0]);

  return (
    <div ref={containerRef} className="relative h-[600vh] w-full bg-brand-bg">
      {/* Loading Overlay */}
      {imagesLoaded < TOTAL_FRAMES && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-bg text-white">
          <div className="flex flex-col items-center">
            <div className="text-2xl font-light mb-4">Loading Experience</div>
            <div className="w-64 h-1 bg-white/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-brand-primary transition-all duration-300"
                style={{ width: `${(imagesLoaded / TOTAL_FRAMES) * 100}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Sticky Canvas & Content */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover z-0"
          style={{ 
            width: "100%", 
            height: "100%",
            // Add a subtle gradient overlay to ensure text readability and blend edges perfectly
            maskImage: "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, black 15%, black 85%, rgba(0,0,0,0.6) 100%)"
          }}
        />

        {/* Content Overlays */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          
          {/* Section 1: Hero */}
          <motion.div 
            style={{ opacity: heroOpacity, y: heroY }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-[#FFB3DA] mb-6 drop-shadow-[0_0_15px_rgba(255,179,218,0.3)]">
              mollie Pink Punisher
            </h1>
            <p className="text-2xl md:text-3xl text-white/90 font-medium mb-4">
              Energy, evolved.
            </p>
            <p className="text-lg md:text-xl text-brand-secondary max-w-xl mx-auto font-light leading-relaxed ">
              Premium prebiotic + caffeine energy drink, re‑engineered for peak performance.
            </p>
          </motion.div>

          {/* Section 2: Packaging */}
          <motion.div 
            style={{ opacity: packOpacity, y: packY }}
            className="absolute inset-0 flex flex-col items-start justify-center px-8 md:px-24"
          >
            <div className="max-w-lg">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-brand-primary mb-6 text-glow-strong">
                Precision-engineered formulation.
              </h2>
              <p className="text-lg md:text-xl text-brand-secondary font-light leading-relaxed">
                Advanced prebiotic fibers meet clean natural caffeine. Every layer of mollie is crafted to optimize your mind, mood, and gut microbiome simultaneously.
              </p>
            </div>
          </motion.div>

          {/* Section 3: Lychee Burst */}
          <motion.div 
            style={{ opacity: lycheeOpacity, y: lycheeY }}
            className="absolute inset-0 flex flex-col items-end justify-center px-8 md:px-24 text-right"
          >
            <div className="max-w-lg">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-brand-primary mb-6 text-glow-strong">
                Uncompromising flavor.<br/>Zero compromise.
              </h2>
              <ul className="space-y-4 text-lg md:text-xl text-brand-secondary font-light">
                <li>Authentic, clear, milky-white lychee juice extract.</li>
                <li>High-contrast taste profile—sweet, crisp, and refreshing.</li>
                <li>No artificial crash, no artificial noise. Just pure, clean focus.</li>
              </ul>
            </div>
          </motion.div>

          {/* Section 4: Caffeine Core */}
          <motion.div 
            style={{ opacity: coreOpacity, y: coreY }}
            className="absolute inset-0 flex flex-col items-start justify-center px-8 md:px-24"
          >
            <div className="max-w-lg">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-brand-primary mb-6 text-glow-strong">
                Clean energy.<br/>Sustained focus.
              </h2>
              <p className="text-lg md:text-xl text-brand-secondary font-light leading-relaxed">
                A highly-optimized caffeine blend that works in synergy with your body. No jitters. No artificial sweeteners. Just an elite, lifelike flavor experience that keeps you moving.
              </p>
            </div>
          </motion.div>

          {/* Section 5: Reassembly */}
          <motion.div 
            style={{ opacity: endOpacity, y: endY }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-auto"
          >
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight  mb-4 text-glow-strong  final-page">
              Taste the energy.<br/>Feel the focus.
            </h2>
            <p className="text-xl md:text-2xl  font-medium mb-8 final-page">
              mollie Pink Punisher. Designed for gut health, crafted for performance.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <button className="px-8 py-4 text-lg font-semibold text-white bg-brand-primary rounded-full hover:bg-brand-primary/90 transition-all duration-300 shadow-[0_0_30px_rgba(230,28,93,0.3)] hover:shadow-[0_0_50px_rgba(230,28,93,0.5)] transform hover:scale-105">
                Experience Pink Punisher
              </button>
              <a href="#" className="text-white/60 hover:text-white transition-colors underline underline-offset-4 decoration-white/30 hover:decoration-white">
                View Nutritional Facts
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
