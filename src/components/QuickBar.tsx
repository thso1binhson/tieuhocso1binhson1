import React from 'react';
import { 
  Bell, 
  Calendar, 
  BookOpen, 
  GraduationCap, 
  ChevronRight, 
  Clock,
  Sparkles
} from 'lucide-react';
import { Announcement, PageView } from '../types';

interface QuickBarProps {
  urgentAnnouncement?: Announcement;
  onSelectAnnouncement: (ann: Announcement) => void;
  onNavigate: (page: PageView) => void;
}

export const QuickBar: React.FC<QuickBarProps> = ({
  urgentAnnouncement,
  onSelectAnnouncement,
  onNavigate,
}) => {
  return (
    <div className="w-full bg-white border-b border-slate-200">
      {/* 1. Breaking / Notice Banner Strip */}
      {urgentAnnouncement && (
        <div className="bg-amber-50 border-b border-amber-200/80 px-4 py-2.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <span className="flex items-center gap-1 shrink-0 px-2.5 py-0.5 rounded-full bg-red-600 text-white font-bold text-[11px] uppercase tracking-wider animate-pulse">
                <Bell className="w-3 h-3" />
                <span>Thông báo mới</span>
              </span>
              <p 
                onClick={() => onSelectAnnouncement(urgentAnnouncement)}
                className="font-medium text-slate-800 hover:text-blue-700 cursor-pointer truncate transition-colors"
                title={urgentAnnouncement.title}
              >
                {urgentAnnouncement.title}
              </p>
            </div>

            <button
              onClick={() => onSelectAnnouncement(urgentAnnouncement)}
              className="shrink-0 flex items-center gap-1 font-semibold text-blue-800 hover:text-blue-950 transition-colors text-xs cursor-pointer"
            >
              <span className="hidden sm:inline">Chi tiết</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* 2. 4 Main Quick Action Shortcuts */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          
          <button
            onClick={() => onNavigate('thoi-khoa-bieu')}
            className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 bg-white hover:border-blue-500 hover:shadow-md transition-all duration-200 group text-left cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-xs">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900 text-xs sm:text-sm group-hover:text-blue-700 transition-colors">
                Thời khóa biểu
              </p>
              <p className="text-[11px] text-slate-500 hidden sm:block">Tra cứu theo lớp</p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('tuyen-sinh')}
            className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 bg-white hover:border-amber-500 hover:shadow-md transition-all duration-200 group text-left cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 group-hover:bg-amber-500 group-hover:text-white transition-colors shadow-xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900 text-xs sm:text-sm group-hover:text-amber-700 transition-colors">
                Cổng tuyển sinh
              </p>
              <p className="text-[11px] text-slate-500 hidden sm:block">Hướng dẫn hồ sơ lớp 1</p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('tai-nguyen')}
            className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 bg-white hover:border-emerald-500 hover:shadow-md transition-all duration-200 group text-left cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors shadow-xs">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900 text-xs sm:text-sm group-hover:text-emerald-700 transition-colors">
                Kho tài nguyên
              </p>
              <p className="text-[11px] text-slate-500 hidden sm:block">Học liệu Khối 1 - Khối 5</p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('lich-cong-tac')}
            className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 bg-white hover:border-indigo-500 hover:shadow-md transition-all duration-200 group text-left cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors shadow-xs">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900 text-xs sm:text-sm group-hover:text-indigo-700 transition-colors">
                Lịch công tác tuần
              </p>
              <p className="text-[11px] text-slate-500 hidden sm:block">Lịch họp & hoạt động</p>
            </div>
          </button>

        </div>
      </div>
    </div>
  );
};
