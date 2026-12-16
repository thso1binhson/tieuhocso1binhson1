import React from 'react';
import { 
  Trophy, 
  Medal, 
  Award, 
  Star, 
  Sparkles, 
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { Achievement, PageView } from '../types';

interface AchievementsSectionProps {
  achievements: Achievement[];
  onNavigate: (page: PageView) => void;
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({
  achievements,
  onNavigate
}) => {
  return (
    <section className="py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full">
            <Trophy className="w-3.5 h-3.5 text-amber-600" />
            <span>DANH HIỆU THI ĐUA & KHEN THƯỞNG</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Thành Tích Nổi Bật của Thầy và Trò
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Kết quả của tinh thần đoàn kết, nỗ lực không ngừng trong công tác dạy tốt - học tốt của tập thể sư phạm nhà trường.
          </p>
        </div>

        {/* 4 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {achievements.map((item) => (
            <div
              key={item.id}
              className="bg-gradient-to-b from-amber-50/40 via-white to-white rounded-2xl border border-amber-200/70 p-5 shadow-xs hover:shadow-md hover:border-amber-400 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center mb-4 shadow-xs">
                  <Award className="w-6 h-6" />
                </div>

                <div className="flex items-center gap-2 text-xs text-amber-800 font-semibold mb-2">
                  <span>{item.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{item.year}</span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 mb-2 leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-amber-100 flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Đã được công nhận & khen thưởng</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => onNavigate('gioi-thieu')}
            className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 hover:text-blue-900 cursor-pointer"
          >
            <span>Xem truyền thống thi đua & sổ vàng thành tích</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
