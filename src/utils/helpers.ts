import { Photo, CategorySlug, SortMode } from "../data/types";
import { photos } from "../data/photos";

/**
 * 根据分类获取照片
 */
export function getPhotosByCategory(category: CategorySlug): Photo[] {
  return photos.filter((p) => p.category === category);
}

/**
 * 根据关键词搜索照片（搜索标题、描述、标签、位置）
 */
export function searchPhotos(keyword: string): Photo[] {
  const kw = keyword.toLowerCase().trim();
  if (!kw) return photos;
  return photos.filter(
    (p) =>
      p.title.toLowerCase().includes(kw) ||
      p.description?.toLowerCase().includes(kw) ||
      p.location?.toLowerCase().includes(kw) ||
      p.tags?.some((t) => t.toLowerCase().includes(kw))
  );
}

/**
 * 根据标签获取相关照片
 */
export function getPhotosByTag(tag: string): Photo[] {
  return photos.filter((p) => p.tags?.includes(tag));
}

/**
 * 获取所有标签
 */
export function getAllTags(): string[] {
  const tagSet = new Set<string>();
  photos.forEach((p) => p.tags?.forEach((t) => tagSet.add(t)));
  return Array.from(tagSet).sort();
}

/**
 * 对照片排序
 */
export function sortPhotos(photoList: Photo[], mode: SortMode): Photo[] {
  const sorted = [...photoList];
  switch (mode) {
    case "newest":
      return sorted.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    case "oldest":
      return sorted.sort((a, b) => (a.date || "").localeCompare(b.date || ""));
    case "popular":
      return sorted.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    case "title":
      return sorted.sort((a, b) => a.title.localeCompare(b.title, "zh-CN"));
    default:
      return sorted;
  }
}

/**
 * 获取随机精选照片
 */
export function getRandomFeatured(count: number = 6): Photo[] {
  const shuffled = [...photos].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

/**
 * 获取单张照片详情
 */
export function getPhotoById(id: number): Photo | undefined {
  return photos.find((p) => p.id === id);
}

/**
 * 格式化日期
 */
export function formatDate(dateStr?: string): string {
  if (!dateStr) return "未知";
  const d = new Date(dateStr);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

/**
 * 生成 Unsplash 缩略图 URL
 */
export function getThumbnailUrl(src: string, width: number = 400): string {
  return src.replace(/w=\d+/, `w=${width}`);
}
