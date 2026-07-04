import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  serverTimestamp
} from "firebase/firestore";
import { db } from "./firebase";
import { NewsItem, GalleryItem } from "./types";
import { initialNews, initialGallery } from "./initialData";

const NEWS_COLLECTION = "news";
const GALLERY_COLLECTION = "gallery";

export const getNews = async (): Promise<NewsItem[]> => {
  try {
    const q = query(collection(db, NEWS_COLLECTION), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    const items: NewsItem[] = [];
    
    querySnapshot.forEach((docSnap) => {
      const data = docSnap.data();
      items.push({
        id: docSnap.id,
        title: data.title || "",
        content: data.content || "",
        date: data.date || "",
        imageUrl: data.imageUrl || "",
        category: data.category || "",
        createdAt: data.createdAt
      });
    });

    // If empty, auto-seed and return seed items
    if (items.length === 0) {
      console.log("News database is empty. Auto-seeding initial news...");
      const seededItems: NewsItem[] = [];
      for (const item of initialNews) {
        const docRef = await addDoc(collection(db, NEWS_COLLECTION), {
          ...item,
          createdAt: serverTimestamp()
        });
        seededItems.push({
          id: docRef.id,
          ...item
        });
      }
      return seededItems;
    }

    return items;
  } catch (error) {
    console.error("Error getting news from firestore: ", error);
    // Fallback to initial data with fake IDs so the site doesn't crash on connection issues
    return initialNews.map((item, idx) => ({
      id: `fallback-news-${idx}`,
      ...item
    }));
  }
};

export const addNewsItem = async (item: Omit<NewsItem, "id">): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, NEWS_COLLECTION), {
      ...item,
      createdAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding news item: ", error);
    throw error;
  }
};

export const updateNewsItem = async (id: string, item: Partial<Omit<NewsItem, "id">>): Promise<void> => {
  try {
    const docRef = doc(db, NEWS_COLLECTION, id);
    await updateDoc(docRef, item);
  } catch (error) {
    console.error("Error updating news item: ", error);
    throw error;
  }
};

export const deleteNewsItem = async (id: string): Promise<void> => {
  try {
    const docRef = doc(db, NEWS_COLLECTION, id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error("Error deleting news item: ", error);
    throw error;
  }
};

export const getGallery = async (): Promise<GalleryItem[]> => {
  try {
    const q = query(collection(db, GALLERY_COLLECTION), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    const items: GalleryItem[] = [];

    querySnapshot.forEach((docSnap) => {
      const data = docSnap.data();
      items.push({
        id: docSnap.id,
        title: data.title || "",
        imageUrl: data.imageUrl || "",
        description: data.description || "",
        createdAt: data.createdAt
      });
    });

    // If empty, auto-seed and return seed items
    if (items.length === 0) {
      console.log("Gallery database is empty. Auto-seeding initial gallery...");
      const seededItems: GalleryItem[] = [];
      for (const item of initialGallery) {
        const docRef = await addDoc(collection(db, GALLERY_COLLECTION), {
          ...item,
          createdAt: serverTimestamp()
        });
        seededItems.push({
          id: docRef.id,
          ...item
        });
      }
      return seededItems;
    }

    return items;
  } catch (error) {
    console.error("Error getting gallery from firestore: ", error);
    return initialGallery.map((item, idx) => ({
      id: `fallback-gallery-${idx}`,
      ...item
    }));
  }
};

export const addGalleryItem = async (item: Omit<GalleryItem, "id">): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, GALLERY_COLLECTION), {
      ...item,
      createdAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding gallery item: ", error);
    throw error;
  }
};

export const updateGalleryItem = async (id: string, item: Partial<Omit<GalleryItem, "id">>): Promise<void> => {
  try {
    const docRef = doc(db, GALLERY_COLLECTION, id);
    await updateDoc(docRef, item);
  } catch (error) {
    console.error("Error updating gallery item: ", error);
    throw error;
  }
};

export const deleteGalleryItem = async (id: string): Promise<void> => {
  try {
    const docRef = doc(db, GALLERY_COLLECTION, id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error("Error deleting gallery item: ", error);
    throw error;
  }
};
