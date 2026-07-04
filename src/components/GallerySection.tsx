import React, { useState } from "react";
import { GalleryItem } from "../types";
import { ZoomIn, X, ChevronLeft, ChevronRight, Camera } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface GallerySectionProps {
  galleryList: GalleryItem[];
  isLoading: boolean;
}

export default function GallerySection({ galleryList, isLoading }: GallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIndex === null || galleryList.length === 0) return;
    setActiveIndex((activeIndex - 1 + galleryList.length) % galleryList.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIndex === null || galleryList.length === 0) return;
    setActiveIndex((activeIndex + 1) % galleryList.length);
  };

  return (
    <section id="gallery" className="py-24 bg-slate-900 relative overflow-hidden border-b border-slate-800">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute bottom-12 left-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-400 font-display font-semibold text-sm tracking-wider uppercase flex items-center justify-center gap-2">
            <Camera className="h-4 w-4" />
            ACTIVITY GALLERY
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2 mb-4">
            ภาพบรรยากาศและกิจกรรมสำคัญ
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full" />
          <p className="text-slate-400 text-sm sm:text-base mt-4 font-sans">
            ร่วมสัมผัสประสบการณ์การเรียนรู้ กิจกรรมเสริมหลักสูตร และความภาคภูมิใจในรั้วโรงเรียนศิลาวิทยา
          </p>
        </div>

        {/* Loading Spinner */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-24 space-y-4">
            <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-slate-400 text-sm font-sans">กำลังดึงรูปภาพกิจกรรมแบบ Real-time...</span>
          </div>
        ) : galleryList.length === 0 ? (
          <div className="text-center py-20 bg-slate-950/40 border border-slate-800 rounded-3xl">
            <p className="text-slate-400 text-lg">ยังไม่มีรูปภาพกิจกรรมในระบบ</p>
          </div>
        ) : (
          /* Masonry/Flexible Grid */
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {galleryList.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => setActiveIndex(index)}
                className="break-inside-avoid relative rounded-2xl overflow-hidden cursor-pointer group border border-slate-800 bg-slate-950 shadow-lg shadow-black/30"
              >
                {/* Image */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 block"
                  referrerPolicy="no-referrer"
                />

                {/* Cover Overlay on Hover */}
                <div className="absolute inset-0 bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 backdrop-blur-xs">
                  {/* Zoom Icon top right */}
                  <div className="absolute top-4 right-4 bg-amber-500 text-slate-950 p-2.5 rounded-xl shadow-lg transform -translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 delay-75">
                    <ZoomIn className="h-4 w-4" />
                  </div>

                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white font-display font-bold text-lg mb-1 leading-snug">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-slate-300 text-xs sm:text-sm font-sans line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Photo Lightbox Overlay */}
        <AnimatePresence>
          {activeIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveIndex(null)}
              className="fixed inset-0 bg-slate-950/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-4"
            >
              {/* Close Button top-right */}
              <button
                onClick={() => setActiveIndex(null)}
                className="absolute top-6 right-6 z-55 bg-slate-900/80 hover:bg-slate-800 text-white p-3 rounded-full border border-slate-700 transition-colors"
                aria-label="Close"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Navigation Left */}
              <button
                onClick={handlePrev}
                className="absolute left-4 sm:left-8 z-55 bg-slate-900/80 hover:bg-slate-800 text-white p-3 rounded-full border border-slate-700 transition-colors cursor-pointer"
                aria-label="Previous"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              {/* Center Active Image Container */}
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl max-h-[75vh] flex items-center justify-center"
              >
                <img
                  src={galleryList[activeIndex].imageUrl}
                  alt={galleryList[activeIndex].title}
                  className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl border border-slate-800"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Navigation Right */}
              <button
                onClick={handleNext}
                className="absolute right-4 sm:right-8 z-55 bg-slate-900/80 hover:bg-slate-800 text-white p-3 rounded-full border border-slate-700 transition-colors cursor-pointer"
                aria-label="Next"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              {/* Info Bottom Panel */}
              <div className="mt-6 text-center max-w-2xl px-4 z-55" onClick={(e) => e.stopPropagation()}>
                <h3 className="text-amber-400 font-display font-bold text-xl sm:text-2xl mb-2">
                  {galleryList[activeIndex].title}
                </h3>
                {galleryList[activeIndex].description && (
                  <p className="text-slate-300 text-sm sm:text-base font-sans">
                    {galleryList[activeIndex].description}
                  </p>
                )}
                <div className="mt-4 text-xs font-mono text-slate-500">
                  รูปภาพ {activeIndex + 1} จากทั้งหมด {galleryList.length} รูป
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
