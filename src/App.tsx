import React, { useState, useEffect, useRef } from 'react';
import { 
  Article, 
  Announcement, 
  EducationActivity,
  Resource, 
  ScheduleItem, 
  TimetableClass, 
  MediaItem, 
  Achievement, 
  PageView 
} from './types';
import { 
  SCHOOL_INFO, 
  INITIAL_ARTICLES, 
  INITIAL_ANNOUNCEMENTS, 
  INITIAL_ACTIVITIES,
  INITIAL_RESOURCES, 
  INITIAL_SCHEDULE, 
  INITIAL_TIMETABLES, 
  INITIAL_ACHIEVEMENTS, 
  INITIAL_MEDIA 
} from './data/initialData';

import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { QuickBar } from './components/QuickBar';
import { IntroductionSection } from './components/IntroductionSection';
import { NewsSection } from './components/NewsSection';
import { AnnouncementsSection } from './components/AnnouncementsSection';
import { EducationActivities } from './components/EducationActivities';
import { ResourceLibrarySection } from './components/ResourceLibrarySection';
import { ScheduleAndTimetableSection } from './components/ScheduleAndTimetableSection';
import { AchievementsSection } from './components/AchievementsSection';
import { MediaGallerySection } from './components/MediaGallerySection';
import { Footer } from './components/Footer';
import { PagesView } from './components/PagesView';

import { ArticleModal } from './components/ArticleModal';
import { AnnouncementModal } from './components/AnnouncementModal';
import { MediaPreviewModal } from './components/MediaPreviewModal';
import { SearchModal } from './components/SearchModal';
import { AdminPortal } from './components/AdminPortal';
import { Home, ChevronRight, Check } from 'lucide-react';

const PORTAL_STORAGE_KEY = 'thbs1_portal_data_v1';

interface StoredPortalData {
  schoolSettings?: typeof SCHOOL_INFO;
  articles?: Article[];
  announcements?: Announcement[];
  activities?: EducationActivity[];
  resources?: Resource[];
  schedule?: ScheduleItem[];
  timetables?: TimetableClass[];
}

function loadInitialPortalData(): StoredPortalData {
  try {
    const raw = window.localStorage.getItem(PORTAL_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [initialSaved] = useState<StoredPortalData>(() => loadInitialPortalData());

  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [schoolSettings, setSchoolSettings] = useState(
    initialSaved.schoolSettings || SCHOOL_INFO
  );
  const [articles, setArticles] = useState<Article[]>(
    Array.isArray(initialSaved.articles) ? initialSaved.articles : INITIAL_ARTICLES
  );
  const [announcements, setAnnouncements] = useState<Announcement[]>(
    Array.isArray(initialSaved.announcements) ? initialSaved.announcements : INITIAL_ANNOUNCEMENTS
  );
  const [activities, setActivities] = useState<EducationActivity[]>(
    Array.isArray(initialSaved.activities) ? initialSaved.activities : INITIAL_ACTIVITIES
  );
  const [resources, setResources] = useState<Resource[]>(
    Array.isArray(initialSaved.resources) ? initialSaved.resources : INITIAL_RESOURCES
  );
  const [schedule, setSchedule] = useState<ScheduleItem[]>(
    Array.isArray(initialSaved.schedule) ? initialSaved.schedule : INITIAL_SCHEDULE
  );
  const [timetables, setTimetables] = useState<TimetableClass[]>(
    Array.isArray(initialSaved.timetables) ? initialSaved.timetables : INITIAL_TIMETABLES
  );
  const [achievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);
  const [media] = useState<MediaItem[]>(INITIAL_MEDIA);

  // Modal states
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (msg: string, duration = 3000) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, duration);
  };

  // Persist portal data to localStorage
  useEffect(() => {
    try {
      const payload: StoredPortalData = {
        schoolSettings,
        articles,
        announcements,
        activities,
        resources,
        schedule,
        timetables,
      };
      window.localStorage.setItem(PORTAL_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or sandbox errors
    }
  }, [schoolSettings, articles, announcements, activities, resources, schedule, timetables]);

  // Keyboard shortcut for search (Cmd+K / Ctrl+K / ESC)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setSelectedArticle(null);
        setSelectedAnnouncement(null);
        setSelectedMedia(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadNotice = (resource: Resource) => {
    setResources(prev =>
      prev.map(r => (r.id === resource.id ? { ...r, downloads: r.downloads + 1 } : r))
    );
    showToast(`Đang tải tài liệu "${resource.title}" (${resource.fileSize})...`, 1200);
    window.setTimeout(() => {
      showToast('Tải xuống hoàn tất!');
    }, 1250);
  };

  // CRUD Handlers for Admin - Articles
  const handleAddArticle = (newArt: Article) => {
    setArticles(prev => [newArt, ...prev]);
    showToast('Đã thêm bài viết mới thành công!');
  };

  const handleUpdateArticle = (updatedArt: Article) => {
    setArticles(prev => prev.map(a => a.id === updatedArt.id ? updatedArt : a));
    showToast('Đã cập nhật bài viết thành công!');
  };

  const handleDeleteArticle = (id: string) => {
    setArticles(prev => prev.filter(a => a.id !== id));
    showToast('Đã xóa bài viết thành công!');
  };

  // CRUD Handlers for Admin - Announcements
  const handleAddAnnouncement = (newAnn: Announcement) => {
    setAnnouncements(prev => [newAnn, ...prev]);
    showToast('Đã đăng thông báo mới thành công!');
  };

  const handleDeleteAnnouncement = (id: string) => {
    setAnnouncements(prev => prev.filter(a => a.id !== id));
    showToast('Đã xóa thông báo thành công!');
  };

  // CRUD Handlers for Admin - Education Activities
  const handleAddActivity = (newAct: EducationActivity) => {
    setActivities(prev => [...prev, newAct]);
    showToast('Đã thêm hoạt động giáo dục mới!');
  };

  const handleUpdateActivity = (updatedAct: EducationActivity) => {
    setActivities(prev => prev.map(a => a.id === updatedAct.id ? updatedAct : a));
    showToast('Đã cập nhật hoạt động giáo dục!');
  };

  const handleDeleteActivity = (id: string) => {
    setActivities(prev => prev.filter(a => a.id !== id));
    showToast('Đã xóa hoạt động giáo dục!');
  };

  // CRUD Handlers for Admin - Resources
  const handleAddResource = (newRes: Resource) => {
    setResources(prev => [newRes, ...prev]);
    showToast('Đã thêm tài liệu vào kho tài nguyên!');
  };

  const handleUpdateResource = (updatedRes: Resource) => {
    setResources(prev => prev.map(r => r.id === updatedRes.id ? updatedRes : r));
    showToast('Đã cập nhật tài liệu học tập!');
  };

  const handleDeleteResource = (id: string) => {
    setResources(prev => prev.filter(r => r.id !== id));
    showToast('Đã xóa tài liệu khỏi kho!');
  };

  // CRUD Handlers for Admin - Weekly Schedule
  const handleAddScheduleItem = (newItem: ScheduleItem) => {
    setSchedule(prev => [...prev, newItem]);
    showToast('Đã thêm lịch công tác mới!');
  };

  const handleUpdateScheduleItem = (updatedItem: ScheduleItem) => {
    setSchedule(prev => prev.map(s => s.id === updatedItem.id ? updatedItem : s));
    showToast('Đã cập nhật lịch công tác tuần!');
  };

  const handleDeleteScheduleItem = (id: string) => {
    setSchedule(prev => prev.filter(s => s.id !== id));
    showToast('Đã xóa mục lịch công tác!');
  };

  // CRUD Handlers for Admin - Timetables
  const handleAddTimetableClass = (newTt: TimetableClass) => {
    setTimetables(prev => [...prev, newTt]);
    showToast(`Đã tạo thời khóa biểu Lớp ${newTt.classId}!`);
  };

  const handleUpdateTimetableClass = (updatedTt: TimetableClass) => {
    setTimetables(prev => prev.map(t => t.classId === updatedTt.classId ? updatedTt : t));
    showToast(`Đã cập nhật thời khóa biểu Lớp ${updatedTt.classId}!`);
  };

  const handleDeleteTimetableClass = (classId: string) => {
    setTimetables(prev => prev.filter(t => t.classId !== classId));
    showToast(`Đã xóa thời khóa biểu Lớp ${classId}!`);
  };

  const handleUpdateSchoolSettings = (newSettings: typeof SCHOOL_INFO) => {
    setSchoolSettings(newSettings);
    showToast('Đã cập nhật thông tin hành chính trường!');
  };

  const urgentAnnouncement = announcements.find(a => a.isUrgent) || announcements[0];

  const pageTitles: Record<PageView, string> = {
    'home': 'Trang chủ',
    'gioi-thieu': 'Giới thiệu nhà trường',
    'co-cau-to-chuc': 'Cơ cấu tổ chức & BGH',
    'tin-tuc': 'Tin tức & Sự kiện',
    'thong-bao': 'Thông báo & Văn bản',
    'hoat-dong': 'Hoạt động giáo dục',
    'tai-nguyen': 'Kho tài nguyên học liệu',
    'thoi-khoa-bieu': 'Thời khóa biểu theo lớp',
    'lich-cong-tac': 'Lịch công tác tuần',
    'thu-vien': 'Thư viện ảnh & video',
    'tuyen-sinh': 'Kế hoạch tuyển sinh',
    'lien-he': 'Liên hệ & Góp ý',
    'admin': 'Quản trị hệ thống'
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* 1. Header */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        isAdminLoggedIn={isAdminLoggedIn}
        schoolSettings={schoolSettings}
      />

      {/* 2. Main Content Routing */}
      <main className="flex-1">
        {currentPage === 'home' ? (
          <>
            {/* Hero Banner */}
            <HeroBanner
              onNavigate={handleNavigate}
              onExploreClick={() => handleNavigate('gioi-thieu')}
              onLatestNewsClick={() => handleNavigate('tin-tuc')}
            />

            {/* Quick Bar / Ticker */}
            <QuickBar
              urgentAnnouncement={urgentAnnouncement}
              onSelectAnnouncement={(ann) => setSelectedAnnouncement(ann)}
              onNavigate={handleNavigate}
            />

            {/* Introduction Section */}
            <IntroductionSection onNavigate={handleNavigate} />

            {/* News Section */}
            <NewsSection
              articles={articles}
              onSelectArticle={(art) => setSelectedArticle(art)}
              onNavigate={handleNavigate}
            />

            {/* Announcements Section */}
            <AnnouncementsSection
              announcements={announcements}
              onSelectAnnouncement={(ann) => setSelectedAnnouncement(ann)}
              onNavigate={handleNavigate}
            />

            {/* Education Activities */}
            <EducationActivities
              activities={activities}
              onNavigate={handleNavigate}
            />

            {/* Resource Library */}
            <ResourceLibrarySection
              resources={resources}
              onNavigate={handleNavigate}
              onDownloadNotice={handleDownloadNotice}
            />

            {/* Schedule and Timetable */}
            <ScheduleAndTimetableSection
              schedule={schedule}
              timetables={timetables}
              onNavigate={handleNavigate}
            />

            {/* Achievements Section */}
            <AchievementsSection
              achievements={achievements}
              onNavigate={handleNavigate}
            />

            {/* Media Gallery */}
            <MediaGallerySection
              media={media}
              onNavigate={handleNavigate}
              onPreviewMedia={(item) => setSelectedMedia(item)}
            />
          </>
        ) : (
          /* Sub-pages layout with Breadcrumb bar */
          <div>
            <div className="bg-slate-100 border-b border-slate-200 py-3 px-4 sm:px-6">
              <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-slate-500">
                <button
                  onClick={() => handleNavigate('home')}
                  className="flex items-center gap-1 hover:text-blue-800 transition-colors"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Trang chủ</span>
                </button>
                <ChevronRight className="w-3 h-3 text-slate-400" />
                <span className="font-semibold text-slate-800">
                  {pageTitles[currentPage]}
                </span>
              </div>
            </div>

            {/* Render appropriate section or dedicated view */}
            {currentPage === 'gioi-thieu' || currentPage === 'co-cau-to-chuc' || currentPage === 'tuyen-sinh' || currentPage === 'lien-he' ? (
              <PagesView
                page={currentPage}
                onNavigate={handleNavigate}
                schoolSettings={schoolSettings}
              />
            ) : currentPage === 'tin-tuc' ? (
              <NewsSection
                articles={articles}
                onSelectArticle={(art) => setSelectedArticle(art)}
                onNavigate={handleNavigate}
              />
            ) : currentPage === 'thong-bao' ? (
              <AnnouncementsSection
                announcements={announcements}
                onSelectAnnouncement={(ann) => setSelectedAnnouncement(ann)}
                onNavigate={handleNavigate}
              />
            ) : currentPage === 'hoat-dong' ? (
              <>
                <EducationActivities
                  activities={activities}
                  onNavigate={handleNavigate}
                />
                <NewsSection
                  articles={articles}
                  onSelectArticle={(art) => setSelectedArticle(art)}
                  onNavigate={handleNavigate}
                />
              </>
            ) : currentPage === 'tai-nguyen' ? (
              <ResourceLibrarySection
                resources={resources}
                onNavigate={handleNavigate}
                onDownloadNotice={handleDownloadNotice}
              />
            ) : currentPage === 'thoi-khoa-bieu' || currentPage === 'lich-cong-tac' ? (
              <ScheduleAndTimetableSection
                schedule={schedule}
                timetables={timetables}
                onNavigate={handleNavigate}
                defaultTab={currentPage === 'thoi-khoa-bieu' ? 'timetable' : 'schedule'}
              />
            ) : currentPage === 'thu-vien' ? (
              <MediaGallerySection
                media={media}
                onNavigate={handleNavigate}
                onPreviewMedia={(item) => setSelectedMedia(item)}
              />
            ) : null}
          </div>
        )}
      </main>

      {/* 3. Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenAdmin={() => setIsAdminOpen(true)}
        schoolSettings={schoolSettings}
      />

      {/* 4. Modals */}
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      <AnnouncementModal
        announcement={selectedAnnouncement}
        onClose={() => setSelectedAnnouncement(null)}
      />

      <MediaPreviewModal
        media={selectedMedia}
        onClose={() => setSelectedMedia(null)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        articles={articles}
        announcements={announcements}
        resources={resources}
        onSelectArticle={(art) => setSelectedArticle(art)}
        onSelectAnnouncement={(ann) => setSelectedAnnouncement(ann)}
      />

      <AdminPortal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        articles={articles}
        announcements={announcements}
        activities={activities}
        resources={resources}
        schedule={schedule}
        timetables={timetables}
        onAddArticle={handleAddArticle}
        onUpdateArticle={handleUpdateArticle}
        onDeleteArticle={handleDeleteArticle}
        onAddAnnouncement={handleAddAnnouncement}
        onDeleteAnnouncement={handleDeleteAnnouncement}
        onAddActivity={handleAddActivity}
        onUpdateActivity={handleUpdateActivity}
        onDeleteActivity={handleDeleteActivity}
        onAddResource={handleAddResource}
        onUpdateResource={handleUpdateResource}
        onDeleteResource={handleDeleteResource}
        onAddScheduleItem={handleAddScheduleItem}
        onUpdateScheduleItem={handleUpdateScheduleItem}
        onDeleteScheduleItem={handleDeleteScheduleItem}
        onAddTimetableClass={handleAddTimetableClass}
        onUpdateTimetableClass={handleUpdateTimetableClass}
        onDeleteTimetableClass={handleDeleteTimetableClass}
        schoolSettings={schoolSettings}
        onUpdateSchoolSettings={handleUpdateSchoolSettings}
        isAdminLoggedIn={isAdminLoggedIn}
        setIsAdminLoggedIn={setIsAdminLoggedIn}
      />

      {/* 5. Toast Feedback Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 flex items-center gap-2.5 text-xs font-semibold animate-in fade-in slide-in-from-bottom-2 duration-200">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
