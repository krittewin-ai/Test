import { MapPin, Phone, Mail, Clock, Facebook, Youtube, Globe, GraduationCap } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-slate-950 border-t border-slate-900 pt-20 pb-8 text-slate-400 font-sans relative overflow-hidden">
      
      {/* Footer Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Column 1: Brand & Bio (3/12 width) */}
          <div className="lg:col-span-3 space-y-5">
            <div className="flex items-center space-x-3">
              <div className="bg-amber-500 text-slate-950 p-2 rounded-xl">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="font-display font-bold text-lg text-white">
                โรงเรียนโคราชพิทยาคม
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              สถาบันการศึกษาเพื่อความเป็นเลิศ มุ่งเน้นกระบวนการพัฒนาปัญญา คุณธรรม 
              เทคโนโลยี และนวัตกรรมใหม่ เพื่อก้าวไปสู่อนาคตที่มั่นคงและยั่งยืน
            </p>
            {/* Social Icons */}
            <div className="flex items-center space-x-4 pt-2">
              <a
                href="https://www.facebook.com/Koratpittayakom2519"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all duration-200"
                aria-label="Facebook Link"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all duration-200"
                aria-label="Youtube Link"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all duration-200"
                aria-label="Website Link"
              >
                <Globe className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (2/12 width) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-white text-base tracking-wide border-l-2 border-amber-500 pl-3">
              ลิงก์ข้อมูลสำคัญ
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#home" className="hover:text-amber-400 transition-colors">
                  หน้าแรก
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-400 transition-colors">
                  ข้อมูล & วิสัยทัศน์
                </a>
              </li>
              <li>
                <a href="#news" className="hover:text-amber-400 transition-colors">
                  ข่าวประชาสัมพันธ์
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-amber-400 transition-colors">
                  ภาพกิจกรรมโรงเรียน
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contacts (3/12 width) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-white text-base tracking-wide border-l-2 border-amber-500 pl-3">
              ข้อมูลติดต่อเรา
            </h4>
            <ul className="space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>
                  234 ถนนมิตรภาพ ซอย 8 ตำบลในเมือง อำเภอเมืองนครราชสีมา จังหวัดนครราชสีมา 30000
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-amber-500 flex-shrink-0" />
                <span>โทรศัพท์: 044-213398 | โทรสาร: 044-213397</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-amber-500 flex-shrink-0" />
                <span>school@korat.ac.th</span>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-amber-500 flex-shrink-0" />
                <span>เปิดทำการ: จันทร์ - ศุกร์ (08:00 - 16:30 น.)</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Map Iframe (4/12 width) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-white text-base tracking-wide border-l-2 border-amber-500 pl-3">
              แผนที่ตั้งโรงเรียน
            </h4>
            <div className="rounded-2xl overflow-hidden border border-slate-800 h-48 bg-slate-900 shadow-inner">
              <iframe
                title="Korat Pittayakom School Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15444.606233519842!2d102.0911765!3d14.9744158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31194ca0e3bfb9a5%3A0x6ec040c5f2b24bfa!2sNakhon%20Ratchasima!5e0!3m2!1sen!2sth!4v1700000000000!5m2!1sen!2sth"
                className="w-full h-full border-0 grayscale opacity-85 hover:grayscale-0 transition-all duration-300"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>
      </div>

      {/* Footer Bottom copyright */}
      <div className="border-t border-slate-900/60 pt-8 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <p>© {currentYear} โรงเรียนโคราชพิทยาคม (Korat Pittayakom School). สงวนลิขสิทธิ์ทั้งหมด.</p>
          <p className="flex items-center gap-1.5 bg-slate-900 px-3.5 py-1.5 rounded-full border border-slate-800">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
            <span>เชื่อมต่อ Firestore Database สำเร็จ (Real-time)</span>
          </p>
        </div>
      </div>

    </footer>
  );
}
