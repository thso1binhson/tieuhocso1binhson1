import React, { useState } from 'react';
import { 
  Bell, 
  FileText, 
  Download, 
  Calendar, 
  ChevronRight, 
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { Announcement, PageView } from '../types';

interface AnnouncementsSectionProps {
  announcements: Announcement[];
  onSelectAnnouncement: (announcement: Announcement) => void;
  onNavigate: (page: PageView) => void;
}

export const AnnouncementsSection: React.FC<AnnouncementsSectionProps> = ({
  announcements,
  onSelectAnnouncement,
  onNavigate
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'parents' | 'teachers' | 'admission'>('all');

  const tabs = [
    { id: 'all' as const, label: 'Tất cả thông báo' },
    { id: 'parents' as const, label: 'Dành cho Phụ huynh' },
    { id: 'teachers' as const, label: 'Dành cho Giáo viên' },
    { id: 'admission' as const, label: 'Tuyển sinh' },
  ];

  const filtered = activeTab === 'all' 
    ? announcements 
    : announcements.filter(a => a.category === activeTab);

  return (
    <section className="py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full mb-1">
              <Bell className="w-3.5 h-3.5" />
              <span>VĂN BẢN & THÔNG BÁO</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Thông báo chính thức từ Nhà trường
            </h2>
          </div>

          {/* Tab Selector */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto max-w-full">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Announcements List */}
        <div className="space-y-3 mb-8">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectAnnouncement(item)}
                className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white hover:border-blue-400 hover:shadow-xs transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group cursor-pointer"
              >
                {/* Left: Date Badge & Content */}
                <div className="flex items-start gap-4">
                  {/* Date Block */}
                  <div className="w-14 h-14 rounded-xl bg-blue-50 border border-blue-100 flex flex-col items-center justify-center shrink-0 text-blue-900 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <span className="text-base font-extrabold leading-none">
                      {item.publishedAt.split('/')[0]}
                    </span>
                    <span className="text-[10px] font-semibold uppercase mt-0.5">
                      Th{item.publishedAt.split('/')[1]}
                    </span>
                  </div>

                  <div>
                    {/* Zero-Pill Metadata */}
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-1 flex-wrap">
                      <span className="font-semibold text-blue-700">{item.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>Ngày ban hành: {item.publishedAt}</span>
                      {item.isUrgent && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-bold text-red-600 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            Khẩn / Quan trọng
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-2">
                      {item.title}
                    </h3>

                    {/* Attachments indicator */}
                    {item.attachments && item.attachments.length > 0 && (
                      <div className="flex items-center gap-3 mt-2 flex-wrap">
                        {item.attachments.map((att, idx) => (
                          <span 
                            key={idx}
                            className="inline-flex items-center gap-1.5 text-[11px] text-slate-600 bg-slate-100 hover:bg-slate-200 px-2 py-0.5 rounded transition-colors"
                          >
                            <FileText className="w-3 h-3 text-red-500" />
                            <span className="truncate max-w-[200px]">{att.name}</span>
                            <span className="text-slate-400 text-[10px]">({att.size})</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: Action */}
                <div className="shrink-0 flex items-center justify-end">
                  <span className="text-xs font-semibold text-blue-700 group-hover:text-blue-900 flex items-center gap-1">
                    <span>Xem thông báo</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center bg-slate-50 rounded-xl text-slate-500 text-sm">
              Không có thông báo nào trong danh mục này.
            </div>
          )}
        </div>

        {/* View all announcements button */}
        <div className="text-center">
          <button
            onClick={() => onNavigate('thong-bao')}
            className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 hover:text-blue-900 cursor-pointer"
          >
            <span>Xem danh sách tất cả các thông báo</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
