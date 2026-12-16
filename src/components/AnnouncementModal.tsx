import React, { useState } from 'react';
import { 
  X, 
  Bell, 
  Calendar, 
  Download, 
  FileText, 
  Printer, 
  AlertCircle,
  CheckCircle,
  Building2,
  Check
} from 'lucide-react';
import { Announcement } from '../types';
import { SCHOOL_INFO } from '../data/initialData';

interface AnnouncementModalProps {
  announcement: Announcement | null;
  onClose: () => void;
}

export const AnnouncementModal: React.FC<AnnouncementModalProps> = ({
  announcement,
  onClose
}) => {
  const [downloadedFile, setDownloadedFile] = useState<string | null>(null);

  if (!announcement) return null;

  const handleDownload = (filename: string) => {
    setDownloadedFile(filename);
    setTimeout(() => {
      setDownloadedFile(null);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8 flex flex-col max-h-[90vh]">
        
        {/* Top Control Bar */}
        <div className="p-3 sm:p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between no-print">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-red-600" />
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Văn bản thông báo
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="p-1.5 text-slate-600 hover:text-blue-800 hover:bg-slate-200 rounded-lg transition-colors"
              title="In thông báo"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Official Document Layout */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          
          {/* Official Letterhead */}
          <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4 text-center sm:text-left">
            <div>
              <p className="text-[11px] font-bold uppercase text-slate-500">
                {SCHOOL_INFO.governingBody}
              </p>
              <p className="text-xs font-extrabold uppercase text-blue-900">
                {SCHOOL_INFO.name}
              </p>
              <p className="text-[10px] text-slate-400">Số: .../TB-THBS1</p>
            </div>

            <div className="text-center sm:text-right">
              <p className="text-[11px] font-bold uppercase text-slate-900">
                CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
              </p>
              <p className="text-[10px] font-medium text-slate-700">
                Độc lập - Tự do - Hạnh phúc
              </p>
              <p className="text-[10px] text-slate-400 italic mt-1">
                Bình Sơn, ngày {announcement.publishedAt}
              </p>
            </div>
          </div>

          {/* Title & Urgent Badge */}
          <div className="text-center space-y-2">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 uppercase tracking-tight leading-snug">
              THÔNG BÁO
            </h2>
            <h3 className="text-sm sm:text-base font-bold text-blue-900">
              V/v: {announcement.title}
            </h3>

            {announcement.isUrgent && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                <AlertCircle className="w-3.5 h-3.5 text-red-600" />
                <span>Thông báo khẩn / Cần lưu ý đặc biệt</span>
              </div>
            )}
          </div>

          {/* Content Body */}
          <div className="text-xs sm:text-sm text-slate-800 leading-relaxed space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <p className="font-semibold text-slate-900">Kính gửi:</p>
            <p className="pl-4 italic text-slate-700">
              - Toàn thể Cán bộ, Giáo viên, Nhân viên nhà trường;<br />
              - Quý Cha mẹ học sinh và các em Học sinh.
            </p>
            <div className="pt-2 text-justify">
              {announcement.content}
            </div>
            <p className="pt-2 text-slate-700">
              Đề nghị các bộ phận liên quan nghiêm túc triển khai thực hiện đúng kế hoạch đề ra.
            </p>
          </div>

          {/* Attachments Section */}
          {announcement.attachments && announcement.attachments.length > 0 && (
            <div className="space-y-3 border-t border-slate-200 pt-4">
              <p className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-blue-700" />
                <span>Tài liệu đính kèm ({announcement.attachments.length}):</span>
              </p>

              <div className="space-y-2">
                {announcement.attachments.map((file, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-blue-50/60 border border-blue-100 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      <FileText className="w-4 h-4 text-red-500 shrink-0" />
                      <div>
                        <p className="font-bold text-slate-900 truncate">{file.name}</p>
                        <p className="text-[10px] text-slate-500 font-mono">Dung lượng: {file.size}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDownload(file.name)}
                      className="px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                    >
                      {downloadedFile === file.name ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-300" />
                          <span>Đã tải xuống</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" />
                          <span>Tải về</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Signatures */}
          <div className="pt-6 border-t border-slate-200 flex justify-between items-start text-xs text-slate-500">
            <div>
              <p className="font-bold text-slate-700">Nơi nhận:</p>
              <p className="text-[11px]">- Như trên;</p>
              <p className="text-[11px]">- Lưu: VT, BGH.</p>
            </div>

            <div className="text-right">
              <p className="font-bold text-slate-800 uppercase">HIỆU TRƯỞNG</p>
              <p className="text-[11px] italic text-slate-400 mt-0.5">(Đã ký và đóng dấu)</p>
              <div className="h-10" />
              <p className="font-bold text-blue-950">{SCHOOL_INFO.principal}</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
