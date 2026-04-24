import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import { ContactFormData } from "../data/types";

export default function Contact() {
  const [form, setForm] = useState<ContactFormData>({
    name: "", email: "", subject: "", message: "", serviceType: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow="Contact" title="联系" titleHighlight="我" subtitle="如果你有任何合作想法或问题，欢迎随时联系" />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Email */}
            <div className="p-6 rounded-xl bg-[#141414] border border-white/5">
              <div className="text-[#E8DCC4] text-2xl mb-3">✉️</div>
              <h3 className="text-white text-sm font-light tracking-wide mb-1">邮箱</h3>
              <p className="text-white/40 text-sm">hello@photography.com</p>
            </div>
            {/* Phone */}
            <div className="p-6 rounded-xl bg-[#141414] border border-white/5">
              <div className="text-[#E8DCC4] text-2xl mb-3">📱</div>
              <h3 className="text-white text-sm font-light tracking-wide mb-1">电话</h3>
              <p className="text-white/40 text-sm">+86 138 0000 0000</p>
            </div>
            {/* Location */}
            <div className="p-6 rounded-xl bg-[#141414] border border-white/5">
              <div className="text-[#E8DCC4] text-2xl mb-3">📍</div>
              <h3 className="text-white text-sm font-light tracking-wide mb-1">工作室</h3>
              <p className="text-white/40 text-sm">上海市静安区创意园</p>
            </div>
            {/* WeChat */}
            <div className="p-6 rounded-xl bg-[#141414] border border-white/5">
              <div className="text-[#E8DCC4] text-2xl mb-3">💬</div>
              <h3 className="text-white text-sm font-light tracking-wide mb-1">微信</h3>
              <p className="text-white/40 text-sm">photographer_studio</p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="h-full flex items-center justify-center p-12 rounded-xl bg-[#141414] border border-[#E8DCC4]/10">
                <div className="text-center">
                  <div className="text-4xl mb-4">✨</div>
                  <h3 className="text-white text-xl font-light tracking-wide mb-2">感谢你的来信</h3>
                  <p className="text-white/40 text-sm">我会在24小时内回复你</p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "", serviceType: "" }); }}
                    className="mt-6 text-[#E8DCC4] text-sm hover:text-[#E8DCC4]/80 transition-colors"
                  >
                    发送新消息
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-white/30 text-xs tracking-wide mb-2">姓名 *</label>
                    <input
                      type="text" name="name" required value={form.name} onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#141414] border border-white/5 rounded-xl text-sm text-white placeholder-white/15 focus:outline-none focus:border-[#E8DCC4]/30 transition-colors"
                      placeholder="你的名字"
                    />
                  </div>
                  <div>
                    <label className="block text-white/30 text-xs tracking-wide mb-2">邮箱 *</label>
                    <input
                      type="email" name="email" required value={form.email} onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#141414] border border-white/5 rounded-xl text-sm text-white placeholder-white/15 focus:outline-none focus:border-[#E8DCC4]/30 transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-white/30 text-xs tracking-wide mb-2">服务类型</label>
                  <select
                    name="serviceType" value={form.serviceType} onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#141414] border border-white/5 rounded-xl text-sm text-white/50 focus:outline-none focus:border-[#E8DCC4]/30 transition-colors cursor-pointer"
                  >
                    <option value="">请选择服务类型</option>
                    <option value="wedding">婚礼纪实</option>
                    <option value="portrait">人像写真</option>
                    <option value="commercial">商业摄影</option>
                    <option value="travel">旅拍跟拍</option>
                    <option value="event">活动记录</option>
                    <option value="art">艺术创作</option>
                    <option value="other">其他</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white/30 text-xs tracking-wide mb-2">主题 *</label>
                  <input
                    type="text" name="subject" required value={form.subject} onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#141414] border border-white/5 rounded-xl text-sm text-white placeholder-white/15 focus:outline-none focus:border-[#E8DCC4]/30 transition-colors"
                    placeholder="简述你的需求"
                  />
                </div>
                <div>
                  <label className="block text-white/30 text-xs tracking-wide mb-2">详细内容 *</label>
                  <textarea
                    name="message" required value={form.message} onChange={handleChange} rows={6}
                    className="w-full px-4 py-3 bg-[#141414] border border-white/5 rounded-xl text-sm text-white placeholder-white/15 focus:outline-none focus:border-[#E8DCC4]/30 transition-colors resize-none"
                    placeholder="详细描述你的拍摄需求、时间地点、预算范围等信息..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-[#E8DCC4] text-[#0A0A0A] text-sm tracking-wide rounded-xl hover:bg-[#E8DCC4]/90 transition-colors font-medium"
                >
                  发送消息
                </button>
                <p className="text-white/15 text-xs text-center">通常会在24小时内回复</p>
              </form>
            )}
          </motion.div>
        </div>

        {/* Map placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 rounded-xl overflow-hidden border border-white/5 h-[300px] bg-[#141414] flex items-center justify-center"
        >
          <div className="text-center">
            <div className="text-3xl mb-2">📍</div>
            <p className="text-white/20 text-sm">上海市静安区创意园</p>
            <p className="text-white/10 text-xs mt-1">地图加载区域</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
