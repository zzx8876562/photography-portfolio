import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { Photo } from "../data/types";

interface FilmStrip3DProps {
  photos: Photo[];
  onPhotoClick: (idx: number) => void;
}

export default function FilmStrip3D({ photos, onPhotoClick }: FilmStrip3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [velocity, setVelocity] = useState(0);
  const [direction, setDirection] = useState(0);

  const x = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 80, damping: 25, mass: 0.8 });

  // Transform for the active card's 3D effect
  const rotateY = useTransform(springX, (val) => val * 0.08);
  const scale = useTransform(springX, (val) => 1 - Math.abs(val) * 0.0003);
  const opacity = useTransform(springX, (val) => 1 - Math.abs(val) * 0.0005);

  const cardWidth = 320;
  const gap = 40;
  const totalWidth = cardWidth + gap;

  const getCenterOffset = useCallback((index: number) => {
    if (!containerRef.current) return 0;
    const containerWidth = containerRef.current.offsetWidth;
    return containerWidth / 2 - (index * totalWidth + cardWidth / 2);
  }, [totalWidth, cardWidth]);

  const snapToIndex = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(photos.length - 1, index));
    setActiveIndex(clamped);
    x.set(getCenterOffset(clamped));
  }, [photos.length, getCenterOffset, x]);

  // Initial position
  useEffect(() => {
    snapToIndex(0);
  }, [snapToIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        snapToIndex(activeIndex - 1);
        setDirection(-1);
      }
      if (e.key === "ArrowRight") {
        snapToIndex(activeIndex + 1);
        setDirection(1);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, snapToIndex]);

  const handleDragStart = () => {
    setIsDragging(true);
    setVelocity(0);
  };

  const handleDrag = (_: any, info: any) => {
    const newVelocity = info.velocity.x;
    setVelocity(newVelocity);
    setDirection(newVelocity > 0 ? 1 : -1);
  };

  const handleDragEnd = (_: any, info: any) => {
    setIsDragging(false);
    const swipeThreshold = 50;
    const velocityThreshold = 500;

    let newIndex = activeIndex;

    if (Math.abs(info.offset.x) > swipeThreshold || Math.abs(info.velocity.x) > velocityThreshold) {
      if (info.offset.x > 0 || info.velocity.x > velocityThreshold) {
        newIndex = Math.max(0, activeIndex - 1);
      } else {
        newIndex = Math.min(photos.length - 1, activeIndex + 1);
      }
    }

    snapToIndex(newIndex);
  };

  // Auto-play hint animation
  const [showHint, setShowHint] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-[600px] md:h-[700px] overflow-hidden" ref={containerRef}>
      {/* Background ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[500px] h-[400px] rounded-full opacity-30"
          style={{ background: "radial-gradient(ellipse, rgba(232,220,196,0.06) 0%, transparent 70%)" }}
        />
      </div>

      {/* Film strip track */}
      <motion.div
        className="absolute top-1/2 flex items-center cursor-grab active:cursor-grabbing"
        style={{
          x: springX,
          y: "-50%",
          gap: `${gap}px`,
        }}
        drag="x"
        dragConstraints={{ left: -Infinity, right: Infinity }}
        dragElastic={0.05}
        onDragStart={handleDragStart}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
      >
        {photos.map((photo, i) => {
          const distance = i - activeIndex;
          const isActive = i === activeIndex;
          const isNear = Math.abs(distance) <= 2;

          return (
            <motion.div
              key={photo.id}
              className="relative shrink-0 cursor-pointer"
              style={{
                width: cardWidth,
                perspective: "1000px",
              }}
              onClick={() => {
                if (!isDragging) {
                  snapToIndex(i);
                  if (isActive) onPhotoClick(i);
                }
              }}
            >
              {/* 3D Card */}
              <motion.div
                className="relative"
                animate={{
                  rotateY: isActive ? 0 : distance * -15,
                  scale: isActive ? 1.15 : isNear ? 0.85 : 0.6,
                  z: isActive ? 100 : isNear ? 50 : 0,
                  opacity: isActive ? 1 : isNear ? 0.5 : 0.2,
                  filter: isActive ? "brightness(1)" : "brightness(0.4)",
                }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 25,
                  mass: 0.8,
                }}
                style={{
                  transformStyle: "preserve-3d",
                  transformOrigin: "center center",
                }}
              >
                {/* Film perforations - top */}
                <div className="absolute -top-4 left-0 right-0 flex justify-between px-2 z-10">
                  {Array.from({ length: 8 }).map((_, j) => (
                    <div key={j} className="w-3 h-2 bg-[#1a1a1a] rounded-sm" />
                  ))}
                </div>

                {/* Main image */}
                <div className="relative overflow-hidden rounded-sm bg-[#0a0a0a] border-2 border-[#1a1a1a]">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full aspect-[3/4] object-cover"
                    draggable={false}
                    loading="lazy"
                  />

                  {/* Active overlay */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                      />
                    )}
                  </AnimatePresence>

                  {/* Active info */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ delay: 0.1 }}
                        className="absolute bottom-0 left-0 right-0 p-4"
                      >
                        <h3 className="text-white text-sm font-light tracking-wide">{photo.title}</h3>
                        <p className="text-white/40 text-xs mt-1">{photo.location}</p>
                        <p className="text-[#E8DCC4]/60 text-[10px] mt-2 tracking-wider">点击放大查看</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Corner accents for active */}
                  {isActive && (
                    <>
                      <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-[#E8DCC4]/40" />
                      <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-[#E8DCC4]/40" />
                      <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-[#E8DCC4]/40" />
                      <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-[#E8DCC4]/40" />
                    </>
                  )}
                </div>

                {/* Film perforations - bottom */}
                <div className="absolute -bottom-4 left-0 right-0 flex justify-between px-2 z-10">
                  {Array.from({ length: 8 }).map((_, j) => (
                    <div key={j} className="w-3 h-2 bg-[#1a1a1a] rounded-sm" />
                  ))}
                </div>

                {/* Reflection */}
                {isActive && (
                  <div
                    className="absolute -bottom-[60%] left-0 right-0 h-[60%] opacity-10 pointer-events-none"
                    style={{
                      background: `linear-gradient(to bottom, rgba(255,255,255,0.1), transparent)`,
                      transform: "scaleY(-1)",
                      maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.3), transparent)",
                      WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.3), transparent)",
                    }}
                  >
                    <img src={photo.src} alt="" className="w-full h-full object-cover" />
                  </div>
                )}
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Velocity streak effect */}
      <AnimatePresence>
        {Math.abs(velocity) > 300 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: Math.min(Math.abs(velocity) / 2000, 0.3) }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none z-20"
            style={{
              background: `linear-gradient(${direction > 0 ? "90deg" : "270deg"}, transparent 0%, rgba(232,220,196,0.03) 30%, rgba(232,220,196,0.08) 50%, rgba(232,220,196,0.03) 70%, transparent 100%)`,
            }}
          />
        )}
      </AnimatePresence>

      {/* Center focus indicator */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[480px] border border-[#E8DCC4]/5 rounded-sm pointer-events-none z-10" />

      {/* Progress dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
        {photos.map((_, i) => (
          <button
            key={i}
            onClick={() => snapToIndex(i)}
            className={`transition-all duration-300 rounded-full ${
              i === activeIndex
                ? "w-6 h-1.5 bg-[#E8DCC4]"
                : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>

      {/* Drag hint */}
      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-24 left-1/2 -translate-x-1/2 z-20"
          >
            <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/5">
              <motion.div
                animate={{ x: [0, -8, 0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-white/30 text-lg"
              >
                ↔
              </motion.div>
              <span className="text-white/30 text-xs tracking-wide">拖拽或滑动浏览</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation arrows */}
      <button
        onClick={() => { snapToIndex(activeIndex - 1); setDirection(-1); }}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/30 hover:text-white/60 transition-all"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>
      <button
        onClick={() => { snapToIndex(activeIndex + 1); setDirection(1); }}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/30 hover:text-white/60 transition-all"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </div>
  );
}
