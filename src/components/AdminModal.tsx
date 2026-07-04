import React, { useState, useEffect } from "react";
import { auth, googleProvider } from "../firebase";
import { signInWithPopup, signOut, onAuthStateChanged, User } from "firebase/auth";
import { NewsItem, GalleryItem } from "../types";
import {
  addNewsItem,
  updateNewsItem,
  deleteNewsItem,
  addGalleryItem,
  updateGalleryItem,
  deleteGalleryItem
} from "../dbService";
import {
  X,
  Lock,
  Plus,
  Edit2,
  Trash2,
  Settings,
  Newspaper,
  Image as ImageIcon,
  Save,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  newsList: NewsItem[];
  galleryList: GalleryItem[];
  onDataChanged: () => void;
}

export default function AdminModal({
  isOpen,
  onClose,
  newsList,
  galleryList,
  onDataChanged
}: AdminModalProps) {
  // Authentication states
  const [passcode, setPasscode] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");
  const [showDomainHelp, setShowDomainHelp] = useState(false);

  // Tab state: "news" | "gallery"
  const [activeTab, setActiveTab] = useState<"news" | "gallery">("news");

  // Loading & status states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Editing state
  const [editingNews, setEditingNews] = useState<Partial<NewsItem> | null>(null);
  const [editingGallery, setEditingGallery] = useState<Partial<GalleryItem> | null>(null);

  // Form states - News
  const [newsForm, setNewsForm] = useState({
    title: "",
    content: "",
    date: "",
    imageUrl: "",
    category: "ทั่วไป"
  });

  // Form states - Gallery
  const [galleryForm, setGalleryForm] = useState({
    title: "",
    description: "",
    imageUrl: ""
  });

  // Monitor Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        setIsAuthenticated(true);
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      passcode === "1234" ||
      passcode === "admin" ||
      passcode.toLowerCase() === "sila" ||
      passcode.toLowerCase() === "korat"
    ) {
      setIsAuthenticated(true);
      setAuthError("");
    } else {
      setAuthError("รหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง (ลองใช้: 1234)");
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setAuthError("");
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        setIsAuthenticated(true);
      }
    } catch (err: any) {
      console.error("Google Auth error code:", err.code, err);
      let errMsg = "เข้าสู่ระบบด้วย Google ไม่สำเร็จ: " + (err.message || "กรุณาลองใหม่อีกครั้ง");
      if (err.code === "auth/popup-blocked") {
        errMsg = "เบราว์เซอร์บล็อกป๊อปอัป กรุณาอนุญาตป๊อปอัปจากเบราว์เซอร์ของคุณแล้วลองใหม่อีกครั้ง";
      } else if (err.code === "auth/unauthorized-domain") {
        errMsg = "โดเมนนี้ยังไม่ได้รับอนุญาตใน Firebase Console กรุณาเพิ่มโดเมนนี้ใน Authorized Domains ของคุณ";
        setShowDomainHelp(true);
      } else if (err.code === "auth/operation-not-supported-in-this-environment") {
        errMsg = "ไม่รองรับการทำงานในระบบ iframe ของ AI Studio กรุณาคลิกขวาที่ชื่อแอปแล้วเปิดในหน้าต่างใหม่ (Open in new tab) หรือใช้รหัสผ่านทดสอบด้านบนแทน";
        setShowDomainHelp(true);
      } else {
        setShowDomainHelp(true);
      }
      setAuthError(errMsg);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error(err);
    }
    setIsAuthenticated(false);
    setUser(null);
    setPasscode("");
  };

  const showFeedback = (success: string, error: string = "") => {
    setSuccessMsg(success);
    setErrorMsg(error);
    setTimeout(() => {
      setSuccessMsg("");
      setErrorMsg("");
    }, 4000);
  };

  // NEWS ACTIONS
  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsForm.title || !newsForm.content || !newsForm.imageUrl) {
      showFeedback("", "กรุณากรอกข้อมูลสำคัญให้ครบถ้วน");
      return;
    }

    setIsSubmitting(true);
    try {
      const today = new Date();
      const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
      const formattedDate = today.toLocaleDateString('th-TH', options).replace("พ.ศ. ", "");
      const finalDate = newsForm.date || formattedDate;

      if (editingNews?.id) {
        // Edit mode
        await updateNewsItem(editingNews.id, {
          title: newsForm.title,
          content: newsForm.content,
          date: finalDate,
          imageUrl: newsForm.imageUrl,
          category: newsForm.category
        });
        showFeedback("แก้ไขข่าวประชาสัมพันธ์เรียบร้อยแล้ว");
      } else {
        // Create mode
        await addNewsItem({
          title: newsForm.title,
          content: newsForm.content,
          date: finalDate,
          imageUrl: newsForm.imageUrl,
          category: newsForm.category
        });
        showFeedback("เพิ่มข่าวประชาสัมพันธ์ชิ้นใหม่เรียบร้อยแล้ว");
      }

      // Reset
      setNewsForm({ title: "", content: "", date: "", imageUrl: "", category: "ทั่วไป" });
      setEditingNews(null);
      onDataChanged();
    } catch (err: any) {
      showFeedback("", "เกิดข้อผิดพลาดในการบันทึก: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditNewsClick = (item: NewsItem) => {
    setEditingNews(item);
    setNewsForm({
      title: item.title,
      content: item.content,
      date: item.date,
      imageUrl: item.imageUrl,
      category: item.category
    });
  };

  const handleDeleteNews = async (id: string) => {
    if (!window.confirm("คุณแน่ใจหรือไม่ที่จะลบข่าวประชาสัมพันธ์ชิ้นนี้?")) return;
    setIsSubmitting(true);
    try {
      await deleteNewsItem(id);
      showFeedback("ลบข่าวประชาสัมพันธ์เรียบร้อยแล้ว");
      onDataChanged();
    } catch (err: any) {
      showFeedback("", "เกิดข้อผิดพลาดในการลบ: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // GALLERY ACTIONS
  const handleSaveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryForm.title || !galleryForm.imageUrl) {
      showFeedback("", "กรุณากรอกชื่อกิจกรรมและลิงก์รูปภาพ");
      return;
    }

    setIsSubmitting(true);
    try {
      if (editingGallery?.id) {
        // Edit mode
        await updateGalleryItem(editingGallery.id, {
          title: galleryForm.title,
          description: galleryForm.description,
          imageUrl: galleryForm.imageUrl
        });
        showFeedback("แก้ไขรูปภาพกิจกรรมเรียบร้อยแล้ว");
      } else {
        // Create mode
        await addGalleryItem({
          title: galleryForm.title,
          description: galleryForm.description,
          imageUrl: galleryForm.imageUrl
        });
        showFeedback("เพิ่มรูปภาพกิจกรรมใหม่เรียบร้อยแล้ว");
      }

      // Reset
      setGalleryForm({ title: "", description: "", imageUrl: "" });
      setEditingGallery(null);
      onDataChanged();
    } catch (err: any) {
      showFeedback("", "เกิดข้อผิดพลาดในการบันทึก: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditGalleryClick = (item: GalleryItem) => {
    setEditingGallery(item);
    setGalleryForm({
      title: item.title,
      description: item.description,
      imageUrl: item.imageUrl
    });
  };

  const handleDeleteGallery = async (id: string) => {
    if (!window.confirm("คุณแน่ใจหรือไม่ที่จะลบรูปภาพกิจกรรมนี้?")) return;
    setIsSubmitting(true);
    try {
      await deleteGalleryItem(id);
      showFeedback("ลบรูปภาพกิจกรรมเรียบร้อยแล้ว");
      onDataChanged();
    } catch (err: any) {
      showFeedback("", "เกิดข้อผิดพลาดในการลบ: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
      {/* Dark overlay backdrop */}
      <div onClick={onClose} className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" />

      {/* Main Admin Dialog Panel */}
      <div className="relative bg-slate-900 border border-slate-800 w-full max-w-5xl h-[85vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl">
        
        {/* Header bar */}
        <div className="bg-slate-950 border-b border-slate-800/60 px-6 py-4 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center space-x-3">
            <div className="bg-amber-500/10 border border-amber-500/20 text-amber-500 p-2 rounded-xl">
              <Settings className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-white text-lg">
                ระบบจัดการหลังบ้าน (Real-time DB)
              </h3>
              <p className="text-[10px] text-slate-500 font-mono tracking-wider">
                KORAT PITTAYAKOM ADMIN PANEL
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white bg-slate-900/60 p-2 rounded-lg border border-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Auth Screen or Admin Panel */}
        {!isAuthenticated ? (
          /* PASSCODE LOGIN FORM */
          <div className="flex-grow flex items-center justify-center p-6 bg-slate-900/80 overflow-y-auto">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-slate-950/80 border border-slate-800 p-8 rounded-2xl w-full max-w-md shadow-xl text-center my-auto"
            >
              <div className="mx-auto w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-full flex items-center justify-center text-amber-500 mb-4">
                <Lock className="h-6 w-6" />
              </div>
              <h4 className="font-display font-bold text-white text-xl mb-2">
                ยืนยันสิทธิ์เข้าใช้งาน
              </h4>
              <p className="text-slate-400 text-xs mb-6 font-sans">
                ระบบนี้เป็นระบบภายในสำหรับบุคลากรของโรงเรียนโคราชพิทยาคม <br />
                เพื่อรักษาความปลอดภัย กรุณากรอกรหัสผ่านหรือเข้าสู่ระบบด้วยบัญชี Google เพื่อจัดการข้อมูลข่าวสารและกิจกรรม
              </p>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <input
                    type="password"
                    placeholder="กรอกรหัสผ่าน (ทดสอบใช้: 1234)"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 focus:border-amber-500 focus:outline-none px-4 py-3 text-white rounded-xl text-center tracking-widest text-lg font-bold"
                    autoFocus
                  />
                </div>
                {authError && (
                  <div className="text-red-400 text-xs flex items-center justify-center gap-1.5 font-sans">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{authError}</span>
                  </div>
                )}
                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-display font-bold py-3.5 rounded-xl shadow-lg shadow-amber-500/10 transition-colors cursor-pointer"
                >
                  เข้าสู่ระบบด้วยรหัสผ่าน
                </button>
              </form>

              {/* OR Separator */}
              <div className="my-6 flex items-center justify-center space-x-3">
                <div className="h-px bg-slate-800 flex-grow" />
                <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">หรือ</span>
                <div className="h-px bg-slate-800 flex-grow" />
              </div>

              {/* Google Sign-In Button */}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 hover:border-slate-700 font-display font-semibold py-3 rounded-xl shadow-lg flex items-center justify-center gap-3 transition-colors cursor-pointer text-sm"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.58 14.99 1 12 1 7.35 1 3.37 3.63 1.39 7.47l3.91 3.03C6.27 7.42 8.9 5.04 12 5.04z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.42 3.57l3.77 2.92c2.2-2.03 3.48-5.01 3.48-8.64z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.3 14.5c-.25-.74-.39-1.53-.39-2.35s.14-1.61.39-2.35L1.39 6.77C.5 8.56 0 10.57 0 12.7s.5 4.14 1.39 5.93l3.91-3.13z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.77-2.92c-1.05.7-2.39 1.13-4.19 1.13-3.1 0-5.73-2.38-6.7-5.46L1.39 15.87C3.37 19.71 7.35 22.3 12 23z"
                  />
                </svg>
                <span>เข้าสู่ระบบด้วย Google (สำหรับโคราชพิทยาคม)</span>
              </button>

              {/* Google Setup Guide / Domain Help */}
              <div className="mt-4 text-left">
                <button
                  type="button"
                  onClick={() => setShowDomainHelp(!showDomainHelp)}
                  className="w-full text-slate-500 hover:text-amber-400 text-[11px] font-mono flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  <span>{showDomainHelp ? "▼ ซ่อนคู่มือตั้งค่าระบบล็อกอิน" : "▶ แสดงคู่มือตั้งค่าระบบล็อกอิน Google"}</span>
                </button>

                {showDomainHelp && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="mt-3 bg-slate-900 border border-slate-800 p-4 rounded-xl text-xs space-y-2 text-slate-400 font-sans"
                  >
                    <p className="font-bold text-amber-400">📋 วิธีการตั้งค่าที่แถบ Firebase Console:</p>
                    <ol className="list-decimal list-inside space-y-1.5 text-slate-300">
                      <li>
                        เข้าสู่ <a href="https://console.firebase.google.com" target="_blank" rel="noreferrer" className="text-amber-400 underline">Firebase Console</a> ของโปรเจกต์คุณ
                      </li>
                      <li>
                        ไปที่เมนู <span className="text-white font-semibold">Authentication</span> แล้วกดเปิดใช้งาน (Enable) <span className="text-white font-semibold">Google Sign-In</span> ในส่วน Sign-in Providers
                      </li>
                      <li>
                        ไปที่แท็บ <span className="text-white font-semibold">Settings (การตั้งค่า)</span> &gt; <span className="text-white font-semibold">Authorized domains (โดเมนที่ได้รับอนุญาต)</span>
                      </li>
                      <li>
                        คลิก <span className="text-amber-400 font-semibold">Add domain</span> แล้ววางโดเมนทั้งสองนี้:
                        <div className="mt-1.5 space-y-1">
                          <div className="bg-slate-950 p-2 rounded border border-slate-800 font-mono text-[10px] select-all break-all text-amber-500 flex justify-between items-center">
                            <span>ais-dev-hakyocrr6fwz5wzgprx7en-314371862027.asia-southeast1.run.app</span>
                            <span className="text-[9px] text-slate-600 font-sans">(Dev)</span>
                          </div>
                          <div className="bg-slate-950 p-2 rounded border border-slate-800 font-mono text-[10px] select-all break-all text-amber-500 flex justify-between items-center">
                            <span>ais-pre-hakyocrr6fwz5wzgprx7en-314371862027.asia-southeast1.run.app</span>
                            <span className="text-[9px] text-slate-600 font-sans">(Shared)</span>
                          </div>
                        </div>
                      </li>
                      <li>
                        <span className="text-white font-semibold">คำแนะนำสำหรับ Iframe:</span> หากเปิดผ่าน AI Studio แนะนำให้<span className="text-amber-400">เปิดแอปในแท็บแยกใหม่</span> เพื่อให้ระบบป๊อปอัป Google ทำงานได้อย่างสมบูรณ์แบบ
                      </li>
                    </ol>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        ) : (
          /* MAIN BACKEND CONTROLS */
          <div className="flex-grow flex flex-col md:flex-row overflow-hidden bg-slate-900">
            
            {/* Sidebar Tabs Controls (Vertical on desktop) */}
            <div className="md:w-64 bg-slate-950 border-r border-slate-800/80 p-4 space-y-2 flex-shrink-0 flex md:flex-col overflow-x-auto md:overflow-x-visible">
              <div className="flex-grow space-y-2">
                <button
                  onClick={() => {
                    setActiveTab("news");
                    setEditingNews(null);
                    setEditingGallery(null);
                  }}
                  className={`w-full flex items-center justify-center md:justify-start space-x-3 px-4 py-3 rounded-xl font-display text-sm font-semibold transition-all ${
                    activeTab === "news"
                      ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/10"
                      : "text-slate-400 hover:text-white hover:bg-slate-900"
                  }`}
                >
                  <Newspaper className="h-4.5 w-4.5" />
                  <span>ข่าวประชาสัมพันธ์ ({newsList.length})</span>
                </button>
                <button
                  onClick={() => {
                    setActiveTab("gallery");
                    setEditingNews(null);
                    setEditingGallery(null);
                  }}
                  className={`w-full flex items-center justify-center md:justify-start space-x-3 px-4 py-3 rounded-xl font-display text-sm font-semibold transition-all ${
                    activeTab === "gallery"
                      ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/10"
                      : "text-slate-400 hover:text-white hover:bg-slate-900"
                  }`}
                >
                  <ImageIcon className="h-4.5 w-4.5" />
                  <span>รูปภาพกิจกรรม ({galleryList.length})</span>
                </button>
              </div>

              {/* User Profile Section (Google User or Passcode Admin) */}
              <div className="mt-auto pt-4 border-t border-slate-800 flex flex-col space-y-3">
                {user ? (
                  <div className="flex items-center space-x-3 px-2 py-1.5 bg-slate-900/40 rounded-xl border border-slate-800/50">
                    <img
                      src={user.photoURL || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"}
                      alt={user.displayName || "Admin"}
                      className="w-9 h-9 rounded-full object-cover border border-slate-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="overflow-hidden">
                      <p className="text-white text-xs font-display font-semibold truncate leading-tight">
                        {user.displayName || "ผู้ดูแลระบบ"}
                      </p>
                      <p className="text-slate-500 text-[10px] truncate">
                        {user.email || "Google Account"}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-3 px-2 py-1.5 bg-slate-900/40 rounded-xl border border-slate-800/50">
                    <div className="w-9 h-9 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                      <Lock className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="text-white text-xs font-display font-semibold leading-tight">
                        ผู้ดูแลระบบ (Passcode)
                      </p>
                      <p className="text-slate-500 text-[10px]">
                        สิทธิ์เข้าถึงชั่วคราว
                      </p>
                    </div>
                  </div>
                )}
                
                <button
                  onClick={handleLogout}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white text-xs font-semibold py-2.5 rounded-xl border border-slate-800 transition-colors cursor-pointer"
                >
                  ออกจากระบบ
                </button>
              </div>
            </div>

            {/* Core Content Area */}
            <div className="flex-grow flex flex-col md:flex-row overflow-hidden">
              
              {/* Form Input Side (left in inner split) */}
              <div className="md:w-[45%] border-b md:border-b-0 md:border-r border-slate-800 p-6 overflow-y-auto bg-slate-900/60">
                <h4 className="font-display font-bold text-white text-base mb-6 flex items-center gap-2">
                  <Plus className="h-5 w-5 text-amber-500" />
                  {activeTab === "news"
                    ? editingNews
                      ? "แก้ไขข่าวประชาสัมพันธ์"
                      : "เขียนข่าวประชาสัมพันธ์ชิ้นใหม่"
                    : editingGallery
                    ? "แก้ไขรูปภาพกิจกรรม"
                    : "เพิ่มรูปภาพกิจกรรมใหม่"}
                </h4>

                {/* Status Feeback Alert Banner */}
                {successMsg && (
                  <div className="bg-green-500/10 border border-green-500/30 text-green-400 p-3.5 rounded-xl mb-4 text-xs flex items-center gap-2 font-sans">
                    <CheckCircle className="h-4.5 w-4.5 flex-shrink-0" />
                    <span>{successMsg}</span>
                  </div>
                )}
                {errorMsg && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3.5 rounded-xl mb-4 text-xs flex items-center gap-2 font-sans">
                    <AlertCircle className="h-4.5 w-4.5 flex-shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* ACTIVE FORM: NEWS */}
                {activeTab === "news" ? (
                  <form onSubmit={handleSaveNews} className="space-y-4 text-sm font-sans">
                    <div>
                      <label className="block text-slate-400 text-xs font-semibold mb-1.5">หัวข้อข่าว *</label>
                      <input
                        type="text"
                        placeholder="เช่น โรงเรียนเปิดรับสมัครนักเรียนใหม่..."
                        value={newsForm.title}
                        onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:border-amber-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-400 text-xs font-semibold mb-1.5">หมวดหมู่ *</label>
                        <select
                          value={newsForm.category}
                          onChange={(e) => setNewsForm({ ...newsForm, category: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:border-amber-500 focus:outline-none"
                        >
                          <option value="ทั่วไป">ทั่วไป</option>
                          <option value="วิชาการ">วิชาการ</option>
                          <option value="กิจกรรม">กิจกรรม</option>
                          <option value="รางวัล">รางวัล</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-slate-400 text-xs font-semibold mb-1.5">วันที่ข่าว (ว่างเว้นจะเติมวันนี้อัตโนมัติ)</label>
                        <input
                          type="text"
                          placeholder="เช่น 04 ก.ค. 2569"
                          value={newsForm.date}
                          onChange={(e) => setNewsForm({ ...newsForm, date: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:border-amber-500 focus:outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-slate-400 text-xs font-semibold mb-1.5">ลิงก์ URL รูปภาพหน้าปก *</label>
                      <input
                        type="url"
                        placeholder="https://images.unsplash.com/..."
                        value={newsForm.imageUrl}
                        onChange={(e) => setNewsForm({ ...newsForm, imageUrl: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:border-amber-500 focus:outline-none font-mono text-xs"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-xs font-semibold mb-1.5">เนื้อหาข่าวโดยละเอียด *</label>
                      <textarea
                        rows={4}
                        placeholder="เขียนคำอธิบายรายละเอียดข่าวที่นี่..."
                        value={newsForm.content}
                        onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:border-amber-500 focus:outline-none resize-none leading-relaxed"
                        required
                      />
                    </div>
                    
                    <div className="flex gap-3 pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-grow bg-amber-500 hover:bg-amber-600 disabled:bg-slate-800 text-slate-950 font-display font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors"
                      >
                        <Save className="h-4.5 w-4.5" />
                        <span>{isSubmitting ? "กำลังบันทึก..." : "บันทึกข้อมูลข่าว"}</span>
                      </button>
                      {editingNews && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNews(null);
                            setNewsForm({ title: "", content: "", date: "", imageUrl: "", category: "ทั่วไป" });
                          }}
                          className="bg-slate-800 hover:bg-slate-700 text-white px-4 rounded-xl font-display font-medium"
                        >
                          ยกเลิก
                        </button>
                      )}
                    </div>
                  </form>
                ) : (
                  /* ACTIVE FORM: GALLERY */
                  <form onSubmit={handleSaveGallery} className="space-y-4 text-sm font-sans">
                    <div>
                      <label className="block text-slate-400 text-xs font-semibold mb-1.5">ชื่อกิจกรรม *</label>
                      <input
                        type="text"
                        placeholder="เช่น กิจกรรมพิธีไหว้ครู ประจำปี 2569..."
                        value={galleryForm.title}
                        onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:border-amber-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-xs font-semibold mb-1.5">ลิงก์ URL รูปภาพกิจกรรม *</label>
                      <input
                        type="url"
                        placeholder="https://images.unsplash.com/..."
                        value={galleryForm.imageUrl}
                        onChange={(e) => setGalleryForm({ ...galleryForm, imageUrl: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:border-amber-500 focus:outline-none font-mono text-xs"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-xs font-semibold mb-1.5">คำอธิบายภาพสั้นๆ</label>
                      <textarea
                        rows={3}
                        placeholder="เช่น บรรยากาศนักเรียนร่วมใจแต่งพาน..."
                        value={galleryForm.description}
                        onChange={(e) => setGalleryForm({ ...galleryForm, description: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:border-amber-500 focus:outline-none resize-none leading-relaxed"
                      />
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-grow bg-amber-500 hover:bg-amber-600 disabled:bg-slate-800 text-slate-950 font-display font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors"
                      >
                        <Save className="h-4.5 w-4.5" />
                        <span>{isSubmitting ? "กำลังบันทึก..." : "บันทึกภาพกิจกรรม"}</span>
                      </button>
                      {editingGallery && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingGallery(null);
                            setGalleryForm({ title: "", description: "", imageUrl: "" });
                          }}
                          className="bg-slate-800 hover:bg-slate-700 text-white px-4 rounded-xl font-display font-medium"
                        >
                          ยกเลิก
                        </button>
                      )}
                    </div>
                  </form>
                )}
              </div>

              {/* Items List Side (right in inner split) */}
              <div className="flex-grow p-6 overflow-y-auto flex flex-col h-full bg-slate-950/40">
                <h4 className="font-display font-bold text-white text-base mb-6">
                  {activeTab === "news" ? "รายการข่าวประชาสัมพันธ์ทั้งหมด" : "รายการรูปภาพกิจกรรมทั้งหมด"}
                </h4>

                <div className="space-y-4 flex-grow overflow-y-auto">
                  {activeTab === "news" ? (
                    newsList.length === 0 ? (
                      <p className="text-slate-500 text-sm font-sans italic text-center py-10">ไม่มีข่าวสารในระบบ</p>
                    ) : (
                      newsList.map((news) => (
                        <div
                          key={news.id}
                          className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl flex items-center justify-between gap-4 hover:border-slate-700 transition-colors"
                        >
                          <div className="flex items-center space-x-3.5 overflow-hidden">
                            <img
                              src={news.imageUrl}
                              alt={news.title}
                              className="w-12 h-12 object-cover rounded-lg bg-slate-800 flex-shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div className="overflow-hidden">
                              <h5 className="text-white font-display font-bold text-sm truncate">{news.title}</h5>
                              <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
                                <span className="bg-slate-900 border border-slate-800 text-amber-400 px-2 py-0.5 rounded">
                                  {news.category}
                                </span>
                                <span>{news.date}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-1 flex-shrink-0">
                            <button
                              onClick={() => handleEditNewsClick(news)}
                              className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors"
                              title="แก้ไข"
                            >
                              <Edit2 className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteNews(news.id)}
                              className="p-2 bg-slate-900 hover:bg-red-950/50 border border-slate-800 hover:border-red-900 rounded-lg text-slate-400 hover:text-red-400 transition-colors"
                              title="ลบ"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))
                    )
                  ) : (
                    galleryList.length === 0 ? (
                      <p className="text-slate-500 text-sm font-sans italic text-center py-10">ไม่มีรูปภาพกิจกรรมในระบบ</p>
                    ) : (
                      galleryList.map((item) => (
                        <div
                          key={item.id}
                          className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl flex items-center justify-between gap-4 hover:border-slate-700 transition-colors"
                        >
                          <div className="flex items-center space-x-3.5 overflow-hidden">
                            <img
                              src={item.imageUrl}
                              alt={item.title}
                              className="w-12 h-12 object-cover rounded-lg bg-slate-800 flex-shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div className="overflow-hidden">
                              <h5 className="text-white font-display font-bold text-sm truncate">{item.title}</h5>
                              <p className="text-[11px] text-slate-500 truncate mt-1">{item.description || "ไม่มีคำอธิบาย"}</p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-1 flex-shrink-0">
                            <button
                              onClick={() => handleEditGalleryClick(item)}
                              className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors"
                              title="แก้ไข"
                            >
                              <Edit2 className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteGallery(item.id)}
                              className="p-2 bg-slate-900 hover:bg-red-950/50 border border-slate-800 hover:border-red-900 rounded-lg text-slate-400 hover:text-red-400 transition-colors"
                              title="ลบ"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))
                    )
                  )}
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}
