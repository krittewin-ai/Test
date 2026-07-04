import { useState, useEffect, useCallback } from "react";
import { getNews, getGallery } from "./dbService";
import { NewsItem, GalleryItem } from "./types";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import NewsSection from "./components/NewsSection";
import GallerySection from "./components/GallerySection";
import Footer from "./components/Footer";
import AdminModal from "./components/AdminModal";
import { motion } from "motion/react";

export default function App() {
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [galleryList, setGalleryList] = useState<GalleryItem[]>([]);
  const [isLoadingNews, setIsLoadingNews] = useState(true);
  const [isLoadingGallery, setIsLoadingGallery] = useState(true);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Fetch real-time data from Firestore
  const loadData = useCallback(async () => {
    setIsLoadingNews(true);
    setIsLoadingGallery(true);
    try {
      const [newsData, galleryData] = await Promise.all([
        getNews(),
        getGallery()
      ]);
      setNewsList(newsData);
      setGalleryList(galleryData);
    } catch (error) {
      console.error("Error fetching Firestore collections: ", error);
    } finally {
      setIsLoadingNews(false);
      setIsLoadingGallery(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Navigation Header bar */}
      <Navbar onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* Main Single-Page Sections (Ordered top to bottom) */}
      <main>
        {/* 1. Hero Welcome Banner section */}
        <Hero />

        {/* 2. Vision and About Us section */}
        <AboutUs />

        {/* 3. Real-time PR News & Articles Section */}
        <NewsSection newsList={newsList} isLoading={isLoadingNews} />

        {/* 4. Interactive Activity Gallery Photo Grid Section */}
        <GallerySection galleryList={galleryList} isLoading={isLoadingGallery} />
      </main>

      {/* 5. Footer with Address, Phone, Socials, and Interactive Maps */}
      <Footer />

      {/* Behind the scenes Admin Dashboard Modal */}
      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        newsList={newsList}
        galleryList={galleryList}
        onDataChanged={loadData}
      />
    </div>
  );
}
