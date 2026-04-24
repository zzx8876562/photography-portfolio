import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Gallery } from "../data/types";

interface GalleryCardProps {
  gallery: Gallery;
  index: number;
}

export default function GalleryCard({ gallery, index }: GalleryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        to={`/gallery/${gallery.slug}`}
        className="group block no-underline"
      >
        <div className="relative overflow-hidden rounded-xl aspect-[4/3]">
          <img
            src={gallery.cover}
            alt={gallery.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <p className="text-[#E8DCC4] text-xs tracking-[0.2em] uppercase mb-1">
              {gallery.nameEn}
            </p>
            <h3 className="text-white text-xl font-light tracking-wide mb-2">
              {gallery.name}
            </h3>
            <p className="text-white/50 text-sm line-clamp-2">
              {gallery.description}
            </p>
            <div className="flex items-center justify-between mt-4">
              <span className="text-white/30 text-xs">{gallery.count} 张作品</span>
              <span className="text-[#E8DCC4] text-xs tracking-wide opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                浏览 →
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
