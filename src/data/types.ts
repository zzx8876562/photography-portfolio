// ==================== 核心类型 ====================

export interface Photo {
  id: number;
  src: string;
  title: string;
  category: CategorySlug;
  description?: string;
  location?: string;
  date?: string;
  camera?: string;
  lens?: string;
  settings?: string;
  tags?: string[];
  likes?: number;
  aspectRatio?: number; // 宽高比，用于瀑布流
}

export interface Gallery {
  slug: CategorySlug;
  name: string;
  nameEn: string;
  description: string;
  cover: string;
  count: number;
  featured?: boolean;
}

export type CategorySlug = "landscape" | "portrait" | "street" | "architecture" | "nature" | "blackwhite";

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  content: string;
}

export interface ServiceItem {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  serviceType: string;
}

// ==================== 工具类型 ====================

export type ViewMode = "grid" | "masonry" | "list" | "gallery3d" | "filmstrip";
export type SortMode = "newest" | "oldest" | "popular" | "title";
