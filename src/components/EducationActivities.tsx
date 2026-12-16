import React from 'react';
import { 
  BookOpen, 
  FlaskConical, 
  Trophy, 
  Sparkles, 
  ArrowRight,
  GraduationCap
} from 'lucide-react';
import { EducationActivity, PageView } from '../types';
import { INITIAL_ACTIVITIES } from '../data/initialData';

interface EducationActivitiesProps {
  activities?: EducationActivity[];
  onNavigate: (page: PageView) => void;
}

const ICON_MAP = {
  book: BookOpen,
  flask: FlaskConical,
  trophy: Trophy,
  sparkles: Sparkles,
};

export const EducationActivities: React.FC<EducationActivitiesProps> = ({
  activities = INITIAL_ACTIVITIES,
  onNavigate
}) => {
  return (
    <section className="py-12 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 uppercase tracking-widest bg-emerald-100/60 px-3 py-1 rounded-full">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>MÔI TRƯỜNG GIÁO DỤC TOÀN DIỆN</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Hoạt động Giáo dục Nổi bật
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Nhà trường chú trọng kết hợp hài hòa giữa truyền thụ tri thức văn hóa với rèn luyện thể chất, giáo dục đạo đức và bồi dưỡng kỹ năng sống cho học sinh.
          </p>
        </div>

        {/* Activities Grid */}
        {activities.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {activities.map((act) => {
              const Icon = ICON_MAP[act.iconName] || BookOpen;
              return (
                <div
                  key={act.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md hover:border-blue-400 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-12 h-12 rounded-xl ${act.iconColor || 'bg-blue-600'} text-white flex items-center justify-center mb-4 shadow-xs`}>
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3 className="text-base font-bold text-slate-900 mb-1">
                      {act.title}
                    </h3>
                    <p className="text-xs font-medium text-blue-700 mb-3">
                      {act.subtitle}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {act.description}
                    </p>
                  </div>

                  {act.highlights && act.highlights.length > 0 && (
                    <div className="border-t border-slate-100 pt-3">
                      <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">Điểm nhấn:</p>
                      <ul className="space-y-1 text-xs text-slate-700">
                        {act.highlights.map((h, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-10 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm mb-8">
            Hiện chưa có hoạt động giáo dục nào được đăng tải.
          </div>
        )}

        {/* Action Link */}
        <div className="text-center">
          <button
            onClick={() => onNavigate('hoat-dong')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-800 hover:bg-blue-900 text-white font-semibold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer"
          >
            <span>Khám phá các phong trào & hoạt động học đường</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
