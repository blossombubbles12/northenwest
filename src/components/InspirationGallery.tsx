"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ArrowLeft, ArrowRight } from "lucide-react";
import { useState, useCallback } from "react";
import { GALLERY_IMAGES } from "@/lib/local-gallery";

interface GalleryImage {
  src: string;
  alt: string;
}

export default function InspirationGallery() {
  const images: GalleryImage[] = GALLERY_IMAGES.map(img => ({
    src: img.src,
    alt: img.alt,
  }));

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openLightbox = useCallback((index: number) => {
    setSelectedIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const goToPrev = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (selectedIndex === null) return;
      setSelectedIndex(
        selectedIndex === 0 ? images.length - 1 : selectedIndex - 1
      );
    },
    [selectedIndex, images.length]
  );

  const goToNext = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (selectedIndex === null) return;
      setSelectedIndex(
        selectedIndex === images.length - 1 ? 0 : selectedIndex + 1
      );
    },
    [selectedIndex, images.length]
  );

  const selected = selectedIndex !== null ? images[selectedIndex] : null;

  return (
    <section className="py-20 sm:py-28 lg:py-36 bg-gradient-to-b from-[#F8F5F0] to-[#F8F5F0]/80">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-4 mb-5">
              <div className="w-10 h-[2px] bg-[#C9A227]" />
              <span className="text-[#C9A227] text-xs font-bold tracking-[0.3em] uppercase">
                Brand Gallery
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-[#1B4332] leading-tight">
              Our Work in Focus
            </h2>
          </div>
          <p className="text-[#1B4332]/50 text-sm leading-relaxed max-w-sm md:text-right">
            A visual showcase of the people, places, and partnerships that define Northwest Capital.
          </p>
        </div>

        {/* Masonry grid */}
        {images.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {images.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="relative group cursor-zoom-in break-inside-avoid overflow-hidden"
                onClick={() => openLightbox(i)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-auto transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#1B4332]/0 group-hover:bg-[#1B4332]/25 transition-colors duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="w-12 h-12 bg-[#C9A227] flex items-center justify-center shadow-lg">
                    <ZoomIn className="text-[#1B4332]" size={20} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-[#1B4332]/40 font-heading text-lg">
              No images available
            </p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] bg-black/95 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              className="absolute top-6 right-6 w-11 h-11 bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-[#1B4332] transition-all duration-300 z-10"
              aria-label="Close"
              onClick={closeLightbox}
            >
              <X size={22} />
            </button>

            {/* Previous arrow */}
            <button
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#C9A227]/20 hover:bg-[#C9A227] flex items-center justify-center text-white hover:text-[#1B4332] transition-all duration-300 z-10"
              aria-label="Previous image"
              onClick={goToPrev}
            >
              <ArrowLeft size={22} />
            </button>

            {/* Next arrow */}
            <button
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#C9A227]/20 hover:bg-[#C9A227] flex items-center justify-center text-white hover:text-[#1B4332] transition-all duration-300 z-10"
              aria-label="Next image"
              onClick={goToNext}
            >
              <ArrowRight size={22} />
            </button>

            {/* Image */}
            <motion.div
              key={selected.src}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={selected.src}
                alt={selected.alt}
                className="max-w-full max-h-[85vh] object-contain shadow-2xl select-none"
              />
              {/* Caption */}
              <p className="text-center text-white text-sm mt-4 font-medium tracking-wide">
                {selected.alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
