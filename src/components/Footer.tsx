import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 no-underline mb-4">
              <svg viewBox="0 0 40 40" className="w-7 h-7 text-[#E8DCC4]" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="20" cy="20" r="18" />
                <circle cx="20" cy="20" r="8" />
                <circle cx="20" cy="20" r="3" fill="currentColor" />
              </svg>
              <span className="text-white font-light tracking-[0.2em] text-sm">光影集</span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed">
              用镜头捕捉世界的温度<br />定格每一个值得铭记的瞬间
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white/60 text-xs tracking-widest uppercase mb-4">快速链接</h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "首页", path: "/" },
                { label: "作品集", path: "/gallery" },
                { label: "关于我", path: "/about" },
                { label: "联系合作", path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-white/40 hover:text-[#E8DCC4] text-sm transition-colors no-underline"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white/60 text-xs tracking-widest uppercase mb-4">作品分类</h4>
            <div className="flex flex-col gap-3">
              {["风光摄影", "人像写真", "街拍纪实", "建筑空间", "自然生态", "黑白光影"].map(
                (cat) => (
                  <Link
                    key={cat}
                    to="/gallery"
                    className="text-white/40 hover:text-[#E8DCC4] text-sm transition-colors no-underline"
                  >
                    {cat}
                  </Link>
                )
              )}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white/60 text-xs tracking-widest uppercase mb-4">社交媒体</h4>
            <div className="flex flex-col gap-3">
              {["微博", "Instagram", "小红书", "500px", "图虫"].map((platform) => (
                <span key={platform} className="text-white/40 text-sm cursor-pointer hover:text-[#E8DCC4] transition-colors">
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/20 text-xs">
            &copy; {new Date().getFullYear()} 光影集 Photography Portfolio. All rights reserved.
          </p>
          <div className="flex gap-6 text-white/20 text-xs">
            <span className="cursor-pointer hover:text-white/40 transition-colors">隐私政策</span>
            <span className="cursor-pointer hover:text-white/40 transition-colors">使用条款</span>
            <span className="cursor-pointer hover:text-white/40 transition-colors">网站地图</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
