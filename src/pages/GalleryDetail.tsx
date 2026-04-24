import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import Lightbox3D from "../components/Lightbox3D";
import { galleries } from "../data/photos";
import { getPhotosByCategory, formatDate } from "../utils/helpers";
import { CategorySlug } from "../data/types";

export default function GalleryDetail() {
  const { slug } = useParams<{ slug: string }>();
  const gallery = galleries.find((g) => g.slug === slug);
  const categoryPhotos = slug ? getPhotosByCategory(slug as CategorySlug) : [];
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  if (!gallery) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-light text-white/60 mb-4">分类不存在</h2>
          <Link to="/gallery" className="text-[#E8DCC4] text-sm no-underline">返回作品集</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Cover */}
      <div className="relative h-[50vh] flex items-end overflow-hidden">
        <img src={gallery.cover} alt={gallery.name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/50 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-12 w-full">
          <Link to="/gallery" className="inline-flex items-center gap-2 text-white/40 text-sm hover:text-[#E8DCC4] transition-colors no-underline mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>
            全部作品
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-[#E8DCC4] text-xs tracking-[0.3em] uppercase mb-2">{gallery.nameEn}</p>
            <h1 className="text-4xl md:text-5xl font-light tracking-wide mb-3">{gallery.name}</h1>
            <p className="text-white/40 text-sm max-w-lg">{gallery.description}</p>
            <p className="text-white/20 text-xs mt-3">{categoryPhotos.length} 张作品</p>
          </motion.div>
        </div>
      </div>

      {/* Photos */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="space-y-16">
          {categoryPhotos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group cursor-pointer"
              onClick={() => setLightboxIdx(i)}
            >
              <div className="relative overflow-hidden rounded-xl mb-4">
                <img src={photo.src} alt={photo.title} className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" loading="lazy" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center">
                  <svg className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
                  </svg>
                </div>
              </div>
              {/* Info */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                <div>
                  <h3 className="text-white text-lg font-light tracking-wide">{photo.title}</h3>
                  {photo.description && <p className="text-white/40 text-sm mt-1">{photo.description}</p>}
                </div>
                <div className="flex flex-col items-end gap-1 text-xs text-white/30 shrink-0">
                  {photo.location && <span>{photo.location}</span>}
                  {photo.date && <span>{formatDate(photo.date)}</span>}
                  {photo.settings && <span className="font-mono text-white/20">{photo.settings}</span>}
                </div>
              </div>
              {/* Tags */}
              {photo.tags && photo.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {photo.tags.map((tag) => (
                    <span key={tag} className="px-3 py-0.5 text-xs text-white/30 border border-white/5 rounded-full">{tag}</span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <Lightbox3D photos={categoryPhotos} currentIdx={lightboxIdx} onClose={() => setLightboxIdx(null)} onNavigate={setLightboxIdx} />
      )}
    </div>
  );
}
