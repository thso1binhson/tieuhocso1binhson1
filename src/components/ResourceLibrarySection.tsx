import React, { useState } from 'react';
import { 
  BookOpen, 
  Download, 
  Search, 
  FileText, 
  Filter, 
  Check, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { Resource, PageView } from '../types';

interface ResourceLibrarySectionProps {
  resources: Resource[];
  onNavigate: (page: PageView) => void;
  onDownloadNotice: (resource: Resource) => void;
}

export const ResourceLibrarySection: React.FC<ResourceLibrarySectionProps> = ({
  resources,
  onNavigate,
  onDownloadNotice
}) => {
  const [selectedGrade, setSelectedGrade] = useState<number | 'all'>('all');
  const [selectedAudience, setSelectedAudience] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filtered = resources.filter((res) => {
    const matchGrade = selectedGrade === 'all' || res.grade === selectedGrade;
    const matchAudience = selectedAudience === 'all' || res.targetAudience === selectedAudience;
    const matchQuery = searchQuery.trim() === '' || 
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchGrade && matchAudience && matchQuery;
  });

  return (
    <section className="py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full mb-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>HỌC LIỆU TRỰC TUYẾN</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Kho Tài Nguyên Giáo Dục
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Tài liệu ôn tập, giáo án điện tử và học liệu chuẩn hóa từ Khối 1 đến Khối 5.
            </p>
          </div>

          {/* Quick Search inside resources */}
          <div className="w-full md:w-72">
            <div className="relative">
              <input
                type="text"
                placeholder="Tìm tên tài liệu, môn học..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-blue-600 focus:bg-white"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>
          </div>
        </div>

        {/* Filters Bar: Grade Selector & Audience Selector */}
        <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 mb-6 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Grade filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            <span className="text-slate-500 font-semibold px-2 shrink-0">Khối lớp:</span>
            <button
              onClick={() => setSelectedGrade('all')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors shrink-0 cursor-pointer ${
                selectedGrade === 'all'
                  ? 'bg-blue-800 text-white'
                  : 'bg-white text-slate-700 hover:bg-slate-200'
              }`}
            >
              Tất cả
            </button>
            {[1, 2, 3, 4, 5].map((grade) => (
              <button
                key={grade}
                onClick={() => setSelectedGrade(grade)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors shrink-0 cursor-pointer ${
                  selectedGrade === grade
                    ? 'bg-blue-800 text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-200'
                }`}
              >
                Khối {grade}
              </button>
            ))}
          </div>

          {/* Audience Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 font-semibold px-2 shrink-0">Dành cho:</span>
            {[
              { id: 'all', label: 'Tất cả' },
              { id: 'student', label: 'Học sinh' },
              { id: 'teacher', label: 'Giáo viên' },
              { id: 'parent', label: 'Phụ huynh' },
            ].map((aud) => (
              <button
                key={aud.id}
                onClick={() => setSelectedAudience(aud.id)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                  selectedAudience === aud.id
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-200'
                }`}
              >
                {aud.label}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {filtered.length > 0 ? (
            filtered.map((res) => (
              <div
                key={res.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-blue-400 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Unboxed Metadata */}
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-bold text-blue-700">Khối {res.grade}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-slate-700">Môn {res.subject}</span>
                    <span aria-hidden="true">·</span>
                    <span className="uppercase text-[11px] font-mono text-slate-500">{res.format}</span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug mb-2">
                    {res.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                    {res.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-[11px] text-slate-500">
                    <span>{res.fileSize}</span>
                    <span className="mx-1.5">·</span>
                    <span>{res.downloads} lượt tải</span>
                  </div>

                  <button
                    onClick={() => onDownloadNotice(res)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-700 hover:text-white font-semibold text-xs transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Tải về</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full p-10 text-center bg-slate-50 rounded-xl text-slate-500 text-sm">
              Không tìm thấy tài liệu phù hợp với bộ lọc đã chọn.
            </div>
          )}
        </div>

        {/* View all button */}
        <div className="text-center">
          <button
            onClick={() => onNavigate('tai-nguyen')}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer"
          >
            <span>Xem đầy đủ kho học liệu số</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
