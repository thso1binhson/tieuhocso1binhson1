import React, { useState } from 'react';
import { 
  Image as ImageIcon, 
  Video, 
  Play, 
  ChevronRight, 
  Sparkles,
  Camera,
  Layers
} from 'lucide-react';
import { MediaItem, PageView } from '../types';

interface MediaGallerySectionProps {
  media: MediaItem[];
  onNavigate: (page: PageView) => void;
  onPreviewMedia: (item: MediaItem) => void;
}

export const MediaGallerySection: React.FC<MediaGallerySectionProps> = ({
  media,
  onNavigate,
  onPreviewMedia
}) => {
  const [filterType, setFilterType] = useState<'all' | 'photo' | 'video'>('all');

  const filtered = filterType === 'all' 
    ? media 
    : media.filter(m => m.type === filterType);

  return (
    <section className="py-12 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-100/60 px-3 py-1 rounded-full mb-1">
              <Camera className="w-3.5 h-3.5" />
              <span>KHOẢNH KHẮC TUỔI THƠ</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Thư Viện Đa Phương Tiện
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Lưu giữ hình ảnh các hoạt động học tập, rèn luyện và sinh hoạt ngoại khóa của nhà trường.
            </p>
          </div>

          {/* Filter Type */}
          <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                filterType === 'all' ? 'bg-blue-800 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tất cả
            </button>
            <button
              onClick={() => setFilterType('photo')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                filterType === 'photo' ? 'bg-blue-800 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Hình ảnh
            </button>
            <button
              onClick={() => setFilterType('video')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                filterType === 'video' ? 'bg-blue-800 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Video hoạt động
            </button>
          </div>
        </div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => onPreviewMedia(item)}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-blue-400 transition-all group cursor-pointer flex flex-col justify-between"
            >
              {/* Media Thumbnail Container with CSS Mesh or Image */}
              <div className="h-44 w-full bg-slate-900 relative flex items-center justify-center text-white overflow-hidden">
                {item.thumbnail ? (
                  <>
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors" />
                  </>
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-blue-900 via-indigo-800 to-slate-900 flex items-center justify-center">
                    <div className="relative z-10 w-12 h-12 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center text-amber-300 group-hover:scale-110 transition-transform">
                      <ImageIcon className="w-6 h-6" />
                    </div>
                  </div>
                )}

                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-12 h-12 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 ml-0.5 fill-current" />
                    </div>
                  </div>
                )}

                {/* Badge Indicator */}
                <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs text-[10px] font-bold text-white z-10">
                  {item.type === 'video' ? item.duration : `${item.count} ảnh`}
                </div>
              </div>

              {/* Caption */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-1">
                    <span className="font-semibold text-blue-700">{item.album}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.date}</span>
                  </div>

                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                </div>

                <p className="text-[11px] text-slate-500 line-clamp-2 mt-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View all */}
        <div className="text-center">
          <button
            onClick={() => onNavigate('thu-vien')}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer"
          >
            <span>Xem toàn bộ Thư viện ảnh & video</span>
            <ChevronRight className="w-4 h-4 text-blue-700" />
          </button>
        </div>

      </div>
    </section>
  );
};
