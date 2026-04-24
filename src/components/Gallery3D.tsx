import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Photo } from "../data/types";

interface Gallery3DProps {
  photos: Photo[];
  onPhotoClick: (idx: number) => void;
}

export default function Gallery3D({ photos, onPhotoClick }: Gallery3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);

  const angleStep = 360 / Math.min(photos.length, 12);
  const displayPhotos = photos.slice(0, 12);
  const radius = 450;

  useEffect(() => {
    if (!autoRotate || isDragging) return;
    const interval = setInterval(() => {
      setRotation((prev) => prev + 0.15);
    }, 16);
    return () => clearInterval(interval);
  }, [autoRotate, isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
    setAutoRotate(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const delta = e.clientX - startX;
    setRotation((prev) => prev + delta * 0.3);
    setStartX(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setTimeout(() => setAutoRotate(true), 3000);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    setAutoRotate(false);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const delta = e.touches[0].clientX - startX;
    setRotation((prev) => prev + delta * 0.3);
    setStartX(e.touches[0].clientX);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[500px] md:h-[600px] cursor-grab active:cursor-grabbing"
      style={{ perspective: "1200px" }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseUp}
    >
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateY(${rotation}deg)`,
          transition: isDragging ? "none" : "transform 0.1s linear",
        }}
      >
        {displayPhotos.map((photo, i) => {
          const angle = i * angleStep;
          const rad = (angle * Math.PI) / 180;
          const x = Math.sin(rad) * radius;
          const z = Math.cos(rad) * radius;

          return (
            <div
              key={photo.id}
              className="absolute w-[200px] md:w-[280px] h-[280px] md:h-[380px] rounded-xl overflow-hidden cursor-pointer group"
              style={{
                transform: `translateX(${x}px) translateZ(${z}px) rotateY(${-angle}deg)`,
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
              }}
              onClick={(e) => {
                e.stopPropagation();
                onPhotoClick(i);
              }}
            >
              <img
                src={photo.src}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  <p className="text-white text-sm font-light">{photo.title}</p>
                  <p className="text-white/40 text-xs">{photo.location}</p>
                </div>
              </div>
              {/* 3D shine effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, rgba(232,220,196,0.1) 0%, transparent 50%)",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100px] h-[100px] rounded-full bg-[#E8DCC4]/5 blur-[60px] pointer-events-none" />

      {/* Controls */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4">
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className={`px-4 py-1.5 rounded-full text-xs tracking-wide transition-all ${
            autoRotate
              ? "bg-[#E8DCC4]/10 text-[#E8DCC4] border border-[#E8DCC4]/20"
              : "bg-white/5 text-white/30 border border-white/5"
          }`}
        >
          {autoRotate ? "⏸ 暂停旋转" : "▶ 自动旋转"}
        </button>
        <span className="text-white/20 text-xs">拖拽或触摸旋转</span>
      </div>
    </div>
  );
}
