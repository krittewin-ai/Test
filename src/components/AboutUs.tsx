import { Award, BookOpen, Cpu, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

export default function AboutUs() {
  const pillars = [
    {
      icon: <BookOpen className="h-6 w-6 text-amber-400" />,
      title: "เลิศล้ำวิชาการ",
      desc: "ยกระดับคุณภาพหลักสูตรการสอนที่เข้มข้น มุ่งเน้นกระบวนการคิดวิเคราะห์ และการแก้ไขโจทย์ปัญหาซับซ้อนในวิถีสากล",
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-amber-400" />,
      title: "มุ่งมั่นคุณธรรม",
      desc: "ปลูกฝังคุณธรรม จริยธรรม วินัย และจิตสาธารณะในการช่วยเหลือเกื้อกูลสังคมรอบข้างอย่างเห็นอกเห็นใจ",
    },
    {
      icon: <Cpu className="h-6 w-6 text-amber-400" />,
      title: "สรรค์สร้างนวัตกรรม",
      desc: "ส่งเสริมการเรียนรู้เทคโนโลยี AI, วิทยาศาสตร์สิ่งประดิษฐ์ และศิลปะสร้างสรรค์ เพื่อสร้างบุคลากรผู้นำนวัตกรรมแห่งอนาคต",
    },
  ];

  return (
    <section id="about" className="py-24 bg-slate-900 border-b border-slate-800 relative overflow-hidden">
      {/* Background Decorative Blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-400 font-display font-semibold text-sm tracking-wider uppercase">
            ABOUT OUR SCHOOL
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2 mb-4">
            ยินดีต้อนรับสู่รั้วโคราชพิทยาคม
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full" />
        </div>

        {/* Bento Grid Layout for Intro & Director */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: School Pillars (7/12 width) */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h3 className="text-2xl font-display font-semibold text-white mb-4">
                พัฒนาศักยภาพผู้เรียนอย่างรอบด้าน
              </h3>
              <p className="text-slate-300 font-sans leading-relaxed text-base sm:text-lg">
                โรงเรียนโคราชพิทยาคมก่อตั้งขึ้นด้วยความมุ่งมั่นที่จะเป็นต้นแบบการจัดการศึกษาในระดับสากล 
                เราไม่เพียงแต่อัดแน่นเนื้อหาวิชาการตามเกณฑ์มาตรฐาน แต่ยังมุ่งเน้นกระบวนการเรียนรู้ผ่านการทดลองปฏิบัติจริง (Active Learning) 
                เพื่อช่วยให้นักเรียนสามารถค้นหาศักยภาพและความถนัดเฉพาะบุคคลได้อย่างรวดเร็วและมีประสิทธิภาพสูงสุด
              </p>
            </div>

            {/* Pillars Cards */}
            <div className="space-y-4">
              {pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="flex items-start space-x-4 bg-slate-950/40 border border-slate-800 p-5 rounded-2xl hover:border-amber-500/30 transition-colors duration-300"
                >
                  <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl flex-shrink-0">
                    {pillar.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-display font-bold text-amber-400">
                      {pillar.title}
                    </h4>
                    <p className="text-slate-400 text-sm mt-1 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Principal Quote & Card (5/12 width) */}
          <div className="lg:col-span-5">
            <div className="bg-slate-950/60 border border-slate-800 p-6 sm:p-8 rounded-3xl relative shadow-2xl">
              
              {/* Image Frame with Overlay Decorative Badge */}
              <div className="relative mb-6 rounded-2xl overflow-hidden aspect-[4/3] bg-slate-800 border border-slate-700">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600"
                  alt="ดร.ชลลดา จิตต์ศรัทธา - ผู้อำนวยการโรงเรียนโคราชพิทยาคม"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center space-x-2 bg-amber-500 text-slate-950 text-xs font-display font-bold px-3 py-1 rounded-full shadow">
                  <Award className="h-3.5 w-3.5" />
                  <span>ผู้อำนวยการโรงเรียน</span>
                </div>
              </div>

              {/* Speech bubble / Quote */}
              <div className="relative">
                <span className="text-6xl text-amber-500/20 font-serif absolute -top-5 -left-2 select-none">
                  “
                </span>
                <p className="text-slate-300 text-sm sm:text-base italic leading-relaxed pl-6 mb-6">
                  เป้าหมายหลักของเราคือการหล่อหลอมเยาวชนให้ไม่เพียงแต่เป็นคนเก่งที่มีปัญญาเลิศล้ำ 
                  แต่ต้องเป็นคนดีที่มีคุณธรรมประจำใจ มีความคิดสร้างสรรค์ 
                  พร้อมสรรค์สร้างเทคโนโลยีและนวัตกรรมใหม่ๆ เพื่อก้าวเข้าสู่การเป็นพลเมืองคุณภาพของโลกยุคศตวรรษที่ 21 
                  อย่างภาคภูมิใจในความเป็นไทย
                </p>
              </div>

              {/* Name & Subtitle */}
              <div className="border-t border-slate-800 pt-4 pl-6">
                <h4 className="text-lg font-display font-bold text-white">
                  ดร.ชลลดา จิตต์ศรัทธา
                </h4>
                <p className="text-amber-400 text-xs font-mono tracking-wider uppercase mt-1">
                  ผู้อำนวยการโรงเรียนโคราชพิทยาคม
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
