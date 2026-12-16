import React, { useState, useMemo } from 'react';
import { Search, X, FileText, Bell, BookOpen, Calendar, ArrowRight } from 'lucide-react';
import { Article, Announcement, Resource, ScheduleItem } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  articles: Article[];
  announcements: Announcement[];
  resources: Resource[];
  onSelectArticle: (article: Article) => void;
  onSelectAnnouncement: (announcement: Announcement) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  articles,
  announcements,
  resources,
  onSelectArticle,
  onSelectAnnouncement
}) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query.trim()) return { articles: [], announcements: [], resources: [] };
    const q = query.toLowerCase();

    return {
      articles: articles.filter(a => 
        a.title.toLowerCase().includes(q) || 
        a.excerpt.toLowerCase().includes(q) ||
        a.categoryLabel.toLowerCase().includes(q)
      ),
      announcements: announcements.filter(a => 
        a.title.toLowerCase().includes(q) || 
        a.content.toLowerCase().includes(q) ||
        a.categoryLabel.toLowerCase().includes(q)
      ),
      resources: resources.filter(r => 
        r.title.toLowerCase().includes(q) || 
        r.subject.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)
      )
    };
  }, [query, articles, announcements, resources]);

  if (!isOpen) return null;

  const totalResults = results.articles.length + results.announcements.length + results.resources.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[80vh]">
        
        {/* Search Input Box */}
        <div className="p-4 border-b border-slate-200 flex items-center gap-3 bg-slate-50">
          <Search className="w-5 h-5 text-blue-600 shrink-0" />
          <input
            type="text"
            placeholder="Nhập từ khóa tìm kiếm (tin tức, thông báo, tài liệu, lớp học)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-sm sm:text-base text-slate-800 placeholder-slate-400 focus:outline-hidden"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-slate-600 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 text-xs font-semibold text-slate-500 hover:text-slate-800 bg-slate-200 hover:bg-slate-300 rounded-lg transition-colors"
          >
            Đóng [ESC]
          </button>
        </div>

        {/* Results Area */}
        <div className="p-4 overflow-y-auto space-y-6 flex-1 text-xs">
          {!query.trim() ? (
            <div className="py-12 text-center text-slate-400">
              <Search className="w-10 h-10 mx-auto mb-2 opacity-30 text-blue-600" />
              <p className="font-medium">Nhập từ khóa để tìm kiếm trên Cổng thông tin</p>
              <p className="text-[11px] mt-1 text-slate-400">Ví dụ: STEM, Khai giảng, Tuyển sinh, Toán lớp 1, Lịch tuần</p>
            </div>
          ) : totalResults === 0 ? (
            <div className="py-12 text-center text-slate-500">
              <p className="font-semibold text-slate-700">Không tìm thấy kết quả phù hợp với "{query}"</p>
              <p className="text-[11px] text-slate-400 mt-1">Vui lòng thử lại với từ khóa ngắn gọn hơn.</p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Tìm thấy {totalResults} kết quả
              </div>

              {/* Articles Results */}
              {results.articles.length > 0 && (
                <div className="space-y-2">
                  <p className="font-bold text-blue-900 flex items-center gap-1.5 border-b border-slate-100 pb-1">
                    <FileText className="w-3.5 h-3.5 text-blue-600" />
                    <span>Tin tức & Hoạt động ({results.articles.length})</span>
                  </p>
                  <div className="space-y-1.5">
                    {results.articles.map((art) => (
                      <button
                        key={art.id}
                        onClick={() => {
                          onSelectArticle(art);
                          onClose();
                        }}
                        className="w-full text-left p-2.5 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-between group"
                      >
                        <div>
                          <div className="text-[10px] text-slate-400 font-medium">
                            {art.categoryLabel} · {art.publishedAt}
                          </div>
                          <p className="font-bold text-slate-800 group-hover:text-blue-700 transition-colors line-clamp-1">
                            {art.title}
                          </p>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-600 shrink-0 ml-2" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Announcements Results */}
              {results.announcements.length > 0 && (
                <div className="space-y-2">
                  <p className="font-bold text-red-800 flex items-center gap-1.5 border-b border-slate-100 pb-1">
                    <Bell className="w-3.5 h-3.5 text-red-600" />
                    <span>Văn bản & Thông báo ({results.announcements.length})</span>
                  </p>
                  <div className="space-y-1.5">
                    {results.announcements.map((ann) => (
                      <button
                        key={ann.id}
                        onClick={() => {
                          onSelectAnnouncement(ann);
                          onClose();
                        }}
                        className="w-full text-left p-2.5 rounded-lg hover:bg-red-50 transition-colors flex items-center justify-between group"
                      >
                        <div>
                          <div className="text-[10px] text-slate-400 font-medium">
                            {ann.categoryLabel} · {ann.publishedAt}
                          </div>
                          <p className="font-bold text-slate-800 group-hover:text-red-700 transition-colors line-clamp-1">
                            {ann.title}
                          </p>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-red-600 shrink-0 ml-2" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Resources Results */}
              {results.resources.length > 0 && (
                <div className="space-y-2">
                  <p className="font-bold text-emerald-800 flex items-center gap-1.5 border-b border-slate-100 pb-1">
                    <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Tài nguyên học liệu ({results.resources.length})</span>
                  </p>
                  <div className="space-y-1.5">
                    {results.resources.map((res) => (
                      <div
                        key={res.id}
                        className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between"
                      >
                        <div>
                          <div className="text-[10px] text-slate-400 font-medium">
                            Khối {res.grade} · Môn {res.subject} · {res.format}
                          </div>
                          <p className="font-bold text-slate-800 line-clamp-1">
                            {res.title}
                          </p>
                        </div>
                        <span className="text-[10px] font-mono text-slate-500 shrink-0 ml-2">
                          {res.fileSize}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-100 border-t border-slate-200 text-center text-[11px] text-slate-500">
          Cổng thông tin điện tử Trường Tiểu học số 1 Bình Sơn
        </div>

      </div>
    </div>
  );
};
