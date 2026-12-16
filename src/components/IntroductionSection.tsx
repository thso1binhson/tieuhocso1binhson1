import React from 'react';
import { 
  Award, 
  Target, 
  Heart, 
  Compass, 
  CheckCircle2, 
  ArrowRight,
  Shield,
  Sparkles
} from 'lucide-react';
import { SCHOOL_INFO } from '../data/initialData';
import { PageView } from '../types';

interface IntroductionSectionProps {
  onNavigate: (page: PageView) => void;
}

export const IntroductionSection: React.FC<IntroductionSectionProps> = ({ onNavigate }) => {
  return (
    <section className="py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>VỀ CHÚNG TÔI</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Giới thiệu {SCHOOL_INFO.name}
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Ngôi trường thân thiện, giàu truyền thống hiếu học, nơi đặt nền móng vững chắc cho nhân cách và tương lai của các thế hệ mầm non quê hương Bình Sơn.
          </p>
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          
          {/* Pillar 1: Sứ mệnh */}
          <div className="p-6 rounded-2xl bg-gradient-to-b from-blue-50/70 to-white border border-blue-100 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-4 shadow-xs">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Sứ Mệnh Giáo Dục</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Xây dựng môi trường giáo dục tiểu học lành mạnh, dân chủ, kỷ cương; giúp học sinh hình thành và phát triển những phẩm chất, năng lực cốt lõi, biết yêu thương, sáng tạo và tự tin hòa nhập.
            </p>
          </div>

          {/* Pillar 2: Tầm nhìn */}
          <div className="p-6 rounded-2xl bg-gradient-to-b from-emerald-50/70 to-white border border-emerald-100 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-4 shadow-xs">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Tầm Nhìn Chiến Lược</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Phấn đấu duy trì và nâng cao chất lượng Trường Chuẩn Quốc gia, trở thành trung tâm giáo dục tiểu học chất lượng cao, đi đầu trong chuyển đổi số và đổi mới phương pháp dạy học của địa phương.
            </p>
          </div>

          {/* Pillar 3: Giá trị cốt lõi */}
          <div className="p-6 rounded-2xl bg-gradient-to-b from-amber-50/70 to-white border border-amber-100 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center mb-4 shadow-xs">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Giá Trị Cốt Lõi</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
              "KỶ CƯƠNG - TÌNH THƯƠNG - TRÁCH NHIỆM - SÁNG TẠO"
            </p>
            <p className="text-slate-500 text-xs mt-1 leading-relaxed">
              Lấy học sinh làm trung tâm, mỗi ngày đến trường là một ngày vui và bổ ích.
            </p>
          </div>

        </div>

        {/* Highlight Feature Box: Truyền thống & Môi trường */}
        <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <h4 className="text-base sm:text-lg font-bold text-slate-900">
              Đội ngũ nhà giáo tận tụy và cơ sở vật chất không ngừng hoàn thiện
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% giáo viên đạt chuẩn đào tạo theo Luật Giáo dục mới.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Phòng học thoáng mát, trang bị máy chiếu và kết nối Internet.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Thư viện thân thiện đạt chuẩn với hàng nghìn đầu sách thiếu nhi.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Khuôn viên xanh - sạch - đẹp - an toàn cho học sinh vận động.</span>
              </div>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-3">
            <button
              onClick={() => onNavigate('gioi-thieu')}
              className="px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Xem chi tiết lịch sử trường</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
