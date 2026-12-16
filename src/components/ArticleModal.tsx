import React, { useState } from 'react';
import { 
  X, 
  Calendar, 
  User, 
  Eye, 
  Printer, 
  Share2, 
  Bookmark, 
  Check, 
  ArrowLeft,
  BookOpen
} from 'lucide-react';
import { Article } from '../types';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'huge'>('normal');
  const [copied, setCopied] = useState(false);

  if (!article) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const fontSizeClass = {
    normal: 'text-sm sm:text-base leading-relaxed',
    large: 'text-base sm:text-lg leading-loose',
    huge: 'text-lg sm:text-xl leading-loose',
  }[fontSize];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8 flex flex-col max-h-[90vh]">
        
        {/* Top Control Bar (no-print) */}
        <div className="p-3 sm:p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3 no-print">
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại</span>
          </button>

          <div className="flex items-center gap-2">
            {/* Font size selector */}
            <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-0.5 text-xs">
              <span className="px-1.5 text-slate-400 font-bold">Cỡ chữ:</span>
              <button
                onClick={() => setFontSize('normal')}
                className={`px-2 py-0.5 rounded font-bold ${fontSize === 'normal' ? 'bg-blue-800 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                A
              </button>
              <button
                onClick={() => setFontSize('large')}
                className={`px-2 py-0.5 rounded font-bold ${fontSize === 'large' ? 'bg-blue-800 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                A+
              </button>
              <button
                onClick={() => setFontSize('huge')}
                className={`px-2 py-0.5 rounded font-bold ${fontSize === 'huge' ? 'bg-blue-800 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                A++
              </button>
            </div>

            {/* Print Button */}
            <button
              onClick={handlePrint}
              className="p-1.5 text-slate-600 hover:text-blue-800 hover:bg-slate-200 rounded-lg transition-colors"
              title="In bài viết"
            >
              <Printer className="w-4 h-4" />
            </button>

            {/* Share link */}
            <button
              onClick={handleShare}
              className="p-1.5 text-slate-600 hover:text-blue-800 hover:bg-slate-200 rounded-lg transition-colors flex items-center gap-1 text-xs"
              title="Sao chép liên kết bài viết"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          
          {/* Metadata */}
          <div>
            <div className="flex items-center gap-2 text-xs text-blue-800 font-semibold mb-2">
              <span>{article.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1 text-slate-500">
                <Calendar className="w-3.5 h-3.5" />
                {article.publishedAt}
              </span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1 text-slate-500">
                <Eye className="w-3.5 h-3.5" />
                {article.views} lượt đọc
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 leading-tight">
              {article.title}
            </h1>

            <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 italic leading-relaxed">
              {article.excerpt}
            </div>
          </div>

          {/* Article Image Container */}
          {article.imageUrl ? (
            <div className="w-full rounded-xl overflow-hidden border border-slate-200 shadow-xs">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="w-full max-h-96 object-cover"
              />
              <p className="p-2.5 bg-slate-100 text-[11px] text-slate-500 italic text-center border-t border-slate-200">
                Hình ảnh hoạt động thực tế tại Trường Tiểu học số 1 Bình Sơn
              </p>
            </div>
          ) : (
            <div className="w-full h-56 sm:h-72 rounded-xl bg-gradient-to-tr from-blue-900 via-indigo-900 to-blue-800 flex items-center justify-center text-white relative overflow-hidden shadow-inner">
              <div className="text-center p-6 space-y-2">
                <div className="w-16 h-16 mx-auto rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center text-amber-300">
                  <BookOpen className="w-8 h-8" />
                </div>
                <p className="text-sm font-bold text-amber-200 uppercase tracking-wider">
                  Trường Tiểu học số 1 Bình Sơn
                </p>
                <p className="text-xs text-slate-300 max-w-md">
                  Ảnh tư liệu hoạt động giáo dục nhà trường
                </p>
              </div>
            </div>
          )}

          {/* Body Prose */}
          <div className={`text-slate-800 font-sans space-y-4 ${fontSizeClass}`}>
            {article.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="text-justify leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Author Signature */}
          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
            <div>
              <p className="font-bold text-slate-800">Tác giả: {article.author}</p>
              <p className="text-[11px]">Trường Tiểu học số 1 Bình Sơn</p>
            </div>
            <div className="text-slate-400 text-[11px]">
              Đăng tải ngày: {article.publishedAt}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
