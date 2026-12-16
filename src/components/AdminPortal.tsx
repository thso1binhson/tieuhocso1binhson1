import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  LogOut, 
  FileText, 
  Bell, 
  Layers, 
  CheckCircle, 
  AlertCircle,
  Search,
  Settings,
  Calendar,
  Lock,
  Building,
  Phone,
  Mail,
  MapPin,
  BookOpen,
  GraduationCap,
  Clock
} from 'lucide-react';
import { Article, Announcement, Resource, ScheduleItem, TimetableClass, EducationActivity } from '../types';
import { SCHOOL_INFO } from '../data/initialData';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
  articles: Article[];
  announcements: Announcement[];
  activities: EducationActivity[];
  resources: Resource[];
  schedule: ScheduleItem[];
  timetables: TimetableClass[];
  onAddArticle: (art: Article) => void;
  onUpdateArticle: (art: Article) => void;
  onDeleteArticle: (id: string) => void;
  onAddAnnouncement: (ann: Announcement) => void;
  onDeleteAnnouncement: (id: string) => void;
  onAddActivity: (act: EducationActivity) => void;
  onUpdateActivity: (act: EducationActivity) => void;
  onDeleteActivity: (id: string) => void;
  onAddResource: (res: Resource) => void;
  onUpdateResource: (res: Resource) => void;
  onDeleteResource: (id: string) => void;
  onAddScheduleItem: (item: ScheduleItem) => void;
  onUpdateScheduleItem: (item: ScheduleItem) => void;
  onDeleteScheduleItem: (id: string) => void;
  onAddTimetableClass: (tt: TimetableClass) => void;
  onUpdateTimetableClass: (tt: TimetableClass) => void;
  onDeleteTimetableClass: (classId: string) => void;
  schoolSettings: typeof SCHOOL_INFO;
  onUpdateSchoolSettings: (settings: typeof SCHOOL_INFO) => void;
  isAdminLoggedIn: boolean;
  setIsAdminLoggedIn: (val: boolean) => void;
}

type AdminTab = 'dashboard' | 'articles' | 'announcements' | 'activities' | 'resources' | 'schedule' | 'settings';

const DAYS_OF_WEEK = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu'];

export const AdminPortal: React.FC<AdminPortalProps> = ({
  isOpen,
  onClose,
  articles,
  announcements,
  activities,
  resources,
  schedule,
  timetables,
  onAddArticle,
  onUpdateArticle,
  onDeleteArticle,
  onAddAnnouncement,
  onDeleteAnnouncement,
  onAddActivity,
  onUpdateActivity,
  onDeleteActivity,
  onAddResource,
  onUpdateResource,
  onDeleteResource,
  onAddScheduleItem,
  onUpdateScheduleItem,
  onDeleteScheduleItem,
  onAddTimetableClass,
  onUpdateTimetableClass,
  onDeleteTimetableClass,
  schoolSettings,
  onUpdateSchoolSettings,
  isAdminLoggedIn,
  setIsAdminLoggedIn
}) => {
  // Login form state
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Admin navigation tab
  const [currentTab, setCurrentTab] = useState<AdminTab>('dashboard');

  // Article form state
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [isCreatingArticle, setIsCreatingArticle] = useState(false);
  const [artTitle, setArtTitle] = useState('');
  const [artCategory, setArtCategory] = useState<Article['category']>('tin-nha-truong');
  const [artExcerpt, setArtExcerpt] = useState('');
  const [artContent, setArtContent] = useState('');
  const [artAuthor, setArtAuthor] = useState('Ban Giám hiệu');
  const [artStatus, setArtStatus] = useState<Article['status']>('published');
  const [artIsFeatured, setArtIsFeatured] = useState(false);

  // Announcement form state
  const [isCreatingAnn, setIsCreatingAnn] = useState(false);
  const [annTitle, setAnnTitle] = useState('');
  const [annCategory, setAnnCategory] = useState<Announcement['category']>('all');
  const [annContent, setAnnContent] = useState('');
  const [annIsUrgent, setAnnIsUrgent] = useState(false);

  // Educational Activity form state
  const [editingActivity, setEditingActivity] = useState<EducationActivity | null>(null);
  const [isCreatingActivity, setIsCreatingActivity] = useState(false);
  const [actTitle, setActTitle] = useState('');
  const [actSubtitle, setActSubtitle] = useState('');
  const [actIconName, setActIconName] = useState<EducationActivity['iconName']>('book');
  const [actIconColor, setActIconColor] = useState('bg-blue-600');
  const [actDescription, setActDescription] = useState('');
  const [actHighlightsText, setActHighlightsText] = useState('');
  const [actFormError, setActFormError] = useState('');
  const [confirmDeleteActivityId, setConfirmDeleteActivityId] = useState<string | null>(null);

  // Resource form state
  const [editingResource, setEditingResource] = useState<Resource | null>(null);
  const [isCreatingResource, setIsCreatingResource] = useState(false);
  const [resTitle, setResTitle] = useState('');
  const [resGrade, setResGrade] = useState<number>(1);
  const [resSubject, setResSubject] = useState<Resource['subject']>('Toán');
  const [resAudience, setResAudience] = useState<Resource['targetAudience']>('student');
  const [resFormat, setResFormat] = useState<Resource['format']>('PDF');
  const [resFileSize, setResFileSize] = useState('1.5 MB');
  const [resDescription, setResDescription] = useState('');
  const [resFormError, setResFormError] = useState('');
  const [confirmDeleteResourceId, setConfirmDeleteResourceId] = useState<string | null>(null);

  // Schedule & Timetable sub-tabs
  const [scheduleSubTab, setScheduleSubTab] = useState<'weekly' | 'timetable'>('weekly');
  const [editingScheduleItem, setEditingScheduleItem] = useState<ScheduleItem | null>(null);
  const [isCreatingSchedule, setIsCreatingSchedule] = useState(false);
  const [schDayOfWeek, setSchDayOfWeek] = useState('Thứ Hai');
  const [schDate, setSchDate] = useState('');
  const [schMorning, setSchMorning] = useState('');
  const [schAfternoon, setSchAfternoon] = useState('');
  const [schParticipants, setSchParticipants] = useState('Toàn thể CB-GV-NV và Học sinh');
  const [schLocation, setSchLocation] = useState('Sân trường & Các phòng học');
  const [schHost, setSchHost] = useState('Ban Giám hiệu');
  const [schFormError, setSchFormError] = useState('');
  const [confirmDeleteScheduleId, setConfirmDeleteScheduleId] = useState<string | null>(null);

  // Timetable editing state
  const [selectedTtClassId, setSelectedTtClassId] = useState<string>(timetables[0]?.classId || '1A');
  const [editingTimetableDraft, setEditingTimetableDraft] = useState<TimetableClass | null>(null);
  const [isAddingClass, setIsAddingClass] = useState(false);
  const [newClassGrade, setNewClassGrade] = useState<number>(1);
  const [newClassName, setNewClassName] = useState('');
  const [ttFormError, setTtFormError] = useState('');
  const [confirmDeleteClassId, setConfirmDeleteClassId] = useState<string | null>(null);

  // Settings form state
  const [stAddress, setStAddress] = useState(schoolSettings.address);
  const [stPhone, setStPhone] = useState(schoolSettings.phone);
  const [stEmail, setStEmail] = useState(schoolSettings.email);
  const [stPrincipal, setStPrincipal] = useState(schoolSettings.principal);
  const [settingsSuccess, setSettingsSuccess] = useState(false);

  // Search & validation
  const [searchArticle, setSearchArticle] = useState('');
  const [articleFormError, setArticleFormError] = useState('');
  const [annFormError, setAnnFormError] = useState('');
  const [confirmDeleteArticleId, setConfirmDeleteArticleId] = useState<string | null>(null);
  const [confirmDeleteAnnId, setConfirmDeleteAnnId] = useState<string | null>(null);

  if (!isOpen) return null;

  const resetSubForms = () => {
    setIsCreatingArticle(false);
    setEditingArticle(null);
    setIsCreatingAnn(false);
    setIsCreatingActivity(false);
    setEditingActivity(null);
    setIsCreatingResource(false);
    setEditingResource(null);
    setIsCreatingSchedule(false);
    setEditingScheduleItem(null);
    setEditingTimetableDraft(null);
    setIsAddingClass(false);
    setArticleFormError('');
    setAnnFormError('');
    setActFormError('');
    setResFormError('');
    setSchFormError('');
    setTtFormError('');
  };

  const switchTab = (tab: AdminTab) => {
    setCurrentTab(tab);
    resetSubForms();
  };

  // Handle Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if ((username === 'admin' || username === 'bgh') && password.length >= 4) {
      setIsAdminLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Tài khoản hoặc mật khẩu không chính xác. (Mật khẩu gợi ý: 1234)');
    }
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    setPassword('');
  };

  // --- ARTICLES CRUD ---
  const handleStartCreateArticle = () => {
    setEditingArticle(null);
    setArtTitle('');
    setArtCategory('tin-nha-truong');
    setArtExcerpt('');
    setArtContent('');
    setArtAuthor('Ban Giám hiệu');
    setArtStatus('published');
    setArtIsFeatured(false);
    setArticleFormError('');
    setIsCreatingArticle(true);
  };

  const handleStartEditArticle = (art: Article) => {
    setEditingArticle(art);
    setArtTitle(art.title);
    setArtCategory(art.category);
    setArtExcerpt(art.excerpt);
    setArtContent(art.content);
    setArtAuthor(art.author);
    setArtStatus(art.status);
    setArtIsFeatured(!!art.isFeatured);
    setArticleFormError('');
    setIsCreatingArticle(true);
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitle.trim() || !artContent.trim()) {
      setArticleFormError('Vui lòng nhập đầy đủ tiêu đề và nội dung bài viết.');
      return;
    }
    setArticleFormError('');

    const categoryLabels: Record<Article['category'], string> = {
      'tin-nha-truong': 'Tin nhà trường',
      'chuyen-mon': 'Hoạt động chuyên môn',
      'trai-nghiem': 'Hoạt động trải nghiệm',
      'hoat-dong-doi': 'Phong trào Đội'
    };

    const newArticleData: Article = {
      id: editingArticle ? editingArticle.id : `art-${Date.now()}`,
      title: artTitle.trim(),
      slug: artTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category: artCategory,
      categoryLabel: categoryLabels[artCategory],
      excerpt: artExcerpt.trim() || artContent.slice(0, 150) + '...',
      content: artContent.trim(),
      author: artAuthor.trim() || 'Ban Giám hiệu',
      publishedAt: editingArticle ? editingArticle.publishedAt : new Intl.DateTimeFormat('vi-VN').format(new Date()),
      views: editingArticle ? editingArticle.views : 1,
      isFeatured: artIsFeatured,
      status: artStatus,
      imageUrl: editingArticle?.imageUrl,
    };

    if (editingArticle) {
      onUpdateArticle(newArticleData);
    } else {
      onAddArticle(newArticleData);
    }

    setIsCreatingArticle(false);
    setEditingArticle(null);
  };

  // --- ANNOUNCEMENTS CRUD ---
  const handleSaveAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annContent.trim()) {
      setAnnFormError('Vui lòng nhập tiêu đề và nội dung thông báo.');
      return;
    }
    setAnnFormError('');

    const catLabels: Record<Announcement['category'], string> = {
      'all': 'Thông báo chung',
      'parents': 'Dành cho Phụ huynh',
      'teachers': 'Dành cho Giáo viên',
      'admission': 'Tuyển sinh'
    };

    const newAnn: Announcement = {
      id: `ann-${Date.now()}`,
      title: annTitle.trim(),
      category: annCategory,
      categoryLabel: catLabels[annCategory],
      publishedAt: new Intl.DateTimeFormat('vi-VN').format(new Date()),
      isUrgent: annIsUrgent,
      content: annContent.trim(),
      attachments: [
        { name: `Van_ban_${Date.now().toString().slice(-4)}.pdf`, size: '1.2 MB', type: 'pdf' }
      ]
    };

    onAddAnnouncement(newAnn);
    setIsCreatingAnn(false);
    setAnnTitle('');
    setAnnContent('');
  };

  // --- ACTIVITIES CRUD ---
  const handleStartCreateActivity = () => {
    setEditingActivity(null);
    setActTitle('');
    setActSubtitle('');
    setActIconName('book');
    setActIconColor('bg-blue-600');
    setActDescription('');
    setActHighlightsText('');
    setActFormError('');
    setIsCreatingActivity(true);
  };

  const handleStartEditActivity = (act: EducationActivity) => {
    setEditingActivity(act);
    setActTitle(act.title);
    setActSubtitle(act.subtitle);
    setActIconName(act.iconName);
    setActIconColor(act.iconColor);
    setActDescription(act.description);
    setActHighlightsText(act.highlights.join('\n'));
    setActFormError('');
    setIsCreatingActivity(true);
  };

  const handleSaveActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!actTitle.trim() || !actDescription.trim()) {
      setActFormError('Vui lòng nhập tên hoạt động và mô tả chi tiết.');
      return;
    }
    setActFormError('');

    const highlights = actHighlightsText
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);

    const data: EducationActivity = {
      id: editingActivity ? editingActivity.id : `act-${Date.now()}`,
      title: actTitle.trim(),
      subtitle: actSubtitle.trim() || 'Hoạt động giáo dục nhà trường',
      iconName: actIconName,
      iconColor: actIconColor,
      description: actDescription.trim(),
      highlights: highlights.length > 0 ? highlights : ['Hoạt động thường niên'],
    };

    if (editingActivity) {
      onUpdateActivity(data);
    } else {
      onAddActivity(data);
    }
    setIsCreatingActivity(false);
    setEditingActivity(null);
  };

  // --- RESOURCES CRUD ---
  const handleStartCreateResource = () => {
    setEditingResource(null);
    setResTitle('');
    setResGrade(1);
    setResSubject('Toán');
    setResAudience('student');
    setResFormat('PDF');
    setResFileSize('1.5 MB');
    setResDescription('');
    setResFormError('');
    setIsCreatingResource(true);
  };

  const handleStartEditResource = (res: Resource) => {
    setEditingResource(res);
    setResTitle(res.title);
    setResGrade(res.grade);
    setResSubject(res.subject);
    setResAudience(res.targetAudience);
    setResFormat(res.format);
    setResFileSize(res.fileSize);
    setResDescription(res.description);
    setResFormError('');
    setIsCreatingResource(true);
  };

  const handleSaveResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resTitle.trim() || !resDescription.trim()) {
      setResFormError('Vui lòng nhập tên tài liệu và mô tả nội dung.');
      return;
    }
    setResFormError('');

    const data: Resource = {
      id: editingResource ? editingResource.id : `res-${Date.now()}`,
      title: resTitle.trim(),
      grade: resGrade,
      subject: resSubject,
      targetAudience: resAudience,
      format: resFormat,
      fileSize: resFileSize.trim() || '1.0 MB',
      downloads: editingResource ? editingResource.downloads : 0,
      description: resDescription.trim(),
      uploadedAt: editingResource ? editingResource.uploadedAt : new Intl.DateTimeFormat('vi-VN').format(new Date()),
    };

    if (editingResource) {
      onUpdateResource(data);
    } else {
      onAddResource(data);
    }
    setIsCreatingResource(false);
    setEditingResource(null);
  };

  // --- WEEKLY SCHEDULE CRUD ---
  const handleStartCreateSchedule = () => {
    setEditingScheduleItem(null);
    setSchDayOfWeek('Thứ Hai');
    setSchDate(new Intl.DateTimeFormat('vi-VN').format(new Date()));
    setSchMorning('');
    setSchAfternoon('');
    setSchParticipants('Toàn thể CB-GV-NV và Học sinh');
    setSchLocation('Sân trường & Các phòng học');
    setSchHost('Ban Giám hiệu');
    setSchFormError('');
    setIsCreatingSchedule(true);
  };

  const handleStartEditSchedule = (item: ScheduleItem) => {
    setEditingScheduleItem(item);
    setSchDayOfWeek(item.dayOfWeek);
    setSchDate(item.date);
    setSchMorning(item.morningTask);
    setSchAfternoon(item.afternoonTask);
    setSchParticipants(item.participants);
    setSchLocation(item.location);
    setSchHost(item.host);
    setSchFormError('');
    setIsCreatingSchedule(true);
  };

  const handleSaveSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schDate.trim() || !schMorning.trim()) {
      setSchFormError('Vui lòng nhập ngày và nội dung công tác buổi sáng.');
      return;
    }
    setSchFormError('');

    const data: ScheduleItem = {
      id: editingScheduleItem ? editingScheduleItem.id : `sch-${Date.now()}`,
      dayOfWeek: schDayOfWeek,
      date: schDate.trim(),
      morningTask: schMorning.trim(),
      afternoonTask: schAfternoon.trim() || 'Dạy học và sinh hoạt chuyên môn theo kế hoạch.',
      participants: schParticipants.trim() || 'CB-GV-NV',
      location: schLocation.trim() || 'Trường Tiểu học số 1 Bình Sơn',
      host: schHost.trim() || 'Ban Giám hiệu',
    };

    if (editingScheduleItem) {
      onUpdateScheduleItem(data);
    } else {
      onAddScheduleItem(data);
    }
    setIsCreatingSchedule(false);
    setEditingScheduleItem(null);
  };

  // --- TIMETABLE CRUD ---
  const activeTimetable = timetables.find(t => t.classId === selectedTtClassId) || timetables[0];

  const handleStartEditTimetable = (tt: TimetableClass) => {
    setEditingTimetableDraft(JSON.parse(JSON.stringify(tt)));
    setTtFormError('');
  };

  const handlePeriodChange = (dayIndex: number, periodIndex: number, field: 'subject' | 'teacher', value: string) => {
    if (!editingTimetableDraft) return;
    const next = { ...editingTimetableDraft };
    next.schedule = next.schedule.map((d, di) => {
      if (di !== dayIndex) return d;
      return {
        ...d,
        periods: d.periods.map((p, pi) => (pi === periodIndex ? { ...p, [field]: value } : p))
      };
    });
    setEditingTimetableDraft(next);
  };

  const handleAddPeriodToDay = (dayIndex: number) => {
    if (!editingTimetableDraft) return;
    const next = { ...editingTimetableDraft };
    next.schedule = next.schedule.map((d, di) => {
      if (di !== dayIndex) return d;
      return {
        ...d,
        periods: [
          ...d.periods,
          { period: d.periods.length + 1, subject: 'Tự chọn / Ôn tập', teacher: 'GVCN' }
        ]
      };
    });
    setEditingTimetableDraft(next);
  };

  const handleRemoveLastPeriodFromDay = (dayIndex: number) => {
    if (!editingTimetableDraft) return;
    const next = { ...editingTimetableDraft };
    next.schedule = next.schedule.map((d, di) => {
      if (di !== dayIndex || d.periods.length <= 1) return d;
      return {
        ...d,
        periods: d.periods.slice(0, -1)
      };
    });
    setEditingTimetableDraft(next);
  };

  const handleSaveTimetableDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTimetableDraft) return;
    onUpdateTimetableClass(editingTimetableDraft);
    setEditingTimetableDraft(null);
  };

  const handleCreateNewClass = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = newClassName.trim().toUpperCase();
    if (!cleanedName) {
      setTtFormError('Vui lòng nhập tên lớp (ví dụ: 1B, 2A, 4C).');
      return;
    }
    if (timetables.some(t => t.classId.toUpperCase() === cleanedName)) {
      setTtFormError(`Lớp ${cleanedName} đã tồn tại trong hệ thống.`);
      return;
    }
    setTtFormError('');

    const newTt: TimetableClass = {
      grade: newClassGrade,
      classId: cleanedName,
      schedule: DAYS_OF_WEEK.map((day) => ({
        day,
        periods: [
          { period: 1, subject: day === 'Thứ Hai' ? 'Chào cờ / HĐTN' : 'Toán', teacher: 'GVCN' },
          { period: 2, subject: 'Tiếng Việt', teacher: 'GVCN' },
          { period: 3, subject: 'Tiếng Việt', teacher: 'GVCN' },
          { period: 4, subject: 'Giáo dục thể chất / Năng khiếu', teacher: 'GV Bộ môn' },
        ]
      }))
    };

    onAddTimetableClass(newTt);
    setSelectedTtClassId(cleanedName);
    setIsAddingClass(false);
    setNewClassName('');
    setEditingTimetableDraft(JSON.parse(JSON.stringify(newTt)));
  };

  // --- SETTINGS ---
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSchoolSettings({
      ...schoolSettings,
      address: stAddress.trim(),
      phone: stPhone.trim(),
      email: stEmail.trim(),
      principal: stPrincipal.trim(),
    });
    setSettingsSuccess(true);
    setTimeout(() => setSettingsSuccess(false), 2500);
  };

  const filteredAdminArticles = articles.filter(a => 
    a.title.toLowerCase().includes(searchArticle.toLowerCase()) ||
    a.categoryLabel.toLowerCase().includes(searchArticle.toLowerCase())
  );

  const audienceLabels: Record<Resource['targetAudience'], string> = {
    student: 'Học sinh',
    teacher: 'Giáo viên',
    parent: 'Phụ huynh'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-6 flex flex-col max-h-[92vh]">
        
        {/* Modal Top Header */}
        <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-400 text-blue-950 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold tracking-tight">
                HỆ THỐNG QUẢN TRỊ CỔNG THÔNG TIN
              </h2>
              <p className="text-[11px] text-amber-200">{schoolSettings.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isAdminLoggedIn && (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1 rounded bg-red-600/80 hover:bg-red-600 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Đăng xuất</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Not Logged In -> Show Login Form */}
        {!isAdminLoggedIn ? (
          <div className="p-8 sm:p-12 max-w-md mx-auto w-full my-auto text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-700 mx-auto flex items-center justify-center border border-blue-100 shadow-xs">
              <Lock className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-slate-900">
                Đăng Nhập Quản Trị Viên
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Khu vực dành cho Ban Giám hiệu, Cán bộ phụ trách Website và Tổ Biên tập nội dung.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tài khoản đăng nhập:
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin hoặc bgh"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-hidden focus:border-blue-700"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Mật khẩu truy cập:
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu quản trị (Ví dụ: 1234)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-hidden focus:border-blue-700"
                  required
                />
              </div>

              {loginError && (
                <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-blue-800 hover:bg-blue-900 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                Xác thực & Vào Bảng điều khiển
              </button>

              <div className="text-[11px] text-slate-400 text-center pt-2">
                Gợi ý tài khoản demo: <strong>admin</strong> | Mật khẩu: <strong>1234</strong>
              </div>
            </form>
          </div>
        ) : (
          /* Logged In -> Full Admin Dashboard */
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            
            {/* Sidebar Navigation */}
            <div className="w-full md:w-64 bg-slate-50 border-r border-slate-200 p-3 space-y-1 shrink-0 flex md:flex-col overflow-x-auto md:overflow-visible">
              <button
                onClick={() => switchTab('dashboard')}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer shrink-0 ${
                  currentTab === 'dashboard' ? 'bg-blue-800 text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Tổng quan</span>
              </button>

              <button
                onClick={() => switchTab('articles')}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer shrink-0 ${
                  currentTab === 'articles' ? 'bg-blue-800 text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Quản lý Bài viết ({articles.length})</span>
              </button>

              <button
                onClick={() => switchTab('announcements')}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer shrink-0 ${
                  currentTab === 'announcements' ? 'bg-blue-800 text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Bell className="w-4 h-4" />
                <span>Quản lý Thông báo ({announcements.length})</span>
              </button>

              <button
                onClick={() => switchTab('activities')}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer shrink-0 ${
                  currentTab === 'activities' ? 'bg-blue-800 text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Hoạt động Giáo dục ({activities.length})</span>
              </button>

              <button
                onClick={() => switchTab('resources')}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer shrink-0 ${
                  currentTab === 'resources' ? 'bg-blue-800 text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Kho Tài nguyên ({resources.length})</span>
              </button>

              <button
                onClick={() => switchTab('schedule')}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer shrink-0 ${
                  currentTab === 'schedule' ? 'bg-blue-800 text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>Lịch & Thời khóa biểu</span>
              </button>

              <button
                onClick={() => switchTab('settings')}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer shrink-0 ${
                  currentTab === 'settings' ? 'bg-blue-800 text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>Thông tin Trường</span>
              </button>
            </div>

            {/* Main Admin Content Body */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6">
              
              {/* TAB 1: DASHBOARD OVERVIEW */}
              {currentTab === 'dashboard' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Bảng điều khiển Trung tâm Quản trị
                    </h3>
                    <p className="text-xs text-slate-500">
                      Cập nhật trực tiếp tin tức, thông báo, hoạt động giáo dục, kho tài nguyên, lịch công tác và thời khóa biểu các lớp.
                    </p>
                  </div>

                  {/* Stat Cards */}
                  <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
                    <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
                      <p className="text-[11px] text-blue-700 font-bold uppercase">Bài viết</p>
                      <p className="text-2xl font-extrabold text-blue-950 font-mono mt-1">{articles.length}</p>
                      <p className="text-[11px] text-blue-600 mt-0.5">
                        {articles.filter(a => a.status === 'published').length} đã xuất bản
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-red-50 border border-red-200">
                      <p className="text-[11px] text-red-700 font-bold uppercase">Thông báo</p>
                      <p className="text-2xl font-extrabold text-red-950 font-mono mt-1">{announcements.length}</p>
                      <p className="text-[11px] text-red-600 mt-0.5">
                        {announcements.filter(a => a.isUrgent).length} tin khẩn
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-teal-50 border border-teal-200">
                      <p className="text-[11px] text-teal-700 font-bold uppercase">Hoạt động GD</p>
                      <p className="text-2xl font-extrabold text-teal-950 font-mono mt-1">{activities.length}</p>
                      <p className="text-[11px] text-teal-600 mt-0.5">Chuyên mục hiển thị</p>
                    </div>

                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                      <p className="text-[11px] text-emerald-700 font-bold uppercase">Kho tài nguyên</p>
                      <p className="text-2xl font-extrabold text-emerald-950 font-mono mt-1">{resources.length}</p>
                      <p className="text-[11px] text-emerald-600 mt-0.5">Học liệu Khối 1 - 5</p>
                    </div>

                    <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200">
                      <p className="text-[11px] text-indigo-700 font-bold uppercase">Lịch & Lớp TKB</p>
                      <p className="text-2xl font-extrabold text-indigo-950 font-mono mt-1">
                        {schedule.length} / {timetables.length}
                      </p>
                      <p className="text-[11px] text-indigo-600 mt-0.5">Lịch tuần / Lớp TKB</p>
                    </div>
                  </div>

                  {/* Quick Action Buttons */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-bold text-slate-700 w-full sm:w-auto">Thao tác nhanh:</span>
                    <button
                      onClick={() => { switchTab('articles'); handleStartCreateArticle(); }}
                      className="px-3 py-1.5 rounded-lg bg-blue-700 text-white font-semibold text-xs flex items-center gap-1.5 hover:bg-blue-800 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Viết bài mới</span>
                    </button>
                    <button
                      onClick={() => { switchTab('announcements'); setIsCreatingAnn(true); }}
                      className="px-3 py-1.5 rounded-lg bg-red-600 text-white font-semibold text-xs flex items-center gap-1.5 hover:bg-red-700 transition-colors cursor-pointer"
                    >
                      <Bell className="w-3.5 h-3.5" />
                      <span>Đăng thông báo</span>
                    </button>
                    <button
                      onClick={() => { switchTab('activities'); handleStartCreateActivity(); }}
                      className="px-3 py-1.5 rounded-lg bg-teal-700 text-white font-semibold text-xs flex items-center gap-1.5 hover:bg-teal-800 transition-colors cursor-pointer"
                    >
                      <GraduationCap className="w-3.5 h-3.5" />
                      <span>Thêm Hoạt động GD</span>
                    </button>
                    <button
                      onClick={() => { switchTab('resources'); handleStartCreateResource(); }}
                      className="px-3 py-1.5 rounded-lg bg-emerald-700 text-white font-semibold text-xs flex items-center gap-1.5 hover:bg-emerald-800 transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Thêm Tài nguyên</span>
                    </button>
                    <button
                      onClick={() => { switchTab('schedule'); setScheduleSubTab('weekly'); handleStartCreateSchedule(); }}
                      className="px-3 py-1.5 rounded-lg bg-indigo-700 text-white font-semibold text-xs flex items-center gap-1.5 hover:bg-indigo-800 transition-colors cursor-pointer"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Cập nhật Lịch & TKB</span>
                    </button>
                  </div>

                  {/* Recent Announcements in Admin */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Thông báo mới nhất trên website
                    </h4>
                    <div className="space-y-2 text-xs">
                      {announcements.slice(0, 3).map((a) => (
                        <div key={a.id} className="p-3 rounded-lg bg-white border border-slate-200 flex items-center justify-between">
                          <div>
                            <span className="font-semibold text-blue-700">{a.categoryLabel}</span>
                            <p className="font-bold text-slate-800">{a.title}</p>
                          </div>
                          <span className="text-slate-400 font-mono text-[11px]">{a.publishedAt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: ARTICLE MANAGEMENT */}
              {currentTab === 'articles' && (
                <div className="space-y-5">
                  {!isCreatingArticle ? (
                    <>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h3 className="text-base font-bold text-slate-900">
                            Quản lý Bài viết & Tin tức ({filteredAdminArticles.length})
                          </h3>
                          <p className="text-xs text-slate-500">Tạo, chỉnh sửa, lưu nháp hoặc xuất bản bài viết lên trang chủ.</p>
                        </div>

                        <button
                          onClick={handleStartCreateArticle}
                          className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer shrink-0"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Thêm bài viết mới</span>
                        </button>
                      </div>

                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Tìm bài viết theo tiêu đề hoặc danh mục..."
                          value={searchArticle}
                          onChange={(e) => setSearchArticle(e.target.value)}
                          className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-hidden focus:border-blue-700 focus:bg-white"
                        />
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      </div>

                      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden text-xs">
                        <div className="overflow-x-auto">
                          <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                              <tr>
                                <th className="p-3 font-bold">Tiêu đề bài viết</th>
                                <th className="p-3 font-bold">Danh mục</th>
                                <th className="p-3 font-bold">Ngày đăng</th>
                                <th className="p-3 font-bold">Trạng thái</th>
                                <th className="p-3 font-bold text-right">Thao tác</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {filteredAdminArticles.map((art) => (
                                <tr key={art.id} className="hover:bg-slate-50 transition-colors">
                                  <td className="p-3 font-bold text-slate-900 max-w-xs truncate">
                                    {art.title}
                                  </td>
                                  <td className="p-3 text-blue-700 font-medium">
                                    {art.categoryLabel}
                                  </td>
                                  <td className="p-3 text-slate-500 font-mono text-[11px]">
                                    {art.publishedAt}
                                  </td>
                                  <td className="p-3">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                      art.status === 'published' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-600'
                                    }`}>
                                      {art.status === 'published' ? 'Đã xuất bản' : 'Bản nháp'}
                                    </span>
                                  </td>
                                  <td className="p-3 text-right space-x-1.5 shrink-0">
                                    {confirmDeleteArticleId === art.id ? (
                                      <span className="inline-flex items-center gap-1.5">
                                        <button
                                          type="button"
                                          onClick={() => {
                                            onDeleteArticle(art.id);
                                            setConfirmDeleteArticleId(null);
                                          }}
                                          className="px-2 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-[11px] font-bold cursor-pointer"
                                        >
                                          Xóa
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setConfirmDeleteArticleId(null)}
                                          className="px-2 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded text-[11px] font-semibold cursor-pointer"
                                        >
                                          Hủy
                                        </button>
                                      </span>
                                    ) : (
                                      <>
                                        <button
                                          type="button"
                                          onClick={() => handleStartEditArticle(art)}
                                          className="p-1.5 text-blue-700 hover:bg-blue-50 rounded-md transition-colors cursor-pointer"
                                          title="Chỉnh sửa bài"
                                        >
                                          <Edit3 className="w-4 h-4" />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setConfirmDeleteArticleId(art.id)}
                                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                                          title="Xóa bài viết"
                                        >
                                          <Trash2 className="w-4 h-4" />
                                        </button>
                                      </>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </>
                  ) : (
                    <form onSubmit={handleSaveArticle} className="space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                        <h4 className="text-base font-bold text-slate-900">
                          {editingArticle ? 'Chỉnh sửa bài viết' : 'Soạn thảo bài viết mới'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => { setIsCreatingArticle(false); setArticleFormError(''); }}
                          className="px-3 py-1 rounded bg-slate-200 hover:bg-slate-300 text-xs font-semibold"
                        >
                          Hủy bỏ
                        </button>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Tiêu đề bài viết: *
                        </label>
                        <input
                          type="text"
                          value={artTitle}
                          onChange={(e) => setArtTitle(e.target.value)}
                          placeholder="Ví dụ: Ngày hội Thiếu nhi vui khỏe và Kết nạp Đội viên mới..."
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-hidden focus:border-blue-700"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Chuyên mục:
                          </label>
                          <select
                            value={artCategory}
                            onChange={(e) => setArtCategory(e.target.value as Article['category'])}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-hidden focus:border-blue-700 bg-white"
                          >
                            <option value="tin-nha-truong">Tin nhà trường</option>
                            <option value="chuyen-mon">Hoạt động chuyên môn</option>
                            <option value="trai-nghiem">Hoạt động trải nghiệm & STEM</option>
                            <option value="hoat-dong-doi">Phong trào Đội & Sao nhi đồng</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Tác giả:
                          </label>
                          <input
                            type="text"
                            value={artAuthor}
                            onChange={(e) => setArtAuthor(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-hidden focus:border-blue-700"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Tóm tắt ngắn (Excerpt):
                        </label>
                        <textarea
                          rows={2}
                          value={artExcerpt}
                          onChange={(e) => setArtExcerpt(e.target.value)}
                          placeholder="Tóm tắt 1-2 câu ngắn để hiển thị trên thẻ bài viết trang chủ..."
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-hidden focus:border-blue-700"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Nội dung chi tiết bài viết: *
                        </label>
                        <textarea
                          rows={7}
                          value={artContent}
                          onChange={(e) => setArtContent(e.target.value)}
                          placeholder="Nội dung bài viết đầy đủ. Các đoạn văn phân tách bằng xuống dòng..."
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-hidden focus:border-blue-700 font-sans"
                          required
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-6 pt-2">
                        <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={artIsFeatured}
                            onChange={(e) => setArtIsFeatured(e.target.checked)}
                            className="rounded text-blue-600 focus:ring-0"
                          />
                          <span>Đặt làm tin tiêu điểm (Nổi bật trên trang chủ)</span>
                        </label>

                        <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                          <input
                            type="radio"
                            name="status"
                            checked={artStatus === 'published'}
                            onChange={() => setArtStatus('published')}
                          />
                          <span>Xuất bản ngay</span>
                        </label>

                        <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                          <input
                            type="radio"
                            name="status"
                            checked={artStatus === 'draft'}
                            onChange={() => setArtStatus('draft')}
                          />
                          <span>Lưu bản nháp</span>
                        </label>
                      </div>

                      {articleFormError && (
                        <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-1.5">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{articleFormError}</span>
                        </div>
                      )}

                      <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => { setIsCreatingArticle(false); setArticleFormError(''); }}
                          className="px-4 py-2 rounded-xl bg-slate-200 text-slate-700 text-xs font-bold"
                        >
                          Hủy
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-md cursor-pointer"
                        >
                          <Save className="w-4 h-4" />
                          <span>Lưu và áp dụng</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* TAB 3: ANNOUNCEMENT MANAGEMENT */}
              {currentTab === 'announcements' && (
                <div className="space-y-5">
                  {!isCreatingAnn ? (
                    <>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h3 className="text-base font-bold text-slate-900">
                            Quản lý Thông báo & Văn bản ({announcements.length})
                          </h3>
                          <p className="text-xs text-slate-500">Đăng thông báo dành cho phụ huynh, giáo viên hoặc tuyển sinh.</p>
                        </div>

                        <button
                          onClick={() => setIsCreatingAnn(true)}
                          className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer shrink-0"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Đăng thông báo mới</span>
                        </button>
                      </div>

                      <div className="space-y-2 text-xs">
                        {announcements.map((ann) => (
                          <div
                            key={ann.id}
                            className="p-3.5 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-3"
                          >
                            <div>
                              <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-1">
                                <span className="font-semibold text-blue-700">{ann.categoryLabel}</span>
                                <span>·</span>
                                <span>{ann.publishedAt}</span>
                                {ann.isUrgent && (
                                  <span className="font-bold text-red-600">· [Khẩn]</span>
                                )}
                              </div>
                              <p className="font-bold text-slate-800">{ann.title}</p>
                            </div>

                            {confirmDeleteAnnId === ann.id ? (
                              <span className="inline-flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => {
                                    onDeleteAnnouncement(ann.id);
                                    setConfirmDeleteAnnId(null);
                                  }}
                                  className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-[11px] font-bold cursor-pointer"
                                >
                                  Xóa
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteAnnId(null)}
                                  className="px-2.5 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded text-[11px] font-semibold cursor-pointer"
                                >
                                  Hủy
                                </button>
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteAnnId(ann.id)}
                                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer shrink-0"
                                title="Xóa thông báo"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <form onSubmit={handleSaveAnnouncement} className="space-y-4 text-xs">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                        <h4 className="text-sm font-bold text-slate-900">
                          Tạo văn bản thông báo mới
                        </h4>
                        <button
                          type="button"
                          onClick={() => { setIsCreatingAnn(false); setAnnFormError(''); }}
                          className="px-2.5 py-1 rounded bg-slate-200"
                        >
                          Hủy
                        </button>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          Tiêu đề thông báo: *
                        </label>
                        <input
                          type="text"
                          value={annTitle}
                          onChange={(e) => setAnnTitle(e.target.value)}
                          placeholder="Ví dụ: Kế hoạch tổ chức Lễ Khai giảng và thời gian biểu..."
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 focus:outline-hidden focus:border-red-600"
                          required
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          Đối tượng áp dụng:
                        </label>
                        <select
                          value={annCategory}
                          onChange={(e) => setAnnCategory(e.target.value as Announcement['category'])}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 bg-white"
                        >
                          <option value="all">Thông báo chung toàn trường</option>
                          <option value="parents">Dành cho Phụ huynh học sinh</option>
                          <option value="teachers">Dành cho Cán bộ, Giáo viên</option>
                          <option value="admission">Công tác Tuyển sinh</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          Nội dung thông báo: *
                        </label>
                        <textarea
                          rows={5}
                          value={annContent}
                          onChange={(e) => setAnnContent(e.target.value)}
                          placeholder="Nội dung chi tiết thông báo..."
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                          required
                        />
                      </div>

                      <div>
                        <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={annIsUrgent}
                            onChange={(e) => setAnnIsUrgent(e.target.checked)}
                          />
                          <span className="text-red-700 font-bold">Đánh dấu là thông báo khẩn / quan trọng</span>
                        </label>
                      </div>

                      {annFormError && (
                        <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-1.5">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{annFormError}</span>
                        </div>
                      )}

                      <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => { setIsCreatingAnn(false); setAnnFormError(''); }}
                          className="px-3 py-1.5 rounded-lg bg-slate-200"
                        >
                          Hủy
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-1.5 rounded-lg bg-red-600 text-white font-bold"
                        >
                          Đăng thông báo
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* TAB 4: EDUCATIONAL ACTIVITIES MANAGEMENT */}
              {currentTab === 'activities' && (
                <div className="space-y-5">
                  {!isCreatingActivity ? (
                    <>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h3 className="text-base font-bold text-slate-900">
                            Quản lý Hoạt động Giáo dục ({activities.length})
                          </h3>
                          <p className="text-xs text-slate-500">
                            Thêm mới, chỉnh sửa hoặc xóa các khối hoạt động giáo dục nổi bật trên trang chủ và mục Hoạt động giáo dục.
                          </p>
                        </div>

                        <button
                          onClick={handleStartCreateActivity}
                          className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer shrink-0"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Thêm hoạt động mới</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        {activities.map((act) => (
                          <div key={act.id} className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col justify-between gap-3">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <span className={`inline-block w-3 h-3 rounded-full ${act.iconColor} mr-2 align-middle`} />
                                  <span className="font-bold text-slate-900 text-sm">{act.title}</span>
                                </div>
                                <div className="flex items-center gap-1 shrink-0">
                                  {confirmDeleteActivityId === act.id ? (
                                    <>
                                      <button
                                        type="button"
                                        onClick={() => { onDeleteActivity(act.id); setConfirmDeleteActivityId(null); }}
                                        className="px-2 py-1 bg-red-600 text-white rounded text-[11px] font-bold cursor-pointer"
                                      >
                                        Xóa
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setConfirmDeleteActivityId(null)}
                                        className="px-2 py-1 bg-slate-200 text-slate-700 rounded text-[11px] font-semibold cursor-pointer"
                                      >
                                        Hủy
                                      </button>
                                    </>
                                  ) : (
                                    <>
                                      <button
                                        type="button"
                                        onClick={() => handleStartEditActivity(act)}
                                        className="p-1.5 text-blue-700 hover:bg-blue-50 rounded-md cursor-pointer"
                                        title="Chỉnh sửa"
                                      >
                                        <Edit3 className="w-4 h-4" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setConfirmDeleteActivityId(act.id)}
                                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-md cursor-pointer"
                                        title="Xóa"
                                      >
                                        <Trash2 className="w-4 h-4" />
                                      </button>
                                    </>
                                  )}
                                </div>
                              </div>
                              <p className="text-blue-700 font-medium mt-1">{act.subtitle}</p>
                              <p className="text-slate-600 mt-1.5 line-clamp-2">{act.description}</p>
                            </div>
                            <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                              Điểm nhấn: {act.highlights.join(' · ')}
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <form onSubmit={handleSaveActivity} className="space-y-4 text-xs">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                        <h4 className="text-sm font-bold text-slate-900">
                          {editingActivity ? 'Chỉnh sửa Hoạt động Giáo dục' : 'Thêm Hoạt động Giáo dục mới'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => { setIsCreatingActivity(false); setActFormError(''); }}
                          className="px-2.5 py-1 rounded bg-slate-200"
                        >
                          Hủy
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Tên hoạt động: *</label>
                          <input
                            type="text"
                            value={actTitle}
                            onChange={(e) => setActTitle(e.target.value)}
                            placeholder="Ví dụ: Câu lạc bộ Tin học & Sáng tạo"
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                            required
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Khẩu hiệu / Phụ đề:</label>
                          <input
                            type="text"
                            value={actSubtitle}
                            onChange={(e) => setActSubtitle(e.target.value)}
                            placeholder="Ví dụ: Khơi dậy đam mê công nghệ"
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Biểu tượng nhóm:</label>
                          <select
                            value={actIconName}
                            onChange={(e) => setActIconName(e.target.value as EducationActivity['iconName'])}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 bg-white"
                          >
                            <option value="book">Sách vở (Dạy & Học)</option>
                            <option value="flask">Khoa học (Trải nghiệm & STEM)</option>
                            <option value="trophy">Cúp thi đua (Thể thao & Thành tích)</option>
                            <option value="sparkles">Ngôi sao (Đội & Phong trào)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Màu sắc chủ đạo:</label>
                          <select
                            value={actIconColor}
                            onChange={(e) => setActIconColor(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 bg-white"
                          >
                            <option value="bg-blue-600">Xanh dương</option>
                            <option value="bg-emerald-600">Xanh lá cây</option>
                            <option value="bg-amber-500">Vàng cam</option>
                            <option value="bg-red-600">Đỏ cờ</option>
                            <option value="bg-indigo-600">Xanh chàm</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Mô tả chi tiết: *</label>
                        <textarea
                          rows={3}
                          value={actDescription}
                          onChange={(e) => setActDescription(e.target.value)}
                          placeholder="Giới thiệu mục tiêu, nội dung và ý nghĩa của hoạt động..."
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                          required
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          Các điểm nhấn (mỗi dòng 1 ý):
                        </label>
                        <textarea
                          rows={3}
                          value={actHighlightsText}
                          onChange={(e) => setActHighlightsText(e.target.value)}
                          placeholder={'Tiết học số & STEM\nTrải nghiệm thực tế\nKỹ năng làm việc nhóm'}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                        />
                      </div>

                      {actFormError && (
                        <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 flex items-center gap-1.5">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{actFormError}</span>
                        </div>
                      )}

                      <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => { setIsCreatingActivity(false); setActFormError(''); }}
                          className="px-3.5 py-2 rounded-xl bg-slate-200 text-slate-700 font-bold"
                        >
                          Hủy
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          <Save className="w-4 h-4" />
                          <span>Lưu hoạt động</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* TAB 5: RESOURCE LIBRARY MANAGEMENT */}
              {currentTab === 'resources' && (
                <div className="space-y-5">
                  {!isCreatingResource ? (
                    <>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h3 className="text-base font-bold text-slate-900">
                            Quản lý Kho Tài Nguyên Giáo Dục ({resources.length})
                          </h3>
                          <p className="text-xs text-slate-500">
                            Thêm mới, chỉnh sửa hoặc xóa tài liệu học tập, phiếu bài tập và giáo án theo từng Khối lớp (1 - 5).
                          </p>
                        </div>

                        <button
                          onClick={handleStartCreateResource}
                          className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer shrink-0"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Thêm tài liệu mới</span>
                        </button>
                      </div>

                      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden text-xs">
                        <div className="overflow-x-auto">
                          <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                              <tr>
                                <th className="p-3 font-bold">Tên tài liệu</th>
                                <th className="p-3 font-bold">Khối / Môn</th>
                                <th className="p-3 font-bold">Đối tượng</th>
                                <th className="p-3 font-bold">Định dạng</th>
                                <th className="p-3 font-bold text-right">Thao tác</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {resources.map((res) => (
                                <tr key={res.id} className="hover:bg-slate-50">
                                  <td className="p-3 font-bold text-slate-900 max-w-xs truncate">{res.title}</td>
                                  <td className="p-3 text-blue-700 font-semibold">Khối {res.grade} · {res.subject}</td>
                                  <td className="p-3 text-slate-600">{audienceLabels[res.targetAudience]}</td>
                                  <td className="p-3 font-mono text-[11px] text-slate-500">{res.format} ({res.fileSize})</td>
                                  <td className="p-3 text-right space-x-1.5 shrink-0">
                                    {confirmDeleteResourceId === res.id ? (
                                      <span className="inline-flex items-center gap-1.5">
                                        <button
                                          type="button"
                                          onClick={() => { onDeleteResource(res.id); setConfirmDeleteResourceId(null); }}
                                          className="px-2 py-1 bg-red-600 text-white rounded text-[11px] font-bold cursor-pointer"
                                        >
                                          Xóa
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setConfirmDeleteResourceId(null)}
                                          className="px-2 py-1 bg-slate-200 text-slate-700 rounded text-[11px] font-semibold cursor-pointer"
                                        >
                                          Hủy
                                        </button>
                                      </span>
                                    ) : (
                                      <>
                                        <button
                                          type="button"
                                          onClick={() => handleStartEditResource(res)}
                                          className="p-1.5 text-blue-700 hover:bg-blue-50 rounded-md cursor-pointer"
                                          title="Chỉnh sửa"
                                        >
                                          <Edit3 className="w-4 h-4" />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setConfirmDeleteResourceId(res.id)}
                                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-md cursor-pointer"
                                          title="Xóa"
                                        >
                                          <Trash2 className="w-4 h-4" />
                                        </button>
                                      </>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </>
                  ) : (
                    <form onSubmit={handleSaveResource} className="space-y-4 text-xs">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                        <h4 className="text-sm font-bold text-slate-900">
                          {editingResource ? 'Chỉnh sửa tài liệu' : 'Thêm tài liệu học tập mới'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => { setIsCreatingResource(false); setResFormError(''); }}
                          className="px-2.5 py-1 rounded bg-slate-200"
                        >
                          Hủy
                        </button>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Tên tài liệu: *</label>
                        <input
                          type="text"
                          value={resTitle}
                          onChange={(e) => setResTitle(e.target.value)}
                          placeholder="Ví dụ: Đề ôn tập giữa học kỳ I môn Toán lớp 4"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Khối lớp:</label>
                          <select
                            value={resGrade}
                            onChange={(e) => setResGrade(Number(e.target.value))}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900"
                          >
                            {[1, 2, 3, 4, 5].map(g => (
                              <option key={g} value={g}>Khối {g}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Môn học:</label>
                          <select
                            value={resSubject}
                            onChange={(e) => setResSubject(e.target.value as Resource['subject'])}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900"
                          >
                            <option value="Toán">Toán</option>
                            <option value="Tiếng Việt">Tiếng Việt</option>
                            <option value="Tiếng Anh">Tiếng Anh</option>
                            <option value="Khoa học">Khoa học</option>
                            <option value="Tin học">Tin học</option>
                            <option value="Mĩ thuật">Mĩ thuật</option>
                            <option value="Âm nhạc">Âm nhạc</option>
                            <option value="Hoạt động trải nghiệm">Hoạt động trải nghiệm</option>
                          </select>
                        </div>

                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Đối tượng:</label>
                          <select
                            value={resAudience}
                            onChange={(e) => setResAudience(e.target.value as Resource['targetAudience'])}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900"
                          >
                            <option value="student">Học sinh</option>
                            <option value="teacher">Giáo viên</option>
                            <option value="parent">Phụ huynh</option>
                          </select>
                        </div>

                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Định dạng:</label>
                          <select
                            value={resFormat}
                            onChange={(e) => setResFormat(e.target.value as Resource['format'])}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900"
                          >
                            <option value="PDF">PDF</option>
                            <option value="DOCX">DOCX</option>
                            <option value="PPTX">PPTX</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Dung lượng tệp:</label>
                        <input
                          type="text"
                          value={resFileSize}
                          onChange={(e) => setResFileSize(e.target.value)}
                          placeholder="Ví dụ: 2.4 MB"
                          className="w-full sm:w-48 px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Mô tả tài liệu: *</label>
                        <textarea
                          rows={3}
                          value={resDescription}
                          onChange={(e) => setResDescription(e.target.value)}
                          placeholder="Mô tả ngắn gọn nội dung và mục đích sử dụng của tài liệu..."
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                          required
                        />
                      </div>

                      {resFormError && (
                        <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 flex items-center gap-1.5">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{resFormError}</span>
                        </div>
                      )}

                      <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => { setIsCreatingResource(false); setResFormError(''); }}
                          className="px-3.5 py-2 rounded-xl bg-slate-200 text-slate-700 font-bold"
                        >
                          Hủy
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          <Save className="w-4 h-4" />
                          <span>Lưu tài liệu</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* TAB 6: SCHEDULE & TIMETABLE MANAGEMENT */}
              {currentTab === 'schedule' && (
                <div className="space-y-5">
                  {/* Sub-tab Switcher */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        Quản lý Lịch Công Tác & Thời Khóa Biểu
                      </h3>
                      <p className="text-xs text-slate-500">
                        Cập nhật lịch công tác tuần và thời khóa biểu từng lớp học để hiển thị trực tiếp trên website.
                      </p>
                    </div>

                    <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl text-xs">
                      <button
                        type="button"
                        onClick={() => { setScheduleSubTab('weekly'); setEditingTimetableDraft(null); setIsAddingClass(false); }}
                        className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 cursor-pointer ${
                          scheduleSubTab === 'weekly' ? 'bg-blue-800 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Lịch công tác tuần ({schedule.length})</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => { setScheduleSubTab('timetable'); setIsCreatingSchedule(false); }}
                        className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 cursor-pointer ${
                          scheduleSubTab === 'timetable' ? 'bg-blue-800 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>Thời khóa biểu các lớp ({timetables.length})</span>
                      </button>
                    </div>
                  </div>

                  {/* SUB-TAB A: WEEKLY SCHEDULE */}
                  {scheduleSubTab === 'weekly' && (
                    !isCreatingSchedule ? (
                      <div className="space-y-4">
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={handleStartCreateSchedule}
                            className="px-4 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                            <span>Thêm ngày lịch công tác</span>
                          </button>
                        </div>

                        <div className="space-y-2.5 text-xs">
                          {schedule.map((item) => (
                            <div key={item.id} className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                              <div className="space-y-1 flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-extrabold text-blue-900 text-sm">{item.dayOfWeek}</span>
                                  <span className="text-slate-400">·</span>
                                  <span className="font-mono text-slate-600">{item.date}</span>
                                  <span className="text-slate-400">·</span>
                                  <span className="text-blue-700 font-semibold">Chủ trì: {item.host}</span>
                                </div>
                                <p className="text-slate-800"><strong>Sáng:</strong> {item.morningTask}</p>
                                <p className="text-slate-700"><strong>Chiều:</strong> {item.afternoonTask}</p>
                                <p className="text-[11px] text-slate-500">
                                  Thành phần: {item.participants} · Địa điểm: {item.location}
                                </p>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                {confirmDeleteScheduleId === item.id ? (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => { onDeleteScheduleItem(item.id); setConfirmDeleteScheduleId(null); }}
                                      className="px-2 py-1 bg-red-600 text-white rounded text-[11px] font-bold cursor-pointer"
                                    >
                                      Xóa
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteScheduleId(null)}
                                      className="px-2 py-1 bg-slate-200 text-slate-700 rounded text-[11px] font-semibold cursor-pointer"
                                    >
                                      Hủy
                                    </button>
                                  </>
                                ) : (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => handleStartEditSchedule(item)}
                                      className="p-1.5 text-blue-700 hover:bg-blue-50 rounded-md cursor-pointer"
                                      title="Chỉnh sửa lịch"
                                    >
                                      <Edit3 className="w-4 h-4" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteScheduleId(item.id)}
                                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-md cursor-pointer"
                                      title="Xóa"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleSaveSchedule} className="space-y-4 text-xs">
                        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                          <h4 className="font-bold text-slate-900 text-sm">
                            {editingScheduleItem ? 'Chỉnh sửa Lịch công tác' : 'Thêm Lịch công tác mới'}
                          </h4>
                          <button
                            type="button"
                            onClick={() => { setIsCreatingSchedule(false); setSchFormError(''); }}
                            className="px-2.5 py-1 rounded bg-slate-200"
                          >
                            Hủy
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Thứ trong tuần:</label>
                            <select
                              value={schDayOfWeek}
                              onChange={(e) => setSchDayOfWeek(e.target.value)}
                              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900"
                            >
                              {['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'].map(d => (
                                <option key={d} value={d}>{d}</option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Ngày (dd/mm/yyyy): *</label>
                            <input
                              type="text"
                              value={schDate}
                              onChange={(e) => setSchDate(e.target.value)}
                              placeholder="Ví dụ: 09/11/2026"
                              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Công việc Buổi sáng: *</label>
                          <textarea
                            rows={2}
                            value={schMorning}
                            onChange={(e) => setSchMorning(e.target.value)}
                            placeholder="Ví dụ: 7h15: Chào cờ đầu tuần. Dạy học chính khóa..."
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                            required
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Công việc Buổi chiều:</label>
                          <textarea
                            rows={2}
                            value={schAfternoon}
                            onChange={(e) => setSchAfternoon(e.target.value)}
                            placeholder="Ví dụ: 14h00: Sinh hoạt chuyên môn các tổ khối..."
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Thành phần:</label>
                            <input
                              type="text"
                              value={schParticipants}
                              onChange={(e) => setSchParticipants(e.target.value)}
                              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                            />
                          </div>
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Địa điểm:</label>
                            <input
                              type="text"
                              value={schLocation}
                              onChange={(e) => setSchLocation(e.target.value)}
                              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                            />
                          </div>
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Chủ trì:</label>
                            <input
                              type="text"
                              value={schHost}
                              onChange={(e) => setSchHost(e.target.value)}
                              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                            />
                          </div>
                        </div>

                        {schFormError && (
                          <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 flex items-center gap-1.5">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            <span>{schFormError}</span>
                          </div>
                        )}

                        <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => { setIsCreatingSchedule(false); setSchFormError(''); }}
                            className="px-3.5 py-2 rounded-xl bg-slate-200 text-slate-700 font-bold"
                          >
                            Hủy
                          </button>
                          <button
                            type="submit"
                            className="px-5 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-bold flex items-center gap-1.5 cursor-pointer"
                          >
                            <Save className="w-4 h-4" />
                            <span>Lưu lịch công tác</span>
                          </button>
                        </div>
                      </form>
                    )
                  )}

                  {/* SUB-TAB B: TIMETABLES */}
                  {scheduleSubTab === 'timetable' && (
                    <div className="space-y-4 text-xs">
                      {/* Class Toolbar */}
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-slate-700">Chọn lớp:</span>
                          {timetables.map((t) => (
                            <button
                              key={t.classId}
                              type="button"
                              onClick={() => { setSelectedTtClassId(t.classId); setEditingTimetableDraft(null); setIsAddingClass(false); }}
                              className={`px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                                activeTimetable?.classId === t.classId
                                  ? 'bg-blue-800 text-white'
                                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              Lớp {t.classId} (Khối {t.grade})
                            </button>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => { setIsAddingClass(true); setEditingTimetableDraft(null); setTtFormError(''); }}
                          className="px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Thêm lớp mới</span>
                        </button>
                      </div>

                      {/* Add New Class Form */}
                      {isAddingClass && (
                        <form onSubmit={handleCreateNewClass} className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="font-bold text-emerald-950">Tạo Thời khóa biểu cho lớp mới</h4>
                            <button type="button" onClick={() => setIsAddingClass(false)} className="text-slate-500 hover:text-slate-800">Đóng</button>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                            <div>
                              <label className="block font-bold text-slate-700 mb-1">Khối lớp:</label>
                              <select
                                value={newClassGrade}
                                onChange={(e) => setNewClassGrade(Number(e.target.value))}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900"
                              >
                                {[1, 2, 3, 4, 5].map(g => <option key={g} value={g}>Khối {g}</option>)}
                              </select>
                            </div>
                            <div>
                              <label className="block font-bold text-slate-700 mb-1">Tên lớp (ví dụ 1B, 2A, 4B):</label>
                              <input
                                type="text"
                                value={newClassName}
                                onChange={(e) => setNewClassName(e.target.value)}
                                placeholder="Ví dụ: 2A"
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900"
                                required
                              />
                            </div>
                            <button
                              type="submit"
                              className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold cursor-pointer"
                            >
                              Tạo & Sửa tiết học
                            </button>
                          </div>
                          {ttFormError && (
                            <p className="text-red-600 font-semibold">{ttFormError}</p>
                          )}
                        </form>
                      )}

                      {/* Active Class Preview or Edit Grid */}
                      {editingTimetableDraft ? (
                        <form onSubmit={handleSaveTimetableDraft} className="space-y-4">
                          <div className="flex items-center justify-between bg-blue-50 p-3 rounded-xl border border-blue-200">
                            <div>
                              <h4 className="font-extrabold text-blue-950 text-sm">
                                Đang chỉnh sửa Thời khóa biểu Lớp {editingTimetableDraft.classId} (Khối {editingTimetableDraft.grade})
                              </h4>
                              <p className="text-[11px] text-blue-700">
                                Nhập tên môn học và giáo viên giảng dạy cho từng tiết trong tuần rồi bấm Lưu.
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingTimetableDraft(null)}
                                className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold"
                              >
                                Hủy
                              </button>
                              <button
                                type="submit"
                                className="px-4 py-1.5 rounded-lg bg-blue-800 hover:bg-blue-900 text-white font-bold flex items-center gap-1.5 cursor-pointer"
                              >
                                <Save className="w-3.5 h-3.5" />
                                <span>Lưu TKB lớp {editingTimetableDraft.classId}</span>
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
                            {editingTimetableDraft.schedule.map((dayPlan, dayIdx) => (
                              <div key={dayPlan.day} className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                                <div className="bg-blue-900 text-white text-center py-2 font-bold">
                                  {dayPlan.day}
                                </div>
                                <div className="p-2.5 space-y-2.5">
                                  {dayPlan.periods.map((p, pIdx) => (
                                    <div key={p.period} className="bg-white p-2 rounded-lg border border-slate-200 space-y-1.5">
                                      <div className="text-[10px] font-bold text-slate-400">Tiết {p.period}</div>
                                      <input
                                        type="text"
                                        value={p.subject}
                                        onChange={(e) => handlePeriodChange(dayIdx, pIdx, 'subject', e.target.value)}
                                        placeholder="Môn học"
                                        className="w-full px-2 py-1 rounded border border-slate-200 text-xs font-semibold text-slate-900"
                                      />
                                      <input
                                        type="text"
                                        value={p.teacher}
                                        onChange={(e) => handlePeriodChange(dayIdx, pIdx, 'teacher', e.target.value)}
                                        placeholder="Giáo viên"
                                        className="w-full px-2 py-1 rounded border border-slate-200 text-[11px] text-slate-600"
                                      />
                                    </div>
                                  ))}
                                  <div className="flex items-center justify-between gap-1 pt-1">
                                    <button
                                      type="button"
                                      onClick={() => handleAddPeriodToDay(dayIdx)}
                                      className="flex-1 py-1 rounded bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-[11px]"
                                    >
                                      + Tiết
                                    </button>
                                    {dayPlan.periods.length > 1 && (
                                      <button
                                        type="button"
                                        onClick={() => handleRemoveLastPeriodFromDay(dayIdx)}
                                        className="px-2 py-1 rounded bg-red-50 hover:bg-red-100 text-red-600 font-semibold text-[11px]"
                                      >
                                        - Bớt
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </form>
                      ) : activeTimetable ? (
                        <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                            <div>
                              <h4 className="font-extrabold text-blue-950 text-sm">
                                Thời khóa biểu Lớp {activeTimetable.classId} (Khối {activeTimetable.grade})
                              </h4>
                              <p className="text-[11px] text-slate-500">Hiển thị từ Thứ Hai đến Thứ Sáu</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleStartEditTimetable(activeTimetable)}
                                className="px-3.5 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-bold flex items-center gap-1.5 cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                <span>Chỉnh sửa các tiết học</span>
                              </button>
                              {confirmDeleteClassId === activeTimetable.classId ? (
                                <span className="inline-flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onDeleteTimetableClass(activeTimetable.classId);
                                      setConfirmDeleteClassId(null);
                                    }}
                                    className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white font-bold cursor-pointer"
                                  >
                                    Xác nhận xóa
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteClassId(null)}
                                    className="px-2.5 py-1.5 rounded-lg bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                                  >
                                    Hủy
                                  </button>
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteClassId(activeTimetable.classId)}
                                  className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 font-bold flex items-center gap-1 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>Xóa lớp</span>
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                            {activeTimetable.schedule.map((d) => (
                              <div key={d.day} className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/70">
                                <div className="bg-blue-800 text-white text-center py-1.5 font-bold">{d.day}</div>
                                <div className="p-2 space-y-1.5">
                                  {d.periods.map((p) => (
                                    <div key={p.period} className="bg-white p-2 rounded border border-slate-100">
                                      <span className="text-[10px] font-bold text-slate-400">Tiết {p.period}</span>
                                      <p className="font-bold text-slate-900 truncate">{p.subject}</p>
                                      <p className="text-[11px] text-slate-500 truncate">{p.teacher}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="p-8 text-center bg-slate-50 rounded-xl text-slate-500">
                          Chưa có thời khóa biểu lớp nào. Hãy bấm "+ Thêm lớp mới".
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 7: SCHOOL ADMINISTRATIVE SETTINGS */}
              {currentTab === 'settings' && (
                <form onSubmit={handleSaveSettings} className="space-y-4 max-w-xl text-xs">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Cập nhật Thông tin Hành chính Nhà trường
                    </h3>
                    <p className="text-slate-500 mt-0.5">
                      Khi có thông tin chính thức, người quản trị cập nhật tại đây và website sẽ tự động cập nhật ngay lập tức.
                    </p>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-blue-600" />
                      <span>Địa chỉ chính thức của trường:</span>
                    </label>
                    <input
                      type="text"
                      value={stAddress}
                      onChange={(e) => setStAddress(e.target.value)}
                      placeholder="Ví dụ: Xã Bình Sơn, tỉnh Quảng Ngãi"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-blue-600" />
                        <span>Số điện thoại / Đường dây nóng:</span>
                      </label>
                      <input
                        type="text"
                        value={stPhone}
                        onChange={(e) => setStPhone(e.target.value)}
                        placeholder="Ví dụ: 0255.3851.xxx"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-blue-600" />
                        <span>Hòm thư điện tử (Email):</span>
                      </label>
                      <input
                        type="text"
                        value={stEmail}
                        onChange={(e) => setStEmail(e.target.value)}
                        placeholder="Ví dụ: c1so1binhson@quangngai.edu.vn"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5 text-blue-600" />
                      <span>Họ và tên Hiệu trưởng:</span>
                    </label>
                    <input
                      type="text"
                      value={stPrincipal}
                      onChange={(e) => setStPrincipal(e.target.value)}
                      placeholder="Nhập tên Hiệu trưởng khi có quyết định chính thức"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                    />
                  </div>

                  {settingsSuccess && (
                    <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      <span>Đã cập nhật thông tin nhà trường thành công!</span>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 text-white font-bold flex items-center gap-2 cursor-pointer shadow-sm"
                    >
                      <Save className="w-4 h-4" />
                      <span>Lưu thông tin hành chính</span>
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
