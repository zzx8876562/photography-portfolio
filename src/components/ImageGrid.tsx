import { motion } from "framer-motion";
import { Photo } from "../data/types";
import { getThumbnailUrl } from "../utils/helpers";

interface ImageGridProps {
  photos: Photo[];
  onPhotoClick: (idx: number) => void;
  columns?: number;
  showInfo?: boolean;
}

export default function ImageGrid({ photos, onPhotoClick, columns = 3, showInfo = true }: ImageGridProps) {
  return (
    <div className={`grid gap-4`} style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {photos.map((photo, i) => (
        <motion.div
          key={photo.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.3) }}
          className="group relative overflow-hidden rounded-lg cursor-pointer bg-[#141414]"
          style={{ aspectRatio: photo.aspectRatio || 1 }}
          onClick={() => onPhotoClick(i)}
        >
          {/* Thumbnail for fast loading */}
          <img
            src={getThumbnailUrl(photo.src, 400)}
            alt={photo.title}
            className="absolute inset-0 w-full h-full object-cover blur-sm scale-110"
            loading="lazy"
          />
          {/* Full image */}
          <img
            src={photo.src}
            alt={photo.title}
            className="relative w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Info */}
          {showInfo && (
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="text-white text-sm font-light tracking-wide">{photo.title}</h3>
              <div className="flex items-center justify-between mt-1">
                {photo.location && (
                  <p className="text-white/50 text-xs">{photo.location}</p>
                )}
                {photo.likes !== undefined && (
                  <span className="text-white/40 text-xs flex items-center gap-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                    {photo.likes}
                  </span>
                )}
              </div>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
