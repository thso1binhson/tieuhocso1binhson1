import React, { useState } from 'react';
import { 
  Eye, 
  Calendar, 
  User, 
  ArrowRight, 
  Sparkles, 
  ChevronRight,
  BookOpen,
  Award,
  Layers,
  Image as ImageIcon
} from 'lucide-react';
import { Article, PageView } from '../types';

interface NewsSectionProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  onNavigate: (page: PageView) => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({
  articles,
  onSelectArticle,
  onNavigate
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Tất cả tin tức' },
    { id: 'tin-nha-truong', label: 'Tin nhà trường' },
    { id: 'chuyen-mon', label: 'Hoạt động chuyên môn' },
    { id: 'trai-nghiem', label: 'Hoạt động trải nghiệm' },
    { id: 'hoat-dong-doi', label: 'Phong trào Đội' },
  ];

  const filteredArticles = selectedCategory === 'all' 
    ? articles.filter(a => a.status === 'published')
    : articles.filter(a => a.status === 'published' && a.category === selectedCategory);

  const featuredArticle = filteredArticles.find(a => a.isFeatured) || filteredArticles[0];
  const secondaryArticles = filteredArticles.filter(a => a.id !== featuredArticle?.id).slice(0, 4);

  return (
    <section className="py-12 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header & Category Filter Buttons */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-100/60 px-3 py-1 rounded-full mb-1">
              <Layers className="w-3.5 h-3.5" />
              <span>BẢN TIN GIÁO DỤC</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Tin tức & Sự kiện mới nhất
            </h2>
          </div>

          {/* Interactive filter tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-xl overflow-x-auto max-w-full">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-blue-800 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Tier News Grid (Lead Story + Secondary Cards) */}
        {featuredArticle ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
            
            {/* Lead Story (7 cols) */}
            <div 
              onClick={() => onSelectArticle(featuredArticle)}
              className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 group cursor-pointer flex flex-col"
            >
              {/* Visual Frame with Real Photo */}
              <div className="h-64 sm:h-72 w-full relative overflow-hidden bg-slate-900 flex items-center justify-center">
                {featuredArticle.imageUrl ? (
                  <>
                    <img
                      src={featuredArticle.imageUrl}
                      alt={featuredArticle.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4">
                      <span className="inline-block px-2.5 py-0.5 rounded bg-blue-700/90 text-white text-[11px] font-bold uppercase tracking-wider mb-1">
                        Tiêu điểm
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="h-full w-full bg-gradient-to-tr from-blue-900 via-indigo-900 to-blue-700 flex items-center justify-center p-6 text-white text-center">
                    <div className="space-y-2">
                      <div className="w-14 h-14 mx-auto rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center text-amber-300">
                        <BookOpen className="w-7 h-7" />
                      </div>
                      <span className="text-xs uppercase tracking-wider text-amber-300 font-bold block">
                        Tiêu điểm trường học
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Story Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Zero-Pill Unboxed Metadata with Typographic Separator */}
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-blue-700">{featuredArticle.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {featuredArticle.publishedAt}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {featuredArticle.views} lượt xem
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-2 mb-3">
                    {featuredArticle.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm line-clamp-3 leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    <span>Tác giả: {featuredArticle.author}</span>
                  </span>
                  <span className="text-xs font-bold text-blue-700 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    <span>Đọc bài viết</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>

            {/* Secondary Stories (5 cols - 4 stacked cards with thumbnails) */}
            <div className="lg:col-span-5 flex flex-col gap-3.5">
              {secondaryArticles.map((article) => (
                <div
                  key={article.id}
                  onClick={() => onSelectArticle(article)}
                  className="bg-white p-3.5 rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-xs transition-all group cursor-pointer flex gap-3 items-start"
                >
                  {/* Small Thumbnail */}
                  {article.imageUrl ? (
                    <div className="w-24 h-20 rounded-lg overflow-hidden shrink-0 bg-slate-100 relative">
                      <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ) : (
                    <div className="w-20 h-20 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                      <BookOpen className="w-6 h-6" />
                    </div>
                  )}

                  {/* Text Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-1">
                      <span className="font-semibold text-blue-700">{article.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedAt}</span>
                    </div>

                    <h4 className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-blue-700 transition-colors line-clamp-2 leading-snug">
                      {article.title}
                    </h4>

                    <p className="text-[11px] text-slate-500 line-clamp-1 mt-1 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        ) : (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">
            Hiện chưa có bài viết nào trong chuyên mục này.
          </div>
        )}

        {/* View All Button */}
        <div className="text-center pt-2">
          <button
            onClick={() => onNavigate('tin-tuc')}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer"
          >
            <span>Xem tất cả tin tức & sự kiện</span>
            <ChevronRight className="w-4 h-4 text-blue-700" />
          </button>
        </div>

      </div>
    </section>
  );
};
