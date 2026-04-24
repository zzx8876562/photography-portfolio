import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Photo } from "../data/types";
import { formatDate } from "../utils/helpers";

interface Lightbox3DProps {
  photos: Photo[];
  currentIdx: number;
  onClose: () => void;
  onNavigate: (idx: number) => void;
}

export default function Lightbox3D({ photos, currentIdx, onClose, onNavigate }: Lightbox3DProps) {
  const photo = photos[currentIdx];
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [showInfo, setShowInfo] = useState(true);
  const [showExif, setShowExif] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; delay: number; duration: number }>>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  // Generate sparkle particles on photo change
  useEffect(() => {
    const newParticles = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 4,
      delay: Math.random() * 0.5,
      duration: 1 + Math.random() * 2,
    }));
    setParticles(newParticles);
    setZoom(1);
    setRotation({ x: 0, y: 0 });
  }, [currentIdx]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNavigate((currentIdx - 1 + photos.length) % photos.length);
      if (e.key === "ArrowRight") onNavigate((currentIdx + 1) % photos.length);
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(z + 0.3, 4));
      if (e.key === "-") setZoom((z) => Math.max(z - 0.3, 0.5));
      if (e.key === "i") setShowInfo((s) => !s);
      if (e.key === "e") setShowExif((s) => !s);
      if (e.key === "r") setRotation({ x: 0, y: 0 });
      if (e.key === "f") toggleFullscreen();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [currentIdx, photos.length, onClose, onNavigate]);

  // Mouse tilt effect
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isDragging) {
      const deltaX = e.clientX - dragStart.x;
      const deltaY = e.clientY - dragStart.y;
      setRotation((prev) => ({
        x: prev.x + deltaY * 0.3,
        y: prev.y + deltaX * 0.3,
      }));
      setDragStart({ x: e.clientX, y: e.clientY });
      return;
    }
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * 8, y: x * -8 });
  }, [isDragging, dragStart]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 0) {
      setIsDragging(true);
      setDragStart({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseUp = () => setIsDragging(false);

  // Wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoom((z) => {
      const newZoom = z + (e.deltaY > 0 ? -0.15 : 0.15);
      return Math.max(0.5, Math.min(4, newZoom));
    });
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  if (!photo) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm"
      onClick={onClose}
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Ambient light glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(232,220,196,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Top bar */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 py-4"
      >
        <div className="flex items-center gap-4">
          <span className="text-white/30 text-xs font-mono">
            {currentIdx + 1} / {photos.length}
          </span>
          <span className="text-white/20 text-xs">|</span>
          <span className="text-white/50 text-sm font-light tracking-wide">{photo.title}</span>
        </div>
        <div className="flex items-center gap-3">
          {/* Zoom controls */}
          <button
            onClick={(e) => { e.stopPropagation(); setZoom((z) => Math.min(z + 0.3, 4)); }}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/40 hover:text-white/70 transition-all text-lg"
            title="放大 (+)"
          >
            +
          </button>
          <span className="text-white/20 text-xs font-mono w-10 text-center">{Math.round(zoom * 100)}%</span>
          <button
            onClick={(e) => { e.stopPropagation(); setZoom((z) => Math.max(z - 0.3, 0.5)); }}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/40 hover:text-white/70 transition-all text-lg"
            title="缩小 (-)"
          >
            −
          </button>
          <div className="w-[1px] h-4 bg-white/10 mx-1" />
          {/* Info toggle */}
          <button
            onClick={(e) => { e.stopPropagation(); setShowInfo(!showInfo); }}
            className={`w-8 h-8 flex items-center justify-center rounded-full transition-all text-xs ${
              showInfo ? "bg-[#E8DCC4]/10 text-[#E8DCC4]" : "bg-white/5 text-white/40 hover:text-white/70"
            }`}
            title="信息 (I)"
          >
            i
          </button>
          {/* EXIF toggle */}
          <button
            onClick={(e) => { e.stopPropagation(); setShowExif(!showExif); }}
            className={`w-8 h-8 flex items-center justify-center rounded-full transition-all text-xs ${
              showExif ? "bg-[#E8DCC4]/10 text-[#E8DCC4]" : "bg-white/5 text-white/40 hover:text-white/70"
            }`}
            title="EXIF (E)"
          >
            ƒ
          </button>
          {/* Fullscreen */}
          <button
            onClick={(e) => { e.stopPropagation(); toggleFullscreen(); }}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/40 hover:text-white/70 transition-all"
            title="全屏 (F)"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
            </svg>
          </button>
          {/* Close */}
          <button
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-all"
            title="关闭 (Esc)"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </motion.div>

      {/* Navigation arrows */}
      <button
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/30 hover:text-white/70 transition-all group"
        onClick={(e) => { e.stopPropagation(); onNavigate((currentIdx - 1 + photos.length) % photos.length); }}
      >
        <svg className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>
      <button
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/30 hover:text-white/70 transition-all group"
        onClick={(e) => { e.stopPropagation(); onNavigate((currentIdx + 1) % photos.length); }}
      >
        <svg className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>

      {/* Main 3D Image Container */}
      <div
        className="absolute inset-0 flex items-center justify-center z-10"
        style={{ perspective: "1200px" }}
        onWheel={handleWheel}
      >
        <motion.div
          key={photo.id}
          initial={{ opacity: 0, scale: 0.6, rotateY: -30, rotateX: 10 }}
          animate={{
            opacity: 1,
            scale: zoom,
            rotateY: rotation.y + tilt.y,
            rotateX: rotation.x + tilt.x,
          }}
          exit={{ opacity: 0, scale: 0.6, rotateY: 30, rotateX: -10 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 25,
          }}
          className="relative cursor-grab active:cursor-grabbing"
          style={{
            transformStyle: "preserve-3d",
            willChange: "transform",
          }}
          onMouseDown={handleMouseDown}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Shadow/reflection layer */}
          <div
            className="absolute inset-0 rounded-lg opacity-20 blur-xl"
            style={{
              background: "linear-gradient(180deg, rgba(232,220,196,0.1) 0%, transparent 100%)",
              transform: "translateZ(-30px) scale(0.95)",
            }}
          />

          {/* Main image */}
          <img
            ref={imgRef}
            src={photo.src}
            alt={photo.title}
            className="max-h-[80vh] max-w-[85vw] object-contain rounded-lg shadow-2xl"
            style={{
              boxShadow: "0 25px 80px rgba(0,0,0,0.6), 0 0 60px rgba(232,220,196,0.03)",
            }}
            draggable={false}
          />

          {/* 3D frame border */}
          <div
            className="absolute inset-0 rounded-lg border border-[#E8DCC4]/10 pointer-events-none"
            style={{ transform: "translateZ(2px)" }}
          />

          {/* Corner accents */}
          <div className="absolute -top-2 -left-2 w-4 h-4 border-t border-l border-[#E8DCC4]/30 pointer-events-none" style={{ transform: "translateZ(4px)" }} />
          <div className="absolute -top-2 -right-2 w-4 h-4 border-t border-r border-[#E8DCC4]/30 pointer-events-none" style={{ transform: "translateZ(4px)" }} />
          <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b border-l border-[#E8DCC4]/30 pointer-events-none" style={{ transform: "translateZ(4px)" }} />
          <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b border-r border-[#E8DCC4]/30 pointer-events-none" style={{ transform: "translateZ(4px)" }} />

          {/* Sparkle particles */}
          <AnimatePresence>
            {particles.map((p) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
                transition={{ duration: p.duration, delay: p.delay, ease: "easeOut" }}
                className="absolute pointer-events-none"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: p.size,
                  height: p.size,
                  transform: "translateZ(10px)",
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                  <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="rgba(232,220,196,0.6)" />
                </svg>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Info panel (left) */}
      <AnimatePresence>
        {showInfo && (
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute left-6 bottom-6 z-20 max-w-xs"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 rounded-xl bg-black/60 backdrop-blur-xl border border-white/5">
              <h3 className="text-white text-lg font-light tracking-wide mb-1">{photo.title}</h3>
              {photo.description && (
                <p className="text-white/40 text-sm leading-relaxed mb-3">{photo.description}</p>
              )}
              <div className="space-y-1.5 text-xs">
                {photo.location && (
                  <div className="flex items-center gap-2 text-white/30">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    {photo.location}
                  </div>
                )}
                {photo.date && (
                  <div className="flex items-center gap-2 text-white/30">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                    </svg>
                    {formatDate(photo.date)}
                  </div>
                )}
                {photo.likes !== undefined && (
                  <div className="flex items-center gap-2 text-white/30">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                    {photo.likes} 喜欢
                  </div>
                )}
              </div>
              {/* Tags */}
              {photo.tags && photo.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {photo.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 text-[10px] text-white/30 border border-white/5 rounded-full">{tag}</span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EXIF panel (right) */}
      <AnimatePresence>
        {showExif && (
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 50, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute right-6 bottom-6 z-20 max-w-xs"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 rounded-xl bg-black/60 backdrop-blur-xl border border-white/5">
              <h4 className="text-[#E8DCC4] text-xs tracking-[0.2em] uppercase mb-3">拍摄参数</h4>
              <div className="space-y-2 text-xs">
                {photo.camera && (
                  <div className="flex justify-between">
                    <span className="text-white/20">相机</span>
                    <span className="text-white/50">{photo.camera}</span>
                  </div>
                )}
                {photo.lens && (
                  <div className="flex justify-between">
                    <span className="text-white/20">镜头</span>
                    <span className="text-white/50">{photo.lens}</span>
                  </div>
                )}
                {photo.settings && (
                  <div className="flex justify-between">
                    <span className="text-white/20">参数</span>
                    <span className="text-white/50 font-mono">{photo.settings}</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom thumbnails strip */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="absolute bottom-0 left-0 right-0 z-20 px-6 py-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {photos.map((p, i) => (
            <button
              key={p.id}
              onClick={() => onNavigate(i)}
              className={`relative shrink-0 w-12 h-12 rounded-lg overflow-hidden transition-all duration-300 ${
                i === currentIdx
                  ? "ring-2 ring-[#E8DCC4] ring-offset-2 ring-offset-black/80 scale-110"
                  : "opacity-40 hover:opacity-70"
              }`}
            >
              <img src={p.src} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      </motion.div>

      {/* Keyboard shortcuts hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex items-center gap-3 text-white/10 text-[10px] tracking-wide">
          <span>← → 切换</span>
          <span>·</span>
          <span>+ − 缩放</span>
          <span>·</span>
          <span>拖拽旋转</span>
          <span>·</span>
          <span>I 信息</span>
          <span>·</span>
          <span>E 参数</span>
          <span>·</span>
          <span>Esc 关闭</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
