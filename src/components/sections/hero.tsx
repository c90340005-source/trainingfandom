"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";

const TOTAL_FRAMES = 120;

function getFrameSrc(index: number) {
  const num = String(Math.min(Math.max(index, 1), TOTAL_FRAMES)).padStart(
    4,
    "0"
  );
  return `/frames/frame_${num}.webp`;
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number>(0);
  const [ready, setReady] = useState(false);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img) return;

    // Cover the canvas like object-fit: cover
    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    const sx = (cw - sw) / 2;
    const sy = (ch - sh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, sx, sy, sw, sh);
  }, []);

  // Set canvas size
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(currentFrameRef.current);
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [drawFrame, ready]);

  // Preload frames progressively
  useEffect(() => {
    let cancelled = false;

    const loadImage = (i: number): Promise<void> =>
      new Promise((resolve) => {
        const img = new Image();
        img.src = getFrameSrc(i + 1);
        img.onload = () => {
          if (!cancelled) {
            imagesRef.current[i] = img;
            if (i === 0) {
              setReady(true);
              drawFrame(0);
            }
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    // Load first frame immediately, then rest in parallel batches
    loadImage(0).then(() => {
      if (cancelled) return;
      // Load remaining frames in batches of 10
      const loadBatch = async (start: number) => {
        const promises: Promise<void>[] = [];
        for (let i = start; i < Math.min(start + 10, TOTAL_FRAMES); i++) {
          if (!imagesRef.current[i]) {
            promises.push(loadImage(i));
          }
        }
        await Promise.all(promises);
        if (!cancelled && start + 10 < TOTAL_FRAMES) {
          loadBatch(start + 10);
        }
      };
      loadBatch(1);
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll-driven animation
  useEffect(() => {
    if (!ready) return;

    const handleScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      rafRef.current = requestAnimationFrame(() => {
        const container = containerRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();
        const scrollableHeight = container.offsetHeight - window.innerHeight;
        const scrolled = -rect.top;
        const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));
        let frameIndex = Math.min(
          Math.floor(progress * (TOTAL_FRAMES - 1)),
          TOTAL_FRAMES - 1
        );

        // Find nearest loaded frame
        if (!imagesRef.current[frameIndex]) {
          for (let d = 1; d < TOTAL_FRAMES; d++) {
            if (imagesRef.current[frameIndex - d]) {
              frameIndex = frameIndex - d;
              break;
            }
            if (imagesRef.current[frameIndex + d]) {
              frameIndex = frameIndex + d;
              break;
            }
          }
        }

        if (frameIndex !== currentFrameRef.current) {
          currentFrameRef.current = frameIndex;
          drawFrame(frameIndex);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [ready, drawFrame]);

  return (
    <section
      ref={containerRef}
      className="relative bg-zinc-950"
      style={{ height: "500vh" }}
    >
      {/* Sticky canvas container */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Video frame canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/50 z-10" />

        {/* Text overlay */}
        <div className="relative z-20 max-w-5xl mx-auto px-6 text-center text-white">
          <p className="text-red-400 font-bold text-base tracking-widest uppercase mb-6">
            CrossFit Fandom
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1] mb-8">
            운동, 왜 항상
            <br />
            <span className="text-red-500">시작만 하고 끝날까요?</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-200 mb-10 max-w-2xl mx-auto leading-relaxed">
            의지가 아니라,{" "}
            <strong className="text-white">환경의 문제</strong>입니다.
            <br />
            당신이 포기한 게 아닙니다. 구조가 없었을 뿐입니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white text-lg px-12 py-7 rounded-full font-bold shadow-lg shadow-red-600/30 transition-all hover:scale-105"
              asChild
            >
              <a href="#cta">무료 체험 신청하기</a>
            </Button>
            <Button
              size="lg"
              className="bg-transparent border-2 border-white text-white hover:bg-white/10 text-lg px-12 py-7 rounded-full font-medium"
              asChild
            >
              <a href="#solution">어떤 시스템인지 보기</a>
            </Button>
          </div>

          {/* Social proof */}
          <div className="mt-16 flex items-center justify-center gap-10 text-zinc-300 text-base">
            <div className="text-center">
              <span className="block text-3xl font-black text-white mb-1">
                12년
              </span>
              운영 경력
            </div>
            <div className="w-px h-12 bg-zinc-600" />
            <div className="text-center">
              <span className="block text-3xl font-black text-white mb-1">
                1,200+
              </span>
              누적 회원
            </div>
            <div className="w-px h-12 bg-zinc-600" />
            <div className="text-center">
              <span className="block text-3xl font-black text-white mb-1">
                83%
              </span>
              재등록률
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <div className="w-6 h-10 border-2 border-zinc-400 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-zinc-300 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
