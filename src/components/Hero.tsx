import { ArrowRight, BookOpen, ChevronDown } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  const stats = [
    { label: "นักเรียนใฝ่เรียนรู้", value: "1,200+" },
    { label: "คณะครูผู้เชี่ยวชาญ", value: "65+" },
    { label: "อัตราสอบเข้ามหาลัย", value: "100%" },
    { label: "รางวัลวิชาการเด่น", value: "45+" },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-slate-950 overflow-hidden pt-20"
    >
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1920"
          alt="Korat Pittayakom School Building"
          className="w-full h-full object-cover object-center opacity-40 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/50" />
      </div>

      {/* Decorative Light Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12 pb-24">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span>เปิดรับสมัครนักเรียนใหม่ ปีการศึกษา 2570 แล้ววันนี้!</span>
        </motion.div>

        {/* Headings */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-white tracking-tight leading-none mb-6"
        >
          มุ่งมั่นคุณธรรม <span className="text-amber-400">เลิศล้ำวิชาการ</span>
          <br className="hidden sm:inline" /> สรรค์สร้างนวัตกรรม สู่อนาคตที่ยั่งยืน
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto font-sans font-light leading-relaxed mb-10"
        >
          ยินดีต้อนรับสู่โรงเรียนโคราชพิทยาคม สถาบันการศึกษาชั้นนำที่มุ่งเน้นการพัฒนาผู้เรียน
          ทั้งด้านความรู้ คุณธรรม และทักษะสากล เพื่อพร้อมรับมือการเปลี่ยนแปลงในยุคดิจิทัล
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-5 mb-16"
        >
          <a
            href="#news"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-display font-bold px-8 py-4 rounded-xl shadow-lg shadow-amber-500/20 active:scale-95 transition-all duration-200"
          >
            <span>รับสมัครนักเรียนออนไลน์</span>
            <ArrowRight className="h-5 w-5" />
          </a>
          <a
            href="#about"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-slate-900/80 hover:bg-slate-800/80 border border-slate-700/80 text-white font-display font-semibold px-8 py-4 rounded-xl backdrop-blur-sm active:scale-95 transition-all duration-200"
          >
            <BookOpen className="h-5 w-5 text-amber-400" />
            <span>ทำความรู้จักโรงเรียน</span>
          </a>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl backdrop-blur-sm max-w-5xl mx-auto shadow-xl"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="p-4 flex flex-col items-center justify-center border-r border-slate-800/50 last:border-0"
            >
              <span className="text-2xl sm:text-3xl font-display font-bold text-amber-400 mb-1">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-slate-400 font-sans">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Down Chevron Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <a href="#about" className="text-slate-500 hover:text-amber-400 transition-colors">
          <ChevronDown className="h-8 w-8" />
        </a>
      </div>
    </section>
  );
}
