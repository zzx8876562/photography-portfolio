import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  align?: "left" | "center";
  children?: ReactNode;
}

export default function SectionHeader({
  eyebrow,
  title,
  titleHighlight,
  subtitle,
  align = "center",
  children,
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`max-w-2xl mb-12 ${alignClass}`}
    >
      {eyebrow && (
        <p className="text-[#E8DCC4] text-xs tracking-[0.3em] uppercase mb-3">{eyebrow}</p>
      )}
      <h2 className="text-3xl md:text-4xl font-light tracking-wide">
        {title}
        {titleHighlight && <span className="text-[#E8DCC4]">{titleHighlight}</span>}
      </h2>
      {subtitle && (
        <p className="text-white/40 text-sm mt-4 leading-relaxed">{subtitle}</p>
      )}
      {children}
    </motion.div>
  );
}
