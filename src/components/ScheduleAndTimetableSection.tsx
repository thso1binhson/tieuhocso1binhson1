import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  ChevronRight
} from 'lucide-react';
import { ScheduleItem, TimetableClass, PageView } from '../types';

interface ScheduleAndTimetableSectionProps {
  schedule: ScheduleItem[];
  timetables: TimetableClass[];
  onNavigate: (page: PageView) => void;
  defaultTab?: 'schedule' | 'timetable';
}

export const ScheduleAndTimetableSection: React.FC<ScheduleAndTimetableSectionProps> = ({
  schedule,
  timetables,
  onNavigate,
  defaultTab = 'schedule'
}) => {
  const [activeTab, setActiveTab] = useState<'schedule' | 'timetable'>(defaultTab);
  const [selectedClassId, setSelectedClassId] = useState<string>(timetables[0]?.classId || '1A');

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  const selectedClass = timetables.find(t => t.classId === selectedClassId) || timetables[0];

  return (
    <section className="py-12 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header with Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full mb-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>KẾ HOẠCH & GIẢNG DẠY</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Lịch Công Tác & Thời Khóa Biểu
            </h2>
          </div>

          {/* Segmented Switcher */}
          <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl">
            <button
              onClick={() => setActiveTab('schedule')}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'schedule'
                  ? 'bg-blue-800 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Lịch công tác tuần</span>
            </button>

            <button
              onClick={() => setActiveTab('timetable')}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'timetable'
                  ? 'bg-blue-800 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Thời khóa biểu theo lớp</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Lịch công tác tuần */}
        {activeTab === 'schedule' && (
          <div className="space-y-4">
            {schedule.length > 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-blue-900 text-white">
                        <th className="py-3.5 px-4 font-bold border-r border-blue-800 w-32 shrink-0">Thứ / Ngày</th>
                        <th className="py-3.5 px-4 font-bold border-r border-blue-800">Buổi Sáng (Bắt đầu 7h15)</th>
                        <th className="py-3.5 px-4 font-bold border-r border-blue-800">Buổi Chiều (Bắt đầu 14h00)</th>
                        <th className="py-3.5 px-4 font-bold border-r border-blue-800 w-48">Thành phần & Địa điểm</th>
                        <th className="py-3.5 px-4 font-bold w-36">Chủ trì</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {schedule.map((item, idx) => (
                        <tr key={item.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                          <td className="py-3.5 px-4 font-bold text-blue-900 border-r border-slate-100 align-top">
                            <span className="block text-sm font-extrabold">{item.dayOfWeek}</span>
                            <span className="text-[11px] font-mono text-slate-500">{item.date}</span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-800 leading-relaxed border-r border-slate-100 align-top">
                            {item.morningTask}
                          </td>
                          <td className="py-3.5 px-4 text-slate-700 leading-relaxed border-r border-slate-100 align-top">
                            {item.afternoonTask}
                          </td>
                          <td className="py-3.5 px-4 text-slate-600 border-r border-slate-100 align-top space-y-1">
                            <p className="flex items-center gap-1.5 font-medium text-slate-800">
                              <Users className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                              <span>{item.participants}</span>
                            </p>
                            <p className="flex items-center gap-1.5 text-[11px]">
                              <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                              <span>{item.location}</span>
                            </p>
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-blue-900 align-top">
                            {item.host}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="p-10 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">
                Hiện chưa có lịch công tác nào được cập nhật.
              </div>
            )}

            <div className="flex justify-end">
              <button
                onClick={() => onNavigate('lich-cong-tac')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-900 cursor-pointer"
              >
                <span>Xem chi tiết lịch công tác tuần</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Thời khóa biểu tương tác */}
        {activeTab === 'timetable' && (
          <div className="space-y-4">
            {/* Class picker */}
            {timetables.length > 0 ? (
              <>
                <div className="flex items-center gap-2 flex-wrap bg-white p-3 rounded-xl border border-slate-200">
                  <span className="text-xs font-bold text-slate-700">Chọn lớp tra cứu:</span>
                  {timetables.map((t) => (
                    <button
                      key={t.classId}
                      onClick={() => setSelectedClassId(t.classId)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        selectedClass?.classId === t.classId
                          ? 'bg-blue-700 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      Lớp {t.classId} (Khối {t.grade})
                    </button>
                  ))}
                </div>

                {/* Timetable Grid */}
                {selectedClass && (
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                    <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                      <div>
                        <h3 className="text-base font-extrabold text-blue-950">
                          Thời khóa biểu Lớp {selectedClass.classId}
                        </h3>
                        <p className="text-xs text-slate-500">Áp dụng từ học kỳ I - Năm học 2026 - 2027</p>
                      </div>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Chính khóa
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
                      {selectedClass.schedule.map((dayPlan) => (
                        <div key={dayPlan.day} className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50">
                          <div className="bg-blue-800 text-white text-center py-2 font-bold text-xs uppercase tracking-wider">
                            {dayPlan.day}
                          </div>
                          <div className="p-2 space-y-2">
                            {dayPlan.periods.map((p) => (
                              <div key={p.period} className="bg-white p-2 rounded-lg border border-slate-100 shadow-2xs">
                                <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold mb-0.5">
                                  <span>Tiết {p.period}</span>
                                </div>
                                <p className="text-xs font-bold text-slate-900 truncate">
                                  {p.subject}
                                </p>
                                <p className="text-[11px] text-slate-500 truncate mt-0.5">
                                  {p.teacher}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="p-10 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">
                Hiện chưa có thời khóa biểu lớp nào được cập nhật.
              </div>
            )}

            <div className="flex justify-end">
              <button
                onClick={() => onNavigate('thoi-khoa-bieu')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-900 cursor-pointer"
              >
                <span>Xem thời khóa biểu tất cả các khối lớp khác</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
