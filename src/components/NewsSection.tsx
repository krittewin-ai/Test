import { useState } from "react";
import { NewsItem } from "../types";
import { Calendar, Tag, ArrowRight, X, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NewsSectionProps {
  newsList: NewsItem[];
  isLoading: boolean;
}

export default function NewsSection({ newsList, isLoading }: NewsSectionProps) {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("ทั้งหมด");

  const categories = ["ทั้งหมด", "วิชาการ", "กิจกรรม", "รางวัล"];

  const filteredNews = activeCategory === "ทั้งหมด"
    ? newsList
    : newsList.filter(news => news.category === activeCategory);

  return (
    <section id="news" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Decorative gradient sphere */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-amber-400 font-display font-semibold text-sm tracking-wider uppercase flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              PR & NEWS UPDATES
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2">
              ข่าวประชาสัมพันธ์ล่าสุด
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4.5 py-2 text-xs sm:text-sm font-display font-medium rounded-xl transition-all duration-200 ${
                  activeCategory === category
                    ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20"
                    : "bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Loading Spinner */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-24 space-y-4">
            <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-slate-400 text-sm font-sans">กำลังดึงข้อมูลข่าวสารแบบ Real-time...</span>
          </div>
        ) : filteredNews.length === 0 ? (
          <div className="text-center py-20 bg-slate-900/40 border border-slate-900 rounded-3xl">
            <p className="text-slate-400 text-lg">ไม่พบข่าวสารในหมวดหมู่นี้</p>
          </div>
        ) : (
          /* News Card Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((news, index) => (
              <motion.article
                key={news.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-900/60 border border-slate-800/80 rounded-2xl overflow-hidden group hover:border-amber-500/30 transition-all duration-300 flex flex-col h-full shadow-lg"
              >
                {/* News Cover Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-800">
                  <img
                    src={news.imageUrl || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800"}
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md text-amber-400 border border-amber-500/20 text-xs font-display font-medium px-3 py-1 rounded-lg flex items-center gap-1.5">
                    <Tag className="h-3 w-3" />
                    <span>{news.category}</span>
                  </div>
                </div>

                {/* News Content Details */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Date Metadata */}
                  <div className="flex items-center space-x-2 text-slate-400 text-xs mb-3 font-mono">
                    <Calendar className="h-3.5 w-3.5 text-slate-500" />
                    <span>{news.date}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-display font-bold text-white line-clamp-2 leading-snug group-hover:text-amber-400 transition-colors duration-200 mb-3">
                    {news.title}
                  </h3>

                  {/* Short excerpt */}
                  <p className="text-slate-400 text-sm line-clamp-3 leading-relaxed mb-6 font-sans">
                    {news.content}
                  </p>

                  {/* Read More button */}
                  <div className="mt-auto pt-4 border-t border-slate-800/50">
                    <button
                      onClick={() => setSelectedNews(news)}
                      className="inline-flex items-center space-x-2 text-amber-400 hover:text-amber-300 font-display font-semibold text-sm group-hover:translate-x-1 transition-all duration-200"
                    >
                      <span>อ่านเพิ่มเติม</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Read News Detail Modal Overlay */}
        <AnimatePresence>
          {selectedNews && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="bg-slate-900 border border-slate-800 w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
              >
                {/* Modal Banner Cover */}
                <div className="relative h-64 sm:h-80 w-full overflow-hidden flex-shrink-0 bg-slate-800">
                  <img
                    src={selectedNews.imageUrl || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200"}
                    alt={selectedNews.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                  
                  {/* Close button */}
                  <button
                    onClick={() => setSelectedNews(null)}
                    className="absolute top-4 right-4 bg-slate-950/70 hover:bg-slate-950 text-white p-2 rounded-full transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <div className="absolute bottom-4 left-6 flex items-center space-x-3">
                    <span className="bg-amber-500 text-slate-950 text-xs font-display font-bold px-3 py-1 rounded-full shadow">
                      {selectedNews.category}
                    </span>
                    <div className="flex items-center space-x-1.5 text-slate-300 text-xs font-mono">
                      <Calendar className="h-3.5 w-3.5 text-amber-500" />
                      <span>{selectedNews.date}</span>
                    </div>
                  </div>
                </div>

                {/* Modal Body Scroll */}
                <div className="p-6 sm:p-8 overflow-y-auto flex-grow">
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-4 leading-tight">
                    {selectedNews.title}
                  </h3>
                  <div className="w-12 h-1 bg-amber-500 rounded-full mb-6" />
                  <p className="text-slate-300 font-sans leading-relaxed text-sm sm:text-base whitespace-pre-wrap">
                    {selectedNews.content}
                  </p>
                </div>

                {/* Modal Footer */}
                <div className="p-4 bg-slate-950/50 border-t border-slate-800 flex justify-end flex-shrink-0">
                  <button
                    onClick={() => setSelectedNews(null)}
                    className="bg-slate-800 hover:bg-slate-700 text-white font-display font-semibold px-6 py-2.5 rounded-xl transition-all"
                  >
                    ปิดหน้าต่าง
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
