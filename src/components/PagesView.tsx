import React, { useState } from 'react';
import { 
  Building2, 
  Users, 
  GraduationCap, 
  MapPin, 
  Phone, 
  Mail, 
  CheckCircle, 
  Send, 
  FileText, 
  HelpCircle,
  Calendar,
  Sparkles,
  Info,
  AlertCircle
} from 'lucide-react';
import { PageView } from '../types';
import { SCHOOL_INFO } from '../data/initialData';

interface PagesViewProps {
  page: PageView;
  onNavigate: (page: PageView) => void;
  schoolSettings: typeof SCHOOL_INFO;
}

export const PagesView: React.FC<PagesViewProps> = ({ page, onNavigate, schoolSettings }) => {
  // Contact Form state
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);
  const [contactError, setContactError] = useState('');

  // Admission form state
  const [childName, setChildName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [admissionSuccess, setAdmissionSuccess] = useState(false);
  const [admissionError, setAdmissionError] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderPhone.trim() || !message.trim()) {
      setContactError('Vui lòng điền họ tên, số điện thoại và nội dung tin nhắn.');
      return;
    }
    setContactError('');
    setSentSuccess(true);
    setSenderName('');
    setSenderPhone('');
    setSenderEmail('');
    setMessage('');
    setTimeout(() => setSentSuccess(false), 4000);
  };

  const handleAdmissionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!childName.trim() || !parentName.trim() || !parentPhone.trim()) {
      setAdmissionError('Vui lòng điền đầy đủ thông tin học sinh và phụ huynh.');
      return;
    }
    setAdmissionError('');
    setAdmissionSuccess(true);
    setChildName('');
    setBirthDate('');
    setParentName('');
    setParentPhone('');
    setTimeout(() => setAdmissionSuccess(false), 5000);
  };

  if (page === 'gioi-thieu' || page === 'co-cau-to-chuc') {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" />
            <span>THÔNG TIN NHÀ TRƯỜNG</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Giới Thiệu & Cơ Cấu Tổ Chức
          </h1>
          <p className="text-slate-600 text-sm max-w-2xl mx-auto">
            {schoolSettings.name} — Nơi khởi nguồn tri thức và nuôi dưỡng những ước mơ tuổi thơ.
          </p>
        </div>

        {/* Administrative Note */}
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Ghi chú hành chính về cơ cấu lãnh đạo:</p>
            <p className="text-amber-800 mt-0.5">
              Thông tin chi tiết về Ban Giám hiệu, logo chính thức và thông tin nhân sự sẽ được cập nhật bổ sung theo quyết định phân công chính thức của cấp có thẩm quyền.
            </p>
          </div>
        </div>

        {/* 1. Sứ mệnh, Tầm nhìn, Giá trị */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-base font-bold text-blue-900 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              <span>Sứ Mệnh Giáo Dục</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
              Xây dựng môi trường giáo dục tiểu học thân thiện, an toàn, hiện đại; giúp học sinh phát triển toàn diện cả về phẩm chất và năng lực; rèn luyện thói quen tự học, sáng tạo, trung thực và giàu lòng nhân ái.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-base font-bold text-emerald-800 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
              <span>Mục Tiêu Phát Triển</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
              Duy trì và nâng cao chất lượng Trường đạt chuẩn quốc gia; đổi mới công tác quản lý và chuyển đổi số trong giáo dục; tạo điều kiện tối ưu để mỗi cán bộ, giáo viên và học sinh phát huy tối đa năng lực sư phạm và tiềm năng sáng tạo.
            </p>
          </div>
        </div>

        {/* 2. Sơ đồ cơ cấu tổ chức */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
          <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
            Sơ Đồ Cơ Cấu Tổ Chức Bộ Máy Nhà Trường
          </h2>

          <div className="space-y-4">
            {/* Level 1: Chi bộ & BGH */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs flex flex-col justify-between">
                <div>
                  <p className="font-extrabold text-blue-900 uppercase">1. Chi bộ Đảng</p>
                  <p className="text-slate-600 mt-1">Lãnh đạo toàn diện mọi hoạt động chính trị, chuyên môn và phong trào của nhà trường.</p>
                </div>
                <div className="mt-3 rounded-lg overflow-hidden border border-blue-100 shadow-2xs">
                  <img
                    src="/assets/aistudio/825278685_1583989207074932_6350523087177219580_n_39c84505.jpg"
                    alt="Chi bộ Trường Tiểu học số 1 Bình Sơn"
                    className="w-full h-36 object-cover"
                  />
                  <p className="p-1 bg-white text-[10px] text-slate-500 text-center italic">Hội nghị Chi bộ Trường Tiểu học số 1 Bình Sơn</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs flex flex-col justify-between">
                <div>
                  <p className="font-extrabold text-blue-900 uppercase">2. Ban Giám Hiệu & Hội Đồng Sư Phạm</p>
                  <p className="text-slate-700 mt-1"><strong>Hiệu trưởng:</strong> {schoolSettings.principal}</p>
                  <p className="text-slate-600"><strong>Phó Hiệu trưởng:</strong> Phụ trách Chuyên môn & Cơ sở vật chất</p>
                </div>
                <div className="mt-3 rounded-lg overflow-hidden border border-blue-100 shadow-2xs">
                  <img
                    src="/assets/aistudio/825278367_1583705280436658_8025302260431452131_n_e81a643c.jpg"
                    alt="Hội nghị Cán bộ, viên chức và người lao động"
                    className="w-full h-36 object-cover"
                  />
                  <p className="p-1 bg-white text-[10px] text-slate-500 text-center italic">Hội nghị Cán bộ, Viên chức và Người lao động</p>
                </div>
              </div>
            </div>

            {/* Level 2: Đoàn thể */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <p className="font-bold text-slate-800">Công đoàn Cơ sở</p>
                <p className="text-[11px] text-slate-500 mt-1">Chăm lo quyền lợi cán bộ, giáo viên, nhân viên.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <p className="font-bold text-slate-800">Liên đội TNTP Hồ Chí Minh</p>
                <p className="text-[11px] text-slate-500 mt-1">Tổ chức hoạt động Đội và phong trào thiếu nhi.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <p className="font-bold text-slate-800">Ban Đại diện CMHS</p>
                <p className="text-[11px] text-slate-500 mt-1">Cầu nối phối hợp giữa gia đình và nhà trường.</p>
              </div>
            </div>

            {/* Level 3: Các tổ chuyên môn */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <p className="font-bold text-slate-800 uppercase">3. Các Tổ Chuyên môn và Văn phòng</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-slate-700">
                <div className="p-2 bg-white rounded border border-slate-200">
                  <p className="font-bold text-blue-800">• Tổ Chuyên môn 1, 2, 3</p>
                  <p className="text-[11px] text-slate-500">Giáo viên phụ trách khối lớp 1, 2, 3</p>
                </div>
                <div className="p-2 bg-white rounded border border-slate-200">
                  <p className="font-bold text-blue-800">• Tổ Chuyên môn 4, 5</p>
                  <p className="text-[11px] text-slate-500">Giáo viên phụ trách khối lớp 4, 5</p>
                </div>
                <div className="p-2 bg-white rounded border border-slate-200">
                  <p className="font-bold text-blue-800">• Tổ Văn phòng & Y tế</p>
                  <p className="text-[11px] text-slate-500">Kế toán, Văn thư, Thư viện, Y tế, Bảo vệ</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (page === 'tuyen-sinh') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CỔNG TUYỂN SINH TRỰC TUYẾN</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Kế Hoạch & Đăng Ký Tuyển Sinh Vào Lớp 1
          </h1>
          <p className="text-slate-600 text-sm max-w-xl mx-auto">
            Năm học 2026 - 2027. Hướng dẫn chi tiết thủ tục, hồ sơ và đăng ký xét tuyển trực tuyến cho học sinh chuẩn bị vào lớp 1.
          </p>
        </div>

        {/* Admission criteria box */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Đối tượng và độ tuổi quy định</span>
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-600">
              <li>• Trẻ 6 tuổi có hộ khẩu thường trú hoặc tạm trú đúng tuyến quy định.</li>
              <li>• Trẻ em khuyết tật, hoàn cảnh khó khăn có thể vào học lớp 1 ở độ tuổi từ 7 đến 9 tuổi.</li>
              <li>• Đảm bảo 100% trẻ trong độ tuổi trên địa bàn được đến trường.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600" />
              <span>Hồ sơ tuyển sinh gồm có</span>
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-600">
              <li>• Phiếu đăng ký dự tuyển vào lớp 1 (theo mẫu của trường).</li>
              <li>• Bản sao Giấy khai sinh hợp lệ (kèm bản chính để đối chiếu).</li>
              <li>• Giấy xác nhận thông tin cư trú hoặc Mã định danh cá nhân của học sinh.</li>
            </ul>
          </div>
        </div>

        {/* Online Registration Form */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-md space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Phiếu Đăng Ký Tư Vấn & Nhập Học Trực Tuyến
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Phụ huynh điền thông tin bên dưới, Ban Tuyển sinh nhà trường sẽ liên hệ xác nhận và hướng dẫn hoàn thiện hồ sơ.
            </p>
          </div>

          <form onSubmit={handleAdmissionSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Họ và tên học sinh: *
                </label>
                <input
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Văn An"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 focus:outline-hidden focus:border-blue-700"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Ngày tháng năm sinh của bé: *
                </label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 focus:outline-hidden focus:border-blue-700"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Họ và tên cha / mẹ / người giám hộ: *
                </label>
                <input
                  type="text"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Văn Bình"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 focus:outline-hidden focus:border-blue-700"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Số điện thoại liên hệ chính: *
                </label>
                <input
                  type="tel"
                  value={parentPhone}
                  onChange={(e) => setParentPhone(e.target.value)}
                  placeholder="Ví dụ: 0912.xxx.xxx"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 focus:outline-hidden focus:border-blue-700"
                  required
                />
              </div>
            </div>

            {admissionError && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{admissionError}</span>
              </div>
            )}

            {admissionSuccess && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Gửi phiếu đăng ký thành công! Ban Tuyển sinh nhà trường sẽ liên hệ sớm nhất.</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-blue-800 hover:bg-blue-900 text-white font-bold transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Gửi Phiếu Đăng Ký Tuyển Sinh</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Page: lien-he
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
          <Phone className="w-3.5 h-3.5" />
          <span>LIÊN HỆ & GÓP Ý</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Thông Tin Liên Hệ & Tiếp Nhận Ý Kiến
        </h1>
        <p className="text-slate-600 text-sm max-w-xl mx-auto">
          Nhà trường luôn lắng nghe và trân trọng mọi ý kiến đóng góp quý báu từ Quý phụ huynh, thầy cô và nhân dân.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Info Column */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4 text-xs">
            <h3 className="text-sm font-bold text-blue-950 uppercase tracking-wide border-b border-slate-100 pb-2">
              Thông Tin Hành Chính
            </h3>

            <div className="space-y-3 text-slate-700">
              <div className="flex items-start gap-3">
                <Building2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-900">Đơn vị chủ quản:</p>
                  <p>{schoolSettings.governingBody}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-900">Địa chỉ trường:</p>
                  <p>{schoolSettings.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-900">Số điện thoại liên hệ:</p>
                  <p>{schoolSettings.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-900">Hòm thư điện tử (Email):</p>
                  <p>{schoolSettings.email}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200 text-xs text-blue-950 space-y-2">
            <p className="font-bold">Thời gian tiếp công dân & phụ huynh:</p>
            <p>• Buổi sáng: Từ 07h30 đến 11h00 (Thứ Hai đến Thứ Sáu)</p>
            <p>• Buổi chiều: Từ 14h00 đến 16h30 (Thứ Hai đến Thứ Sáu)</p>
            <p className="text-[11px] text-blue-700 italic">Thứ Bảy, Chủ Nhật và ngày lễ nghỉ theo quy định.</p>
          </div>
        </div>

        {/* Feedback Form */}
        <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-md space-y-4">
          <h3 className="text-base font-bold text-slate-900">
            Hòm Thư Góp Ý Trực Tuyến
          </h3>
          <p className="text-xs text-slate-500">
            Mọi thông tin phản ánh sẽ được Ban Giám hiệu tiếp nhận và xử lý bảo mật.
          </p>

          <form onSubmit={handleContactSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Họ và tên của bạn: *
              </label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Ví dụ: Nguyễn Văn A"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Số điện thoại: *
                </label>
                <input
                  type="tel"
                  value={senderPhone}
                  onChange={(e) => setSenderPhone(e.target.value)}
                  placeholder="0912.xxx.xxx"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Email (nếu có):
                </label>
                <input
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Nội dung ý kiến, góp ý: *
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Nhập nội dung ý kiến hoặc câu hỏi của Quý vị..."
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                required
              />
            </div>

            {contactError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{contactError}</span>
              </div>
            )}

            {sentSuccess && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Ý kiến của bạn đã được gửi thành công đến Ban Giám hiệu!</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-blue-800 hover:bg-blue-900 text-white font-bold shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Gửi ý kiến đóng góp</span>
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
