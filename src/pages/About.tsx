import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SectionHeader from "../components/SectionHeader";
import { timeline } from "../data/photos";
import { services } from "../data/photos";

export default function About() {
  const stats = [
    { number: "128+", label: "精选作品" },
    { number: "56", label: "合作客户" },
    { number: "12", label: "获奖荣誉" },
    { number: "9", label: "年经验" },
  ];

  const gear = [
    { category: "机身", items: ["Sony A7R V", "Canon EOS R5", "Leica M11", "Fuji X100VI"] },
    { category: "镜头", items: ["Sony FE 24-70mm f/2.8 GM II", "Sony FE 70-200mm f/2.8 GM II", "Canon RF 85mm f/1.2 L", "Sony FE 14mm f/1.8 GM"] },
    { category: "配件", items: ["Gitzo 三脚架", "Lee 滤镜系统", "Profoto B10 闪光灯", "Apple MacBook Pro"] },
    { category: "后期", items: ["Adobe Lightroom Classic", "Adobe Photoshop", "Capture One", "DxO PureRAW"] },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Profile Hero */}
      <section className="px-4 mb-24">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="shrink-0"
          >
            <div className="w-48 h-48 rounded-full overflow-hidden border-2 border-[#E8DCC4]/20">
              <img
                src="/avatar.jpg"
                alt="郑在笑"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-[#E8DCC4] text-xs tracking-[0.3em] uppercase mb-2">Photographer</p>
            <h1 className="text-4xl md:text-5xl font-light tracking-wide mb-4">郑在笑</h1>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-lg">
              一位热爱光影的摄影师。9年来，我走过了中国的大江南北和世界各地的城市与旷野，
              用镜头记录自然的壮丽、城市的脉动和人们的情感。
            </p>
            <p className="text-white/30 text-sm leading-relaxed max-w-lg">
              我相信每一张照片都应该讲述一个故事。好的摄影不只是记录场景，更是传递情感、
              表达观点、创造共鸣。无论是壮阔的山河还是微妙的人像，我都追求在光影中找到那份独特的诗意。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-white/5 mb-24">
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
                <div className="text-3xl md:text-4xl font-light text-[#E8DCC4] tracking-wide mb-2">{stat.number}</div>
                <div className="text-white/30 text-xs tracking-widest uppercase">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-4 mb-24">
        <div className="max-w-7xl mx-auto">
          <SectionHeader eyebrow="Services" title="我的" titleHighlight="服务" subtitle="提供全方位的专业摄影服务" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="p-6 rounded-xl border border-white/5 bg-[#0D0D0D]">
                <div className="text-2xl mb-3">{s.icon}</div>
                <h3 className="text-white text-sm font-light tracking-wide mb-2">{s.title}</h3>
                <p className="text-white/30 text-xs leading-relaxed">{s.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 px-4 mb-24">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Journey" title="摄影" titleHighlight="历程" />
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/5 md:-translate-x-[0.5px]" />
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex items-start gap-8 mb-12 ${
                  i % 2 === 0 ? "md:flex-row-reverse md:text-right" : ""
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-[#E8DCC4] -translate-x-1.5 mt-1.5 z-10" />
                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:pl-8" : "md:pr-8 md:text-left"}`}>
                  <span className="text-[#E8DCC4] text-xs tracking-widest">{item.year}</span>
                  <h3 className="text-white text-base font-light tracking-wide mt-1">{item.title}</h3>
                  <p className="text-white/30 text-sm mt-1">{item.description}</p>
                </div>
                {/* Spacer for opposite side */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gear */}
      <section className="py-16 px-4 mb-24 bg-[#0D0D0D]">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Gear" title="摄影" titleHighlight="器材" subtitle="工欲善其事，必先利其器" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {gear.map((group, i) => (
              <motion.div key={group.category} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-xl border border-white/5">
                <h3 className="text-[#E8DCC4] text-xs tracking-[0.2em] uppercase mb-4">{group.category}</h3>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="text-white/40 text-sm flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#E8DCC4]/30" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl font-light tracking-wide mb-4">有合作想法？</h2>
          <p className="text-white/40 text-sm mb-8">无论是商业拍摄还是艺术项目，我都期待与你交流</p>
          <Link to="/contact" className="inline-block px-8 py-3 bg-[#E8DCC4] text-[#0A0A0A] text-sm tracking-wide rounded-full hover:bg-[#E8DCC4]/90 transition-colors no-underline">
            联系我
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
