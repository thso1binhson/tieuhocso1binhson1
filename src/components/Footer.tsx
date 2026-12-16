import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  ExternalLink, 
  ShieldCheck, 
  ArrowUp,
  Heart,
  Download
} from 'lucide-react';
import { SchoolEmblem } from './SchoolEmblem';
import { SCHOOL_INFO } from '../data/initialData';
import { PageView } from '../types';

interface FooterProps {
  onNavigate: (page: PageView) => void;
  onOpenAdmin: () => void;
  schoolSettings?: typeof SCHOOL_INFO;
}

export const Footer: React.FC<FooterProps> = ({ 
  onNavigate, 
  onOpenAdmin,
  schoolSettings = SCHOOL_INFO 
}) => {
  const info = schoolSettings;
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 text-xs">
      {/* Upper Footer: Info & Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Col 1: School Identity & Official notice (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <SchoolEmblem size={52} />
              <div>
                <p className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider">
                  {info.governingBody}
                </p>
                <h3 className="text-base sm:text-lg font-extrabold text-white">
                  {info.name}
                </h3>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-md">
              Cổng thông tin điện tử là cầu nối thông tin chính thống giữa nhà trường, gia đình và cộng đồng xã hội; góp phần nâng cao chất lượng giáo dục toàn diện cho thế hệ trẻ.
            </p>

            {/* Official notice box */}
            <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 text-[11px] space-y-2">
              <p className="text-amber-300 font-bold flex items-center gap-1.5">
                <span>📌 Lưu ý hành chính:</span>
              </p>
              <div className="space-y-1 text-slate-300">
                <p className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                  <span><strong>Địa chỉ:</strong> {info.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span><strong>Điện thoại:</strong> {info.phone}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span><strong>Email:</strong> {info.email}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Shortcuts (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Điều hướng
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-amber-400 transition-colors">
                  Trang chủ
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('gioi-thieu')} className="hover:text-amber-400 transition-colors">
                  Giới thiệu nhà trường
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('tin-tuc')} className="hover:text-amber-400 transition-colors">
                  Tin tức & Sự kiện
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('thong-bao')} className="hover:text-amber-400 transition-colors">
                  Văn bản - Thông báo
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('hoat-dong')} className="hover:text-amber-400 transition-colors">
                  Hoạt động giáo dục
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('tuyen-sinh')} className="hover:text-amber-400 transition-colors">
                  Tuyển sinh vào lớp 1
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Resources & Timetable (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Học liệu & Lịch
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('thoi-khoa-bieu')} className="hover:text-amber-400 transition-colors">
                  Thời khóa biểu học sinh
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('lich-cong-tac')} className="hover:text-amber-400 transition-colors">
                  Lịch công tác tuần
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('tai-nguyen')} className="hover:text-amber-400 transition-colors">
                  Học liệu Khối 1 - Khối 5
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('thu-vien')} className="hover:text-amber-400 transition-colors">
                  Thư viện ảnh & video
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('lien-he')} className="hover:text-amber-400 transition-colors">
                  Góp ý & Liên hệ
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Educational Portals Links & Admin (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Liên kết hữu ích
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a 
                  href="https://moet.gov.vn" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-between text-slate-400 hover:text-white transition-colors"
                >
                  <span>Bộ Giáo dục & Đào tạo</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a 
                  href="https://dichvucong.gov.vn" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-between text-slate-400 hover:text-white transition-colors"
                >
                  <span>Cổng Dịch vụ công Quốc gia</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a 
                  href="https://giaoducthoidai.vn" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-between text-slate-400 hover:text-white transition-colors"
                >
                  <span>Báo Giáo dục và Thời đại</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
            </ul>

            <div className="pt-2 space-y-2">
              <button
                onClick={onOpenAdmin}
                className="w-full py-2 px-3 rounded-lg bg-blue-950 hover:bg-blue-900 border border-blue-800 text-amber-300 font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Trang Quản trị Hệ thống</span>
              </button>

              {typeof window !== 'undefined' && window.location.protocol !== 'file:' && (
                <a
                  href="/cong-thong-tin-th-so-1-binh-son.html"
                  download="cong-thong-tin-th-so-1-binh-son.html"
                  className="w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Download className="w-4 h-4 text-emerald-400" />
                  <span>Tải bản HTML độc lập (.html)</span>
                </a>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-slate-950 border-t border-slate-800/80 py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          <div>
            <span>© 2026 {info.name}. Bản quyền thuộc về nhà trường.</span>
          </div>

          <div className="flex items-center gap-4">
            <span>Hệ thống Cổng thông tin điện tử giáo dục chuẩn hóa</span>
            <button
              onClick={scrollToTop}
              className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
              title="Lên đầu trang"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
