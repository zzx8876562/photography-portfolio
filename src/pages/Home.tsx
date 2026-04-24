import { useState, useEffect, Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Lightbox3D from "../components/Lightbox3D";
import GalleryCard from "../components/GalleryCard";
import SectionHeader from "../components/SectionHeader";
import FloatingCard3D from "../components/FloatingCard3D";
import { photos, galleries, testimonials, services } from "../data/photos";
import { getRandomFeatured } from "../utils/helpers";

const ParticleBackground = lazy(() => import("../components/ParticleBackground"));

export default function Home() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [featured, setFeatured] = useState(photos.slice(0, 6));

  useEffect(() => {
    setFeatured(getRandomFeatured(6));
  }, []);

  const stats = [
    { number: "128+", label: "精选作品" },
    { number: "56", label: "合作客户" },
    { number: "12", label: "获奖荣誉" },
    { number: "9", label: "年经验" },
  ];

  return (
    <div className="min-h-screen">
      {/* ==================== Hero ==================== */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* 3D Particle Background */}
        <Suspense fallback={null}>
          <ParticleBackground />
        </Suspense>

        {/* Fallback gradient */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-transparent to-[#0A0A0A]" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#E8DCC4] text-xs tracking-[0.4em] uppercase mb-6"
          >
            Photography Portfolio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wider mb-6"
          >
            用光影
            <span className="text-[#E8DCC4] font-serif italic">定格</span>
            瞬间
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-white/40 text-base md:text-lg tracking-wide max-w-xl mx-auto mb-10"
          >
            每一张照片都是时光的标本，记录下那些转瞬即逝的美好
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex items-center justify-center gap-4"
          >
            <Link
              to="/gallery"
              className="px-8 py-3 bg-[#E8DCC4] text-[#0A0A0A] text-sm tracking-wide rounded-full hover:bg-[#E8DCC4]/90 transition-colors no-underline"
            >
              浏览作品
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 border border-white/20 text-white/60 text-sm tracking-wide rounded-full hover:border-white/40 hover:text-white transition-all no-underline"
            >
              联系我
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-[#E8DCC4]/40 to-transparent" />
        </motion.div>
      </section>

      {/* ==================== Featured Works ==================== */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Featured Works"
            title="精选"
            titleHighlight="作品"
            subtitle="从数千张照片中精选的代表作，每一张都倾注了对光影的执着追求"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" style={{ perspective: "1000px" }}>
            {featured.map((photo, i) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`${i === 0 ? "md:row-span-2" : ""}`}
              >
                <FloatingCard3D intensity={10} className="h-full">
                  <div
                    className="relative overflow-hidden rounded-xl cursor-pointer group h-full"
                    style={{ aspectRatio: i === 0 ? undefined : 1.2 }}
                    onClick={() => setLightboxIdx(i)}
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <p className="text-white text-sm font-light tracking-wide">{photo.title}</p>
                      {photo.location && (
                        <p className="text-white/40 text-xs mt-1">{photo.location}</p>
                      )}
                    </div>
                  </div>
                </FloatingCard3D>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-[#E8DCC4] text-sm tracking-wide hover:text-[#E8DCC4]/80 transition-colors no-underline group"
            >
              查看全部作品
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== Stats ==================== */}
      <section className="py-20 border-y border-white/5">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-light text-[#E8DCC4] tracking-wide mb-2">
                  {stat.number}
                </div>
                <div className="text-white/30 text-xs tracking-widest uppercase">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== Gallery Categories ==================== */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Categories"
            title="作品"
            titleHighlight="分类"
            subtitle="按照不同的主题和风格，探索丰富的摄影世界"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: "1200px" }}>
            {galleries.map((gallery, i) => (
              <FloatingCard3D key={gallery.slug} intensity={8}>
                <GalleryCard gallery={gallery} index={i} />
              </FloatingCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== Services ==================== */}
      <section className="py-24 px-4 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Services"
            title="摄影"
            titleHighlight="服务"
            subtitle="提供全方位的专业摄影服务，满足你的各种影像需求"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 rounded-xl border border-white/5 hover:border-[#E8DCC4]/20 bg-[#0A0A0A] transition-all duration-300 group"
              >
                <div className="text-3xl mb-4">{service.icon}</div>
                <h3 className="text-white text-base font-light tracking-wide mb-3">{service.title}</h3>
                <p className="text-white/30 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== Testimonials ==================== */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            eyebrow="Testimonials"
            title="客户"
            titleHighlight="评价"
            subtitle="来自合作客户和拍摄对象的真诚反馈"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-xl bg-[#141414] border border-white/5"
              >
                {/* Quote mark */}
                <div className="text-[#E8DCC4]/30 text-4xl font-serif leading-none mb-4">&ldquo;</div>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{t.content}</p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <div className="text-white text-sm">{t.name}</div>
                    <div className="text-white/30 text-xs">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="py-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[#E8DCC4]/5 blur-[100px]" />
        </div>
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-light tracking-wide mb-4">
              一起创造<span className="text-[#E8DCC4]">美好</span>
            </h2>
            <p className="text-white/40 text-sm mb-10">
              如果你有一个故事想要讲述，或者一个品牌需要被看见，让我们一起用影像来表达
            </p>
            <Link
              to="/contact"
              className="inline-flex px-10 py-3 bg-[#E8DCC4] text-[#0A0A0A] text-sm tracking-wide rounded-full hover:bg-[#E8DCC4]/90 transition-colors no-underline"
            >
              开始合作
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ==================== Lightbox ==================== */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <Lightbox3D
            photos={featured}
            currentIdx={lightboxIdx}
            onClose={() => setLightboxIdx(null)}
            onNavigate={setLightboxIdx}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
