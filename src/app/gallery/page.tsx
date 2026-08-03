"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { ImageIcon, Play, ChevronLeft, ChevronRight, Grid } from "lucide-react";
import FullscreenGallery from "@/components/FullscreenGallery";

export default function GalleryPage() {
  const images = Array.from({ length: 12 }).map((_, i) => `https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=1200&q=${40 + i}`);
  const [open, setOpen] = useState(false);
  const [startIndex, setStartIndex] = useState(0);
  const [thumbPage, setThumbPage] = useState(0);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <h1 className="text-2xl font-bold mb-6">ফটো ও ভিডিও গ্যালারি</h1>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => setThumbPage((p) => Math.max(0, p - 1))} className="p-2 rounded hover:bg-muted">
            <ChevronLeft />
          </button>
          <button onClick={() => setThumbPage((p) => p + 1)} className="p-2 rounded hover:bg-muted">
            <ChevronRight />
          </button>
          <div className="px-2 text-sm text-muted-foreground">নেভিগেশন</div>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => { setStartIndex(0); setOpen(true); }} className="px-3 py-1 rounded bg-primary text-white flex items-center gap-2">
            <Grid />
            ছবি স্লাইড শো
          </button>
        </div>
      </div>

      <Tabs defaultValue="photo">
        <TabsList className="mb-6">
          <TabsTrigger value="photo">ফটো</TabsTrigger>
          <TabsTrigger value="video">ভিডিও</TabsTrigger>
        </TabsList>

        <TabsContent value="photo">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {images.map((src, i) => (
              <div
                key={i}
                onClick={() => { setStartIndex(i); setOpen(true); }}
                className="aspect-square rounded-lg bg-muted relative overflow-hidden group cursor-pointer"
              >
                <img src={src} alt={`thumb-${i}`} className="object-cover w-full h-full" />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors flex items-center justify-center">
                  <ImageIcon className="size-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="video">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="aspect-video rounded-lg bg-muted relative overflow-hidden group cursor-pointer"
              >
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors flex items-center justify-center">
                  <div className="size-10 rounded-full bg-background/90 flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="size-4 text-primary ml-0.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <FullscreenGallery images={images} startIndex={startIndex} open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
