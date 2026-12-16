import React from 'react';
import { 
  Award, 
  BookOpen, 
  Users, 
  ArrowRight, 
  Heart, 
  CheckCircle, 
  ChevronRight,
  Sparkles,
  GraduationCap
} from 'lucide-react';
import { SCHOOL_INFO, SCHOOL_IMAGES } from '../data/initialData';
import { PageView } from '../types';

interface HeroBannerProps {
  onNavigate: (page: PageView) => void;
  onExploreClick: () => void;
  onLatestNewsClick: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onNavigate,
  onExploreClick,
  onLatestNewsClick
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white">
      {/* Background Campus Panorama with measured dark overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={SCHOOL_IMAGES.campusAssembly}
          alt="Khuôn viên Trường Tiểu học số 1 Bình Sơn"
          className="w-full h-full object-cover object-center opacity-25 filter blur-[1px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-900/90 to-indigo-950/85" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Welcome & Mission (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-800/80 border border-amber-400/40 text-amber-300 text-xs font-semibold backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>CỔNG THÔNG TIN ĐIỆN TỬ CHÍNH THỨC</span>
            </div>

            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Ươm mầm tri thức, <br />
                <span className="text-amber-300">Lễ phép - Chăm ngoan - Học giỏi</span>
              </h2>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl font-normal">
                Chào mừng Quý phụ huynh, thầy cô và các em học sinh đến với Trường Tiểu học số 1 Bình Sơn. Chúng tôi kiến tạo môi trường học tập hạnh phúc: "Trường khang trang, lớp thân thiện - Thầy mẫu mực, trò chăm ngoan", nơi mỗi học sinh được yêu thương và phát triển toàn diện.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onExploreClick}
                className="px-5 py-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-sm flex items-center gap-2 shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer transform hover:-translate-y-0.5"
              >
                <span>Giới thiệu nhà trường</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onLatestNewsClick}
                className="px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm flex items-center gap-2 backdrop-blur-xs transition-all duration-200 cursor-pointer"
              >
                <span>Xem tin tức mới</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-6 border-t border-blue-700/60 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <p className="text-2xl lg:text-3xl font-extrabold text-amber-300 font-mono tabular-nums">
                  {SCHOOL_INFO.stats.students}
                </p>
                <p className="text-xs text-blue-200 mt-0.5">Học sinh toàn trường</p>
              </div>
              <div>
                <p className="text-2xl lg:text-3xl font-extrabold text-white font-mono tabular-nums">
                  {SCHOOL_INFO.stats.classes}
                </p>
                <p className="text-xs text-blue-200 mt-0.5">Lớp học từ Khối 1 - 5</p>
              </div>
              <div>
                <p className="text-2xl lg:text-3xl font-extrabold text-emerald-300 font-mono tabular-nums">
                  {SCHOOL_INFO.stats.teachers}
                </p>
                <p className="text-xs text-blue-200 mt-0.5">Cán bộ, giáo viên</p>
              </div>
              <div>
                <p className="text-2xl lg:text-3xl font-extrabold text-amber-300 font-mono tabular-nums">
                  {SCHOOL_INFO.stats.standardRate}
                </p>
                <p className="text-xs text-blue-200 mt-0.5">Đạt chuẩn sư phạm</p>
              </div>
            </div>
          </div>

          {/* Right Column: 5 Điều Bác Hồ Dạy & Visual Showcase Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="bg-white/95 text-slate-900 rounded-2xl p-6 sm:p-7 shadow-2xl border border-white/30 backdrop-blur-md relative overflow-hidden">
              {/* Header inside card */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-xs shadow-xs">
                    ★
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-red-700 uppercase tracking-wide">
                      5 Điều Bác Hồ Dạy
                    </h3>
                    <p className="text-[11px] text-slate-500">Dành cho Thiếu niên & Nhi đồng</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-blue-800 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  Kim chỉ nam
                </span>
              </div>

              {/* 5 Rules list */}
              <div className="space-y-2.5 text-xs text-slate-700">
                <div className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-100 hover:bg-blue-50/50 transition-colors">
                  <span className="font-bold text-red-600 shrink-0 text-sm">1.</span>
                  <span className="font-semibold text-slate-800">Yêu Tổ quốc, yêu đồng bào.</span>
                </div>
                <div className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-100 hover:bg-blue-50/50 transition-colors">
                  <span className="font-bold text-red-600 shrink-0 text-sm">2.</span>
                  <span className="font-semibold text-slate-800">Học tập tốt, lao động tốt.</span>
                </div>
                <div className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-100 hover:bg-blue-50/50 transition-colors">
                  <span className="font-bold text-red-600 shrink-0 text-sm">3.</span>
                  <span className="font-semibold text-slate-800">Đoàn kết tốt, kỷ luật tốt.</span>
                </div>
                <div className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-100 hover:bg-blue-50/50 transition-colors">
                  <span className="font-bold text-red-600 shrink-0 text-sm">4.</span>
                  <span className="font-semibold text-slate-800">Giữ gìn vệ sinh thật tốt.</span>
                </div>
                <div className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-100 hover:bg-blue-50/50 transition-colors">
                  <span className="font-bold text-red-600 shrink-0 text-sm">5.</span>
                  <span className="font-semibold text-slate-800">Khiêm tốn, thật thà, dũng cảm.</span>
                </div>
              </div>

              {/* Interactive prompt to read overview */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">Trường khang trang, lớp thân thiện</span>
                <button
                  onClick={() => onNavigate('gioi-thieu')}
                  className="font-bold text-blue-700 hover:text-blue-900 inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Tìm hiểu thêm</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
