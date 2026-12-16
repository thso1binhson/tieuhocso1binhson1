import React, { useState } from 'react';
import { 
  Search, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  BookOpen, 
  Users, 
  Bell, 
  ShieldCheck, 
  Menu, 
  X, 
  ChevronDown,
  Sparkles,
  ExternalLink,
  GraduationCap
} from 'lucide-react';
import { SchoolEmblem } from './SchoolEmblem';
import { PageView } from '../types';
import { SCHOOL_INFO } from '../data/initialData';

interface HeaderProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
  onOpenSearch: () => void;
  onOpenAdmin: () => void;
  isAdminLoggedIn?: boolean;
  schoolSettings?: typeof SCHOOL_INFO;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenSearch,
  onOpenAdmin,
  isAdminLoggedIn = false,
  schoolSettings = SCHOOL_INFO
}) => {
  const info = schoolSettings;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleNavClick = (page: PageView) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const navItems = [
    { id: 'home' as PageView, label: 'Trang chủ' },
    { 
      id: 'gioi-thieu' as PageView, 
      label: 'Giới thiệu',
      children: [
        { id: 'gioi-thieu' as PageView, label: 'Giới thiệu chung & Sứ mệnh' },
        { id: 'co-cau-to-chuc' as PageView, label: 'Cơ cấu tổ chức & BGH' },
      ]
    },
    { 
      id: 'tin-tuc' as PageView, 
      label: 'Tin tức - Sự kiện',
      children: [
        { id: 'tin-tuc' as PageView, label: 'Tin tức nhà trường' },
        { id: 'hoat-dong' as PageView, label: 'Hoạt động chuyên môn' },
      ]
    },
    { id: 'thong-bao' as PageView, label: 'Thông báo' },
    { id: 'hoat-dong' as PageView, label: 'Hoạt động giáo dục' },
    { id: 'tai-nguyen' as PageView, label: 'Kho tài nguyên' },
    { 
      id: 'thoi-khoa-bieu' as PageView, 
      label: 'Lịch & TKB',
      children: [
        { id: 'thoi-khoa-bieu' as PageView, label: 'Thời khóa biểu các lớp' },
        { id: 'lich-cong-tac' as PageView, label: 'Lịch công tác tuần' },
      ]
    },
    { id: 'thu-vien' as PageView, label: 'Thư viện' },
    { id: 'tuyen-sinh' as PageView, label: 'Tuyển sinh' },
    { id: 'lien-he' as PageView, label: 'Liên hệ' },
  ];

  const currentDateStr = new Intl.DateTimeFormat('vi-VN', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(new Date());

  return (
    <header className="w-full bg-white border-b border-slate-200 shadow-xs relative z-40">
      {/* 1. TOP INFORMATION UTILITY BAR */}
      <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 text-white text-xs py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          {/* Left: National sub-motto & Date */}
          <div className="flex items-center gap-4 flex-wrap justify-center md:justify-start">
            <span className="text-amber-300 font-medium tracking-wide">
              {info.governingBody}
            </span>
            <span className="text-slate-400 hidden sm:inline">|</span>
            <span className="text-slate-300 capitalize hidden sm:inline">
              {currentDateStr}
            </span>
          </div>

          {/* Right: Quick Links, Search Trigger, Admin portal button */}
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <button 
              onClick={onOpenSearch}
              className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-100 transition-colors cursor-pointer text-xs"
              title="Tìm kiếm trên website"
            >
              <Search className="w-3.5 h-3.5 text-amber-300" />
              <span>Tìm kiếm</span>
            </button>

            <button 
              onClick={() => handleNavClick('lich-cong-tac')}
              className="hidden lg:flex items-center gap-1 text-slate-200 hover:text-white transition-colors"
            >
              <Calendar className="w-3.5 h-3.5 text-emerald-400" />
              <span>Lịch tuần</span>
            </button>

            <button 
              onClick={() => handleNavClick('tuyen-sinh')}
              className="hidden sm:flex items-center gap-1 text-amber-300 hover:text-amber-200 font-medium transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Cổng tuyển sinh</span>
            </button>

            <span className="text-slate-600 hidden sm:inline">|</span>

            {/* Admin entry point button */}
            <button
              onClick={onOpenAdmin}
              className={`flex items-center gap-1 px-2.5 py-0.5 rounded transition-all font-medium text-xs cursor-pointer ${
                isAdminLoggedIn
                  ? 'bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-xs'
                  : 'bg-blue-700/60 hover:bg-blue-600 text-slate-100'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-200" />
              <span>{isAdminLoggedIn ? 'Vào Quản Trị (Admin)' : 'Đăng nhập Quản trị'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER BRAND AREA */}
      <div className="bg-gradient-to-b from-white to-slate-50 py-3.5 px-4 sm:px-6 border-b border-slate-100">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo & School Name */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3.5 sm:gap-4.5 cursor-pointer group select-none text-left"
          >
            <SchoolEmblem size={68} className="group-hover:scale-105 transition-transform duration-300" />
            <div>
              <p className="text-[11px] sm:text-xs uppercase font-semibold text-blue-700 tracking-wider">
                {info.governingBody}
              </p>
              <h1 className="text-lg sm:text-2xl md:text-[26px] font-extrabold text-blue-900 tracking-tight leading-tight group-hover:text-blue-800 transition-colors">
                {info.name}
              </h1>
              <p className="text-xs sm:text-sm font-medium text-slate-600 italic mt-0.5 hidden xs:block">
                "{info.slogan}"
              </p>
            </div>
          </div>

          {/* Quick Contact & Info Widget (Desktop) */}
          <div className="hidden xl:flex items-center gap-6 text-xs text-slate-600">
            <div className="flex items-center gap-2.5 bg-blue-50/70 border border-blue-100 rounded-lg px-3.5 py-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-xs">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-semibold">Đường dây nóng</p>
                <p className="font-bold text-blue-950 text-sm">
                  {info.phone === 'Đang cập nhật' ? '(0255) Đang cập nhật' : info.phone}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 bg-emerald-50/70 border border-emerald-100 rounded-lg px-3.5 py-2">
              <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white shrink-0 shadow-xs">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-semibold">Hòm thư điện tử</p>
                <p className="font-medium text-slate-800">
                  {info.email === 'Đang cập nhật' ? 'thso1binhson@quangngai.edu.vn' : info.email}
                </p>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onOpenSearch}
              className="p-2 text-slate-600 hover:text-blue-700 hover:bg-slate-100 rounded-lg"
              aria-label="Tìm kiếm"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-blue-900 hover:bg-blue-50 rounded-lg border border-slate-200"
              aria-label="Mở menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. PRIMARY NAVIGATION BAR (Desktop) */}
      <nav className="hidden md:block bg-blue-800 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <ul className="flex items-center flex-wrap">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              const hasChildren = item.children && item.children.length > 0;

              return (
                <li 
                  key={item.id} 
                  className="relative group"
                  onMouseEnter={() => hasChildren && setActiveDropdown(item.id)}
                  onMouseLeave={() => hasChildren && setActiveDropdown(null)}
                >
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-1 px-3.5 py-3 text-[13px] font-semibold tracking-wide transition-colors whitespace-nowrap cursor-pointer border-b-2 ${
                      isActive 
                        ? 'bg-blue-950 text-amber-300 border-amber-400' 
                        : 'border-transparent text-slate-100 hover:bg-blue-900/80 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasChildren && (
                      <ChevronDown className="w-3.5 h-3.5 opacity-70 group-hover:rotate-180 transition-transform duration-200" />
                    )}
                  </button>

                  {/* Dropdown Menu */}
                  {hasChildren && (
                    <div className="absolute top-full left-0 min-w-[220px] bg-white text-slate-800 py-1.5 shadow-xl border border-slate-200 rounded-b-lg hidden group-hover:block transition-all duration-150 z-50">
                      {item.children?.map((child) => (
                        <button
                          key={child.id + child.label}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleNavClick(child.id);
                          }}
                          className="w-full text-left px-4 py-2.5 text-xs font-medium hover:bg-blue-50 hover:text-blue-800 transition-colors flex items-center justify-between"
                        >
                          <span>{child.label}</span>
                          <span className="text-slate-300 group-hover:text-blue-500">›</span>
                        </button>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 py-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-400 text-blue-950 shadow-xs animate-pulse">
              <Sparkles className="w-3.5 h-3.5 text-blue-950" />
              <span>Năm học 2026 - 2027</span>
            </span>
          </div>
        </div>
      </nav>

      {/* 4. MOBILE NAVIGATION DRAWER */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-3 shadow-lg max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <div key={item.id} className="border-b border-slate-100 pb-1">
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm font-semibold flex items-center justify-between ${
                    currentPage === item.id ? 'bg-blue-100 text-blue-900' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.children && <span className="text-xs text-slate-400">▼</span>}
                </button>
                {item.children && (
                  <div className="pl-4 space-y-1 mt-1">
                    {item.children.map((child) => (
                      <button
                        key={child.id + child.label}
                        onClick={() => handleNavClick(child.id)}
                        className="w-full text-left px-3 py-1.5 text-xs text-slate-600 hover:text-blue-700 flex items-center gap-2"
                      >
                        <span className="text-blue-500">•</span>
                        <span>{child.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="pt-3 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="w-full py-2.5 px-4 bg-blue-900 text-white rounded-lg text-sm font-semibold flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-amber-300" />
                <span>{isAdminLoggedIn ? 'Bảng Điều Khiển Quản Trị' : 'Đăng nhập Quản Trị'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
