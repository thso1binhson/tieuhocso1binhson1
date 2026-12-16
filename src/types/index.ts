export interface Article {
  id: string;
  title: string;
  slug: string;
  category: 'tin-nha-truong' | 'chuyen-mon' | 'hoat-dong-doi' | 'trai-nghiem';
  categoryLabel: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  views: number;
  isFeatured?: boolean;
  status: 'published' | 'draft' | 'hidden';
  badgeColor?: string;
  imageUrl?: string;
}

export interface Announcement {
  id: string;
  title: string;
  category: 'all' | 'parents' | 'teachers' | 'admission';
  categoryLabel: string;
  publishedAt: string;
  content: string;
  isUrgent?: boolean;
  attachments?: {
    name: string;
    size: string;
    type: 'pdf' | 'doc' | 'xls';
  }[];
}

export interface Resource {
  id: string;
  title: string;
  grade: number; // 1 to 5
  subject: 'Toán' | 'Tiếng Việt' | 'Tiếng Anh' | 'Khoa học' | 'Tin học' | 'Mĩ thuật' | 'Âm nhạc' | 'Hoạt động trải nghiệm';
  targetAudience: 'student' | 'teacher' | 'parent';
  format: 'PDF' | 'DOCX' | 'PPTX';
  fileSize: string;
  downloads: number;
  description: string;
  uploadedAt: string;
}

export interface ScheduleItem {
  id: string;
  dayOfWeek: string; // Thứ Hai, Thứ Ba...
  date: string;
  morningTask: string;
  afternoonTask: string;
  participants: string;
  location: string;
  host: string;
}

export interface TimetableClass {
  grade: number;
  classId: string; // '1A', '1B', '2A'...
  schedule: {
    day: string;
    periods: {
      period: number;
      subject: string;
      teacher: string;
    }[];
  }[];
}

export interface MediaItem {
  id: string;
  title: string;
  album: string;
  type: 'photo' | 'video';
  date: string;
  count?: number;
  duration?: string;
  description: string;
  thumbnail?: string;
}

export interface Achievement {
  id: string;
  title: string;
  category: 'truong' | 'giao-vien' | 'hoc-sinh';
  categoryLabel: string;
  year: string;
  description: string;
  badge?: string;
}

export interface EducationActivity {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'book' | 'flask' | 'trophy' | 'sparkles';
  iconColor: string;
  description: string;
  highlights: string[];
}

export type PageView = 
  | 'home' 
  | 'gioi-thieu' 
  | 'co-cau-to-chuc' 
  | 'tin-tuc' 
  | 'thong-bao' 
  | 'hoat-dong' 
  | 'tai-nguyen' 
  | 'thoi-khoa-bieu' 
  | 'lich-cong-tac' 
  | 'thu-vien' 
  | 'tuyen-sinh' 
  | 'lien-he'
  | 'admin';
