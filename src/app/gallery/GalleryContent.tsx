"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { GALLERY_IMAGES } from "@/lib/local-gallery";
import PageHero from "@/components/PageHero";

interface GalleryItem {
    src: string;
    alt: string;
}

export default function GalleryContent() {
    const images: GalleryItem[] = GALLERY_IMAGES.map(img => ({
        src: img.src,
        alt: img.alt
    }));

    const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

    const filtered = images;
    const lightboxUrl = lightbox ? lightbox.src : "";

    return (
        <main className="min-h-screen bg-white">
            <PageHero
                title="Gallery"
                subtitle="A visual showcase of the people, places, and partnerships that define Northwest Capital."
                page="gallery"
                image="/sliders/c-dustin-91AQt9p4Mo8.jpg"
                breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
            />

            <div className="container mx-auto px-6 lg:px-12 pt-20 pb-28 lg:pb-40">
                {/* Masonry grid */}
                {filtered.length > 0 ? (
                    <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
                        {filtered.map((img, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.04 }}
                                className="relative group cursor-zoom-in break-inside-avoid overflow-hidden rounded-sm"
                                onClick={() => setLightbox(img)}
                            >
                                <img
                                    src={img.src}
                                    alt={img.alt}
                                    loading="lazy"
                                    className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
                                />

                                {/* Hover overlay */}
                                <div className="absolute inset-0 bg-[#1B4332]/0 group-hover:bg-[#1B4332]/40 transition-colors duration-300 flex items-end">
                                    <div className="w-full p-5 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                        <p className="text-white text-sm leading-snug">{img.alt}</p>
                                    </div>
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-[#C9A227] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-sm">
                                        <ZoomIn size={22} className="text-[#1B4332]" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-28">
                        <div className="w-14 h-14 bg-[#C9A227]/8 flex items-center justify-center mx-auto mb-6 rounded-sm">
                            <ZoomIn size={24} className="text-[#C9A227]/40" />
                        </div>
                        <p className="text-[#1B4332]/40 text-xl font-heading font-semibold mb-3">No images to display</p>
                        <p className="text-[#1B4332]/30 text-base">Add images to /public/gallery</p>
                    </div>
                )}
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {lightbox && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[70] bg-[#081A10]/98 flex items-center justify-center p-6"
                        onClick={() => setLightbox(null)}
                    >
                        {/* Controls */}
                        <div className="absolute top-6 right-6 flex gap-3 z-10">
                            <button
                                onClick={() => setLightbox(null)}
                                className="w-12 h-12 bg-white/10 hover:bg-[#C9A227] flex items-center justify-center transition-colors rounded-sm"
                                aria-label="Close"
                            >
                                <X size={20} className="text-white" />
                            </button>
                        </div>

                        {/* Image */}
                        <motion.div
                            initial={{ scale: 0.92, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            className="max-w-6xl w-full"
                            onClick={e => e.stopPropagation()}
                        >
                            <img
                                src={lightboxUrl}
                                alt={lightbox.alt}
                                className="w-full max-h-[85vh] object-contain shadow-2xl rounded-sm"
                            />
                            <p className="text-white text-base text-center mt-5 font-medium">
                                {lightbox.alt}
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
}
