import { useState, useMemo, Suspense, lazy } from "react";
import { motion } from "framer-motion";
import ImageGrid from "../components/ImageGrid";
import Lightbox3D from "../components/Lightbox3D";
import SectionHeader from "../components/SectionHeader";
import { photos, galleries } from "../data/photos";
import { searchPhotos, sortPhotos } from "../utils/helpers";
import { CategorySlug, SortMode, ViewMode } from "../data/types";

const Gallery3D = lazy(() => import("../components/Gallery3D"));
const FilmStrip3D = lazy(() => import("../components/FilmStrip3D"));

type FilterType = "all" | CategorySlug;

export default function Gallery() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [sort, setSort] = useState<SortMode>("newest");
  const [view, setView] = useState<ViewMode>("grid");
  const [search, setSearch] = useState("");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    let result = photos;

    // Category filter
    if (filter !== "all") {
      result = result.filter((p) => p.category === filter);
    }

    // Search filter
    if (search.trim()) {
      const searchResults = searchPhotos(search);
      const searchIds = new Set(searchResults.map((p) => p.id));
      result = result.filter((p) => searchIds.has(p.id));
    }

    // Sort
    result = sortPhotos(result, sort);

    return result;
  }, [filter, sort, search]);

  const getGridColumns = () => {
    if (view === "list") return 1;
    if (view === "masonry") return 2;
    if (view === "grid") return 3;
    return 3;
  };

  const filters: { label: string; value: FilterType }[] = [
    { label: "全部", value: "all" },
    ...galleries.map((g) => ({ label: g.name, value: g.slug })),
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <SectionHeader
          eyebrow="Portfolio"
          title="全部"
          titleHighlight="作品"
          subtitle={`共 ${filteredPhotos.length} 张作品`}
        >
          {/* Search bar */}
          <div className="mt-6 relative">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <input
              type="text"
              placeholder="搜索作品名称、地点、标签..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-[#141414] border border-white/5 rounded-xl text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#E8DCC4]/30 transition-colors"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </SectionHeader>

        {/* Controls */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-4 py-1.5 rounded-full text-xs tracking-wide transition-all duration-300 ${
                  filter === f.value
                    ? "bg-[#E8DCC4] text-[#0A0A0A]"
                    : "bg-white/5 text-white/40 hover:text-white/60 hover:bg-white/10"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Sort & View */}
          <div className="flex items-center gap-3">
            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortMode)}
              className="bg-[#141414] border border-white/5 rounded-lg px-3 py-2 text-xs text-white/50 focus:outline-none focus:border-[#E8DCC4]/30 cursor-pointer appearance-none"
            >
              <option value="newest">最新优先</option>
              <option value="oldest">最早优先</option>
              <option value="popular">最受欢迎</option>
              <option value="title">按名称</option>
            </select>

            {/* View mode */}
            <div className="flex items-center bg-[#141414] border border-white/5 rounded-lg overflow-hidden">
              {[
                { value: "grid" as ViewMode, icon: "grid", label: "网格" },
                { value: "masonry" as ViewMode, icon: "masonry", label: "瀑布" },
                { value: "list" as ViewMode, icon: "list", label: "列表" },
                { value: "gallery3d" as ViewMode, icon: "3d", label: "3D" },
                { value: "filmstrip" as ViewMode, icon: "film", label: "胶片" },
              ].map((mode) => (
                <button
                  key={mode.value}
                  onClick={() => setView(mode.value)}
                  className={`p-2 transition-colors ${
                    view === mode.value
                      ? "bg-[#E8DCC4]/10 text-[#E8DCC4]"
                      : "text-white/30 hover:text-white/60"
                  }`}
                  title={mode.label}
                >
                  {mode.icon === "grid" && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
                      <rect x="1" y="1" width="6" height="6" rx="1" />
                      <rect x="9" y="1" width="6" height="6" rx="1" />
                      <rect x="1" y="9" width="6" height="6" rx="1" />
                      <rect x="9" y="9" width="6" height="6" rx="1" />
                    </svg>
                  )}
                  {mode.icon === "masonry" && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
                      <rect x="1" y="1" width="4" height="8" rx="1" />
                      <rect x="7" y="1" width="4" height="5" rx="1" />
                      <rect x="13" y="1" width="2" height="8" rx="0.5" />
                      <rect x="1" y="11" width="4" height="4" rx="1" />
                      <rect x="7" y="8" width="4" height="7" rx="1" />
                      <rect x="13" y="11" width="2" height="4" rx="0.5" />
                    </svg>
                  )}
                  {mode.icon === "list" && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
                      <rect x="1" y="1" width="14" height="3" rx="1" />
                      <rect x="1" y="6" width="14" height="3" rx="1" />
                      <rect x="1" y="11" width="14" height="3" rx="1" />
                    </svg>
                  )}
                  {mode.icon === "3d" && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
                    </svg>
                  )}
                  {mode.icon === "film" && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-2.625 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-1.5A1.125 1.125 0 0118 18.375M20.625 4.5H3.375m17.25 0c.621 0 1.125.504 1.125 1.125M20.625 4.5h-1.5C18.504 4.5 18 5.004 18 5.625m3.75 0v1.5c0 .621-.504 1.125-1.125 1.125M3.375 4.5c-.621 0-1.125.504-1.125 1.125M3.375 4.5h1.5C5.496 4.5 6 5.004 6 5.625m-2.625 0v1.5c0 .621.504 1.125 1.125 1.125m0 0h1.5m-1.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m1.5 0h1.5M9 4.5v15M15 4.5v15" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Photo Grid / 3D Gallery */}
        {filteredPhotos.length > 0 ? (
          view === "gallery3d" ? (
            <Suspense fallback={
              <div className="flex items-center justify-center h-[500px]">
                <div className="text-white/30 text-sm">加载 3D 画廊中...</div>
              </div>
            }>
              <Gallery3D photos={filteredPhotos} onPhotoClick={setLightboxIdx} />
            </Suspense>
          ) : view === "filmstrip" ? (
            <Suspense fallback={
              <div className="flex items-center justify-center h-[500px]">
                <div className="text-white/30 text-sm">加载胶片画廊中...</div>
              </div>
            }>
              <FilmStrip3D photos={filteredPhotos} onPhotoClick={setLightboxIdx} />
            </Suspense>
          ) : (
            <ImageGrid
              photos={filteredPhotos}
              onPhotoClick={setLightboxIdx}
              columns={getGridColumns()}
            />
          )
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-4xl mb-4 opacity-30">📷</div>
            <p className="text-white/30 text-sm">没有找到匹配的作品</p>
            <button
              onClick={() => { setFilter("all"); setSearch(""); }}
              className="mt-4 text-[#E8DCC4] text-sm hover:text-[#E8DCC4]/80 transition-colors"
            >
              清除筛选
            </button>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
        {lightboxIdx !== null && (
        <Lightbox3D
          photos={filteredPhotos}
          currentIdx={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onNavigate={setLightboxIdx}
        />
      )}
    </div>
  );
}
