"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, Maximize, Minimize } from "lucide-react";

type Props = {
  images: string[];
  startIndex?: number;
  open: boolean;
  onClose: () => void;
};

export default function FullscreenGallery({ images, startIndex = 0, open, onClose }: Props) {
  const [index, setIndex] = useState(startIndex);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) setIndex(startIndex);
  }, [open, startIndex]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!open) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => Math.min(images.length - 1, i + 1));
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length, onClose]);

  useEffect(() => {
    function onFullChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", onFullChange);
    return () => document.removeEventListener("fullscreenchange", onFullChange);
  }, []);

  if (!open) return null;

  function prev() {
    setIndex((i) => Math.max(0, i - 1));
  }

  function next() {
    setIndex((i) => Math.min(images.length - 1, i + 1));
  }

  async function toggleFullscreen() {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) await el.requestFullscreen();
      else await document.exitFullscreen();
    } catch (e) {
      // ignore fullscreen errors
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex flex-col" ref={containerRef}>
      <div className="flex items-center justify-between p-3 text-sm text-white">
        <div className="flex items-center gap-3">
          <button onClick={prev} aria-label="Previous" className="px-2 py-1 rounded hover:bg-white/10">
            <ChevronLeft />
          </button>
          <button onClick={next} aria-label="Next" className="px-2 py-1 rounded hover:bg-white/10">
            <ChevronRight />
          </button>
          <div className="ml-2">
            {index + 1} / {images.length}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={toggleFullscreen} aria-label="Toggle fullscreen" className="px-2 py-1 rounded hover:bg-white/10">
            {isFullscreen ? <Minimize /> : <Maximize />}
          </button>
          <button onClick={onClose} aria-label="Close" className="px-2 py-1 rounded hover:bg-white/10">
            <X />
          </button>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white">
          <ChevronLeft size={36} />
        </button>

        <div className="max-w-full max-h-full flex items-center justify-center">
          <img
            src={images[index]}
            alt={`gallery-${index}`}
            className="max-w-full max-h-[85vh] object-contain rounded"
          />
        </div>

        <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white">
          <ChevronRight size={36} />
        </button>
      </div>

      <div className="p-3 overflow-x-auto whitespace-nowrap bg-black/60">
        <div className="flex gap-2">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`rounded overflow-hidden border ${i === index ? "ring-2 ring-white" : "opacity-70"}`}
            >
              <img src={src} alt={`thumb-${i}`} className="h-16 w-auto block" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
