export interface NewsItem {
  id: string;
  title: string;
  content: string;
  date: string;
  imageUrl: string;
  category: string;
  createdAt?: any;
}

export interface GalleryItem {
  id: string;
  title: string;
  imageUrl: string;
  description: string;
  createdAt?: any;
}
