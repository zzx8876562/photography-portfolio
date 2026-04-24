import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Photo } from "../data/types";

interface LightboxProps {
  photos: Photo[];
  currentIdx: number;
  onClose: () => void;
  onNavigate: (idx: number) => void;
}

export default function Lightbox({ photos, currentIdx, onClose, onNavigate }: LightboxProps) {
  const photo = photos[currentIdx];
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key === "ArrowLeft") onNavigate((currentIdx - 1 + photos.length) % photos.length);
      if (e.key === "ArrowRight") onNavigate((currentIdx + 1) % photos.length);
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [currentIdx, photos.length, onClose, onNavigate]);

  if (!photo) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-6 py-4 bg-gradient-to-b from-black/60 to-transparent">
        <div>
          <h3 className="text-white text-sm font-light tracking-wide">{photo.title}</h3>
          {photo.location && (
            <p className="text-white/40 text-xs mt-1">{photo.location}</p>
          )}
        </div>
        <div className="flex items-center gap-4">
          <span className="text-white/40 text-xs">
            {currentIdx + 1} / {photos.length}
          </span>
          {/* Like */}
          <button
            className="text-white/40 hover:text-red-400 transition-colors"
            onClick={(e) => { e.stopPropagation(); }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </button>
          {/* Close */}
          <button
            className="text-white/60 hover:text-white transition-colors"
            onClick={onClose}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Prev */}
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all"
        onClick={(e) => { e.stopPropagation(); onNavigate((currentIdx - 1 + photos.length) % photos.length); }}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      {/* Next */}
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all"
        onClick={(e) => { e.stopPropagation(); onNavigate((currentIdx + 1) % photos.length); }}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>

      {/* Image */}
      <motion.div
        key={photo.id}
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative max-h-[85vh] max-w-[90vw]"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={photo.src}
          alt={photo.title}
          className={`max-h-[85vh] max-w-[90vw] object-contain cursor-zoom-in transition-transform duration-500 ${
            zoomed ? "scale-150 cursor-zoom-out" : ""
          }`}
          onClick={() => setZoomed(!zoomed)}
        />
      </motion.div>

      {/* Bottom bar */}
      {photo.description && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-6 py-6">
          <p className="text-white/60 text-sm text-center max-w-lg mx-auto">
            {photo.description}
          </p>
          {photo.settings && (
            <p className="text-white/30 text-xs text-center mt-2 font-mono">
              {photo.settings}
            </p>
          )}
        </div>
      )}
    </motion.div>
  );
}
