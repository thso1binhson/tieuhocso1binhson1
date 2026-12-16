import { Article, Announcement, Resource, ScheduleItem, TimetableClass, MediaItem, Achievement, EducationActivity } from '../types';

export const SCHOOL_IMAGES = {
  logo: '/assets/aistudio/780140058_1556926993114487_7701321597276588735_n_46edca1f.jpg',
  campusAssembly: '/assets/aistudio/791326731_1565924812214705_3740432129489792440_n_667f7469.jpg',
  partyConference: '/assets/aistudio/825278685_1583989207074932_6350523087177219580_n_39c84505.jpg',
  staffMeeting: '/assets/aistudio/825278367_1583705280436658_8025302260431452131_n_e81a643c.jpg',
  healthAwareness: '/assets/aistudio/827470772_1586131556860697_5134791081961660186_n_e98ef78a.jpg',
  clubExhibition: '/assets/aistudio/825278989_1586142150192971_1389773538412592836_n_1a6876d9.jpg',
  flagSalute: '/assets/aistudio/828650454_1586142110192975_6577053616381271242_n_85d6e58d.jpg',
  youngPioneerCongress: '/assets/aistudio/842678250_1092950283642744_8089166049241103135_n_7c8fcd3b.jpg',
  piggyBankMovement: '/assets/aistudio/861826599_1614118830728636_2358874179279492569_n_601c50d6.jpg',
  artContest: '/assets/aistudio/858402711_1612263580914161_3551073496477438932_n_766cd65a.jpg',
};

export const SCHOOL_INFO = {
  name: 'TRƯỜNG TIỂU HỌC SỐ 1 BÌNH SƠN',
  subName: 'Cổng thông tin điện tử chính thức',
  slogan: 'Lễ phép - Chăm ngoan - Học giỏi · Dạy tốt, học tốt',
  governingBody: 'ỦY BAN NHÂN DÂN XÃ BÌNH SƠN',
  educationDepartment: 'PHÒNG GIÁO DỤC VÀ ĐÀO TẠO',
  address: 'Đang chờ cập nhật thông tin địa chỉ chi tiết theo quyết định của nhà trường',
  phone: 'Đang cập nhật',
  email: 'Đang cập nhật',
  website: 'tieuhocso1binhson.edu.vn',
  principal: 'Đang cập nhật thông tin chính thức',
  vicePrincipals: ['Đang cập nhật thông tin chính thức'],
  foundingYear: 'Chính thức',
  stats: {
    students: '1.250+',
    classes: '32',
    teachers: '65',
    standardRate: '100%',
  }
};

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'Đại hội Liên đội Trường Tiểu học số 1 Bình Sơn Nhiệm kỳ 2026 - 2027 thành công rực rỡ',
    slug: 'dai-hoi-lien-doi-truong-tieu-hoc-so-1-binh-son-2026-2027',
    category: 'hoat-dong-doi',
    categoryLabel: 'Phong trào Đội',
    excerpt: 'Liên đội đã tiến hành tổng kết công tác Đội năm học qua và bầu ra Ban Chỉ huy Liên đội mới với tinh thần trách nhiệm, gương mẫu và nhiệt huyết của thiếu nhi Bình Sơn.',
    content: `Trong không khí thi đua sôi nổi của năm học mới 2026 - 2027, Liên đội Trường Tiểu học số 1 Bình Sơn đã long trọng tổ chức Đại hội Liên đội nhiệm kỳ 2026 - 2027.

Về dự và chỉ đạo Đại hội có đại diện Ban Giám hiệu nhà trường, các thầy cô giáo là phụ trách chi đội cùng các đại biểu đội viên tiêu biểu đại diện cho toàn thể đội viên, nhi đồng trong toàn trường.

Đại hội đã đánh giá kết quả thực hiện công tác Đội và phong trào thiếu nhi năm học vừa qua; đồng thời thống nhất thông qua phương hướng, nhiệm vụ trọng tâm nhiệm kỳ 2026 - 2027 với chủ đề "Thiếu nhi Bình Sơn - Vâng lời Bác dạy - Tự hào truyền thống - Tiếp bước cha anh". Đại hội đã bầu ra Ban Chỉ huy Liên đội mới gồm các bạn đội viên xuất sắc, đủ năng lực và nhiệt tình để dẫn dắt phong trào thiếu nhi của nhà trường ngày càng phát triển vững mạnh.`,
    author: 'Ban Phụ trách Đội',
    publishedAt: '10/10/2026',
    views: 890,
    isFeatured: true,
    status: 'published',
    imageUrl: SCHOOL_IMAGES.youngPioneerCongress,
  },
  {
    id: 'art-2',
    title: 'Hội nghị Chi bộ Trường Tiểu học số 1 Bình Sơn: Quyết tâm đổi mới, nâng cao chất lượng giáo dục toàn diện',
    slug: 'hoi-nghi-chi-bo-truong-tieu-hoc-so-1-binh-son',
    category: 'tin-nha-truong',
    categoryLabel: 'Tin nhà trường',
    excerpt: 'Hội nghị đánh giá công tác lãnh đạo của Chi bộ, đề ra các giải pháp đột phá về chuyển đổi số và nâng cao phẩm chất, năng lực đội ngũ nhà giáo.',
    content: `Chi bộ Trường Tiểu học số 1 Bình Sơn đã tổ chức Hội nghị Đảng viên nhằm tổng kết công tác lãnh đạo chỉ đạo trong thời gian qua và triển khai Nghị quyết phương hướng nhiệm vụ trọng tâm.

Tại Hội nghị, các đồng chí đảng viên đã thẳng thắn thảo luận, đóng góp nhiều ý kiến tâm huyết về công tác xây dựng Đảng, bồi dưỡng chuyên môn nghiệp vụ cho cán bộ, giáo viên, nhân viên; gắn việc học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh với cuộc vận động "Mỗi thầy cô giáo là một tấm gương đạo đức, tự học và sáng tạo".

Chi bộ quyết tâm phát huy vai trò tiền phong, gương mẫu của từng đảng viên, xây dựng tập thể sư phạm đoàn kết, vững mạnh, hoàn thành xuất sắc nhiệm vụ năm học.`,
    author: 'Chi bộ Nhà trường',
    publishedAt: '18/10/2026',
    views: 642,
    isFeatured: true,
    status: 'published',
    imageUrl: SCHOOL_IMAGES.partyConference,
  },
  {
    id: 'art-3',
    title: 'Phát động phong trào "Em làm kế hoạch nhỏ - Nuôi heo đất" năm học 2026 - 2027',
    slug: 'phat-dong-phong-trao-em-lam-ke-hoach-nho-nuoi-heo-dat',
    category: 'hoat-dong-doi',
    categoryLabel: 'Phong trào Đội',
    excerpt: 'Phong trào mang ý nghĩa nhân văn sâu sắc, giáo dục các em đội viên, thiếu niên nhi đồng ý thức tiết kiệm, tình yêu thương và sự sẻ chia cùng các bạn có hoàn cảnh khó khăn.',
    content: `Sáng đầu tuần trong không khí vui tươi, Hội đồng Đội và Liên đội Trường Tiểu học số 1 Bình Sơn đã long trọng tổ chức Lễ phát động phong trào "Em làm kế hoạch nhỏ - Nuôi heo đất" năm học 2026 - 2027.

Tại buổi lễ, đại diện các khối lớp và các chi đội đã trang trọng tiếp nhận những chú heo đất xinh xắn từ tay Ban Giám hiệu và Tổng phụ trách Đội. Số tiền tiết kiệm từ phong trào sẽ được dùng để trao tặng học bổng, đồ dùng học tập và áo ấm cho các bạn học sinh có hoàn cảnh khó khăn vươn lên trong học tập tại trường.`,
    author: 'Tổng phụ trách Đội',
    publishedAt: '26/10/2026',
    views: 750,
    status: 'published',
    imageUrl: SCHOOL_IMAGES.piggyBankMovement,
  },
  {
    id: 'art-4',
    title: 'Sôi nổi Hội thi Vẽ tranh cấp trường với chủ đề "Quê hương trong mắt em" năm học 2026 - 2027',
    slug: 'hoi-thi-ve-tranh-que-huong-trong-mat-em',
    category: 'trai-nghiem',
    categoryLabel: 'Hoạt động trải nghiệm',
    excerpt: 'Hàng trăm bức tranh đầy màu sắc ngây thơ, thể hiện tình yêu tha thiết với mái trường, dòng sông quê hương và thầy cô thân yêu do chính các em học sinh sáng tạo.',
    content: `Trường Tiểu học số 1 Bình Sơn đã tổ chức Hội thi Vẽ tranh cấp trường với chủ đề "Quê hương trong mắt em" năm học 2026 - 2027. 

Hội thi tạo sân chơi lành mạnh, bổ ích, giúp học sinh phát triển năng khiếu hội họa, óc thẩm mỹ và khả năng quan sát tinh tế. Các phòng học tràn ngập sắc màu với những nét vẽ hồn nhiên về cánh đồng lúa chín, biển đảo quê hương, sân trường giờ ra chơi và những người thân yêu. Ban Giám khảo đã chọn lựa những tác phẩm xuất sắc nhất để trao giải và trưng bày tại phòng truyền thống của nhà trường.`,
    author: 'Tổ Nghệ thuật - Thể mỹ',
    publishedAt: '22/10/2026',
    views: 580,
    status: 'published',
    imageUrl: SCHOOL_IMAGES.artContest,
  },
  {
    id: 'art-5',
    title: 'Buổi sinh hoạt chuyên đề: Tuyên truyền An toàn vệ sinh thực phẩm và Phòng chống bệnh Sốt xuất huyết',
    slug: 'tuyen-truyen-an-toan-ve-sinh-thuc-pham-va-sot-xuat-huyet',
    category: 'chuyen-mon',
    categoryLabel: 'Hoạt động chuyên môn',
    excerpt: 'Trang bị cho học sinh các kiến thức cơ bản về ăn chín uống sôi, vệ sinh tay bằng xà phòng, diệt lăng quăng bọ gậy để bảo vệ sức khỏe học đường.',
    content: `Nhằm chủ động phòng chống dịch bệnh và chăm sóc sức khỏe toàn diện cho các em học sinh, Trường Tiểu học số 1 Bình Sơn đã tổ chức buổi sinh hoạt chuyên đề dưới cờ với nội dung: "Tuyên truyền An toàn vệ sinh thực phẩm và Phòng bệnh Sốt xuất huyết".

Cán bộ y tế nhà trường đã hướng dẫn các em các biện pháp thiết thực: rửa tay đúng cách, ăn chín uống sôi, không mua quà vặt không rõ nguồn gốc trước cổng trường, thường xuyên kiểm tra lật úp các dụng cụ chứa nước đọng tại gia đình để diệt bọ gậy, phòng chống muỗi đốt.`,
    author: 'Ban Y tế Học đường',
    publishedAt: '15/10/2026',
    views: 465,
    status: 'published',
    imageUrl: SCHOOL_IMAGES.healthAwareness,
  },
  {
    id: 'art-6',
    title: 'Hội nghị Cán bộ, Viên chức và Người lao động năm học mới thành công tốt đẹp',
    slug: 'hoi-nghi-can-bo-vien-chuc-nguoi-lao-dong',
    category: 'tin-nha-truong',
    categoryLabel: 'Tin nhà trường',
    excerpt: 'Toàn thể hội trường nhất trí cao với Nghị quyết năm học mới, phấn đấu giữ vững danh hiệu trường tiên tiến và nâng cao chất lượng giáo dục mũi nhọn.',
    content: `Hội nghị Cán bộ, Viên chức và Người lao động Trường Tiểu học số 1 Bình Sơn đã diễn ra trong không khí dân chủ, đoàn kết và trí tuệ. Toàn thể đại biểu đã đóng góp ý kiến xây dựng quy chế chi tiêu nội bộ, kế hoạch đổi mới phương pháp giảng dạy, ứng dụng CNTT và chăm lo đời sống tinh thần cho cán bộ, giáo viên, nhân viên nhà trường.`,
    author: 'Công đoàn Nhà trường',
    publishedAt: '05/10/2026',
    views: 520,
    status: 'published',
    imageUrl: SCHOOL_IMAGES.staffMeeting,
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Thông báo về việc tổ chức Lễ khai giảng và Kế hoạch học tập năm học mới',
    category: 'all',
    categoryLabel: 'Thông báo chung',
    publishedAt: '30/10/2026',
    isUrgent: true,
    content: 'Kính gửi toàn thể Cán bộ, Giáo viên, Nhân viên, Quý Phụ huynh và các em Học sinh. Nhà trường xin trân trọng thông báo kế hoạch tổ chức Lễ khai giảng và thời gian biểu học tập chính thức theo quy định.',
    attachments: [
      { name: 'Ke_hoach_nam_hoc_2026_2027.pdf', size: '1.4 MB', type: 'pdf' },
      { name: 'Huong_dan_chuan_bi_do_dung.doc', size: '450 KB', type: 'doc' },
    ]
  },
  {
    id: 'ann-2',
    title: 'Thông báo lịch họp Phụ huynh học sinh đầu năm học và lấy ý kiến phụ huynh',
    category: 'parents',
    categoryLabel: 'Dành cho Phụ huynh',
    publishedAt: '27/10/2026',
    isUrgent: true,
    content: 'Ban Giám hiệu nhà trường kính mời toàn thể Quý Phụ huynh tham dự buổi họp Ban đại diện CMHS đầu năm để phối hợp chặt chẽ cùng nhà trường trong công tác chăm sóc, giáo dục con em.',
    attachments: [
      { name: 'Giay_moi_hop_phu_huynh.pdf', size: '520 KB', type: 'pdf' },
      { name: 'Noi_quy_nha_truong_2026.pdf', size: '890 KB', type: 'pdf' }
    ]
  },
  {
    id: 'ann-3',
    title: 'Thông báo nộp giáo án điện tử và kế hoạch giảng dạy tuần tới cho Tổ chuyên môn',
    category: 'teachers',
    categoryLabel: 'Dành cho Giáo viên',
    publishedAt: '24/10/2026',
    content: 'Đề nghị toàn thể các thầy cô giáo thực hiện đúng quy chế chuyên môn, hoàn thiện hồ sơ giáo án trên hệ thống quản lý học tập trước 17h00 thứ Sáu hàng tuần.',
    attachments: [
      { name: 'Mau_ke_hoach_bai_day_moi.doc', size: '320 KB', type: 'doc' },
      { name: 'Tieu_chi_danh_gia_tiet_day.pdf', size: '680 KB', type: 'pdf' }
    ]
  },
  {
    id: 'ann-4',
    title: 'Kế hoạch Tuyển sinh vào lớp 1 năm học mới và Hướng dẫn hồ sơ trực tuyến',
    category: 'admission',
    categoryLabel: 'Tuyển sinh',
    publishedAt: '20/10/2026',
    isUrgent: false,
    content: 'Trường Tiểu học số 1 Bình Sơn thông báo kế hoạch tuyển sinh vào lớp 1: Đối tượng tuyển sinh, độ tuổi quy định, tuyến tuyển sinh, thành phần hồ sơ và thời hạn đăng ký trực tiếp hoặc trực tuyến.',
    attachments: [
      { name: 'Thong_bao_tuyen_sinh_lop1.pdf', size: '2.1 MB', type: 'pdf' },
      { name: 'Mau_don_xin_nhap_hoc.doc', size: '210 KB', type: 'doc' }
    ]
  },
  {
    id: 'ann-5',
    title: 'Thông báo lịch tiêm chủng mở rộng và khám sức khỏe định kỳ cho học sinh',
    category: 'parents',
    categoryLabel: 'Dành cho Phụ huynh',
    publishedAt: '15/10/2026',
    content: 'Nhà trường phối hợp với Trạm Y tế tổ chức khám sức khỏe toàn diện (chuyên khoa Mắt, Răng Hàm Mặt, Tai Mũi Họng, chiều cao, cân nặng) cho học sinh toàn trường.',
    attachments: [
      { name: 'Lich_kham_suc_khoe_tung_khoi.pdf', size: '410 KB', type: 'pdf' }
    ]
  }
];

export const INITIAL_RESOURCES: Resource[] = [
  {
    id: 'res-1',
    title: 'Bộ phiếu ôn tập Toán cuối tuần - Khối 1 (Chân trời sáng tạo)',
    grade: 1,
    subject: 'Toán',
    targetAudience: 'student',
    format: 'PDF',
    fileSize: '3.2 MB',
    downloads: 412,
    description: 'Hệ thống bài tập minh họa sinh động, giúp học sinh lớp 1 nhận biết các số trong phạm vi 10, so sánh và cộng trừ hình ảnh.',
    uploadedAt: '26/10/2026'
  },
  {
    id: 'res-2',
    title: 'Tài liệu hướng dẫn rèn phát âm và đánh vần Tiếng Việt cho phụ huynh có con vào Lớp 1',
    grade: 1,
    subject: 'Tiếng Việt',
    targetAudience: 'parent',
    format: 'PDF',
    fileSize: '1.8 MB',
    downloads: 650,
    description: 'Cẩm nang thực hành phối hợp giữa gia đình và cô giáo, giúp các bé làm quen mặt chữ cái, dấu thanh một cách nhẹ nhàng hứng thú.',
    uploadedAt: '24/10/2026'
  },
  {
    id: 'res-3',
    title: 'Phiếu học tập và bài tập trắc nghiệm Toán lớp 2: Bảng cửu chương 2, 5',
    grade: 2,
    subject: 'Toán',
    targetAudience: 'student',
    format: 'PDF',
    fileSize: '2.4 MB',
    downloads: 389,
    description: 'Bài tập ôn luyện phép nhân, giải toán có lời văn và trò chơi ghép cặp toán học.',
    uploadedAt: '22/10/2026'
  },
  {
    id: 'res-4',
    title: 'Giáo án điện tử môn Khoa học lớp 4: Bài Thí nghiệm sự bay hơi của nước',
    grade: 4,
    subject: 'Khoa học',
    targetAudience: 'teacher',
    format: 'PPTX',
    fileSize: '14.5 MB',
    downloads: 215,
    description: 'Slide trình chiếu bài giảng tương tác, có video minh họa và phiếu quan sát nhóm cho học sinh.',
    uploadedAt: '18/10/2026'
  },
  {
    id: 'res-5',
    title: 'Tổng hợp 50 đề bài Luyện từ và câu & Viết đoạn văn miêu tả cây cối - Lớp 5',
    grade: 5,
    subject: 'Tiếng Việt',
    targetAudience: 'student',
    format: 'DOCX',
    fileSize: '850 KB',
    downloads: 870,
    description: 'Tài liệu bồi dưỡng học sinh năng khiếu môn Tiếng Việt và ôn tập chuẩn bị cho kỳ khảo sát chất lượng.',
    uploadedAt: '15/10/2026'
  },
  {
    id: 'res-6',
    title: 'Bộ Flashcards từ vựng Tiếng Anh theo chủ đề Family & School - Lớp 3',
    grade: 3,
    subject: 'Tiếng Anh',
    targetAudience: 'student',
    format: 'PDF',
    fileSize: '6.1 MB',
    downloads: 520,
    description: 'Thẻ từ vựng in màu đẹp mắt kèm phiên âm và hình minh họa thân thiện với học sinh tiểu học.',
    uploadedAt: '10/10/2026'
  }
];

export const INITIAL_SCHEDULE: ScheduleItem[] = [
  {
    id: 'sch-1',
    dayOfWeek: 'Thứ Hai',
    date: '02/11/2026',
    morningTask: '7h15: Chào cờ đầu tuần, sinh hoạt dưới cờ theo chủ điểm "Lễ phép - Chăm ngoan - Học giỏi". Dạy học theo thời khóa biểu.',
    afternoonTask: '14h00: Sinh hoạt chuyên môn Tổ 1, 2, 3. Kiểm tra hồ sơ giáo án tuần.',
    participants: 'Toàn thể CB-GV-NV và Học sinh',
    location: 'Sân trường & Phòng Hội đồng',
    host: 'Ban Giám hiệu & TPT Đội'
  },
  {
    id: 'sch-2',
    dayOfWeek: 'Thứ Ba',
    date: '03/11/2026',
    morningTask: 'Dạy và học chính khóa. Khảo sát chất lượng môn Toán khối 3.',
    afternoonTask: '14h30: Họp giao ban Ban Giám hiệu và các Khối trưởng chuyên môn.',
    participants: 'BGH, Khối trưởng',
    location: 'Phòng họp số 1',
    host: 'Hiệu trưởng'
  },
  {
    id: 'sch-3',
    dayOfWeek: 'Thứ Tư',
    date: '04/11/2026',
    morningTask: 'Dạy học theo TKB. Hoạt động câu lạc bộ Mỹ thuật và Tiếng Anh tiểu học.',
    afternoonTask: '14h00: Bồi dưỡng thường xuyên module CNTT và sử dụng bài giảng số.',
    participants: 'Giáo viên toàn trường',
    location: 'Phòng Tin học',
    host: 'Phó Hiệu trưởng CM'
  },
  {
    id: 'sch-4',
    dayOfWeek: 'Thứ Năm',
    date: '05/11/2026',
    morningTask: 'Dạy và học chính khóa. Tổ chức tiết đọc thư viện mở cho khối 2, 4.',
    afternoonTask: '14h00: Dự giờ thao giảng chuyên đề cấp trường môn Tiếng Việt lớp 1.',
    participants: 'Giáo viên khối 1, 2',
    location: 'Lớp 1A & Thư viện',
    host: 'Tổ trưởng Khối 1'
  },
  {
    id: 'sch-5',
    dayOfWeek: 'Thứ Sáu',
    date: '06/11/2026',
    morningTask: 'Dạy học theo TKB. Tổng kết điểm thi đua tuần của các chi đội.',
    afternoonTask: '15h30: Sinh hoạt lớp cuối tuần, bình xét hoa điểm mười. Vệ sinh trường lớp.',
    participants: 'GVCN và Học sinh',
    location: 'Các phòng học',
    host: 'Giáo viên chủ nhiệm'
  },
  {
    id: 'sch-6',
    dayOfWeek: 'Thứ Bảy',
    date: '07/11/2026',
    morningTask: '8h00: Tập huấn công tác Chữ thập đỏ học đường và kỹ năng sơ cấp cứu ban đầu.',
    afternoonTask: 'Nghỉ theo quy định.',
    participants: 'Cán bộ Y tế, Đoàn thanh niên',
    location: 'Phòng Y tế trường',
    host: 'Ban Y tế học đường'
  }
];

export const INITIAL_TIMETABLES: TimetableClass[] = [
  {
    grade: 1,
    classId: '1A',
    schedule: [
      {
        day: 'Thứ Hai',
        periods: [
          { period: 1, subject: 'Chào cờ / HĐTN', teacher: 'GVCN & TPT' },
          { period: 2, subject: 'Tiếng Việt', teacher: 'Cô Trần Thị Lan' },
          { period: 3, subject: 'Tiếng Việt', teacher: 'Cô Trần Thị Lan' },
          { period: 4, subject: 'Toán', teacher: 'Cô Trần Thị Lan' }
        ]
      },
      {
        day: 'Thứ Ba',
        periods: [
          { period: 1, subject: 'Tiếng Việt', teacher: 'Cô Trần Thị Lan' },
          { period: 2, subject: 'Tiếng Việt', teacher: 'Cô Trần Thị Lan' },
          { period: 3, subject: 'Toán', teacher: 'Cô Trần Thị Lan' },
          { period: 4, subject: 'Giáo dục thể chất', teacher: 'Thầy Lê Văn Hùng' }
        ]
      },
      {
        day: 'Thứ Tư',
        periods: [
          { period: 1, subject: 'Tiếng Việt', teacher: 'Cô Trần Thị Lan' },
          { period: 2, subject: 'Toán', teacher: 'Cô Trần Thị Lan' },
          { period: 3, subject: 'Đạo đức', teacher: 'Cô Trần Thị Lan' },
          { period: 4, subject: 'Âm nhạc', teacher: 'Cô Nguyễn Mai Hương' }
        ]
      },
      {
        day: 'Thứ Năm',
        periods: [
          { period: 1, subject: 'Tiếng Việt', teacher: 'Cô Trần Thị Lan' },
          { period: 2, subject: 'Tiếng Việt', teacher: 'Cô Trần Thị Lan' },
          { period: 3, subject: 'Tự nhiên & Xã hội', teacher: 'Cô Trần Thị Lan' },
          { period: 4, subject: 'Mĩ thuật', teacher: 'Thầy Đỗ Văn Thành' }
        ]
      },
      {
        day: 'Thứ Sáu',
        periods: [
          { period: 1, subject: 'Toán', teacher: 'Cô Trần Thị Lan' },
          { period: 2, subject: 'Tiếng Việt', teacher: 'Cô Trần Thị Lan' },
          { period: 3, subject: 'Tiếng Anh', teacher: 'Cô Phạm Thúy Nga' },
          { period: 4, subject: 'Sinh hoạt lớp / HĐTN', teacher: 'Cô Trần Thị Lan' }
        ]
      }
    ]
  },
  {
    grade: 3,
    classId: '3A',
    schedule: [
      {
        day: 'Thứ Hai',
        periods: [
          { period: 1, subject: 'Chào cờ / HĐTN', teacher: 'GVCN' },
          { period: 2, subject: 'Toán', teacher: 'Thầy Nguyễn Văn Nam' },
          { period: 3, subject: 'Tiếng Việt', teacher: 'Thầy Nguyễn Văn Nam' },
          { period: 4, subject: 'Tiếng Anh', teacher: 'Cô Phạm Thúy Nga' }
        ]
      },
      {
        day: 'Thứ Ba',
        periods: [
          { period: 1, subject: 'Toán', teacher: 'Thầy Nguyễn Văn Nam' },
          { period: 2, subject: 'Tiếng Việt', teacher: 'Thầy Nguyễn Văn Nam' },
          { period: 3, subject: 'Tin học & Công nghệ', teacher: 'Thầy Bùi Minh Đức' },
          { period: 4, subject: 'GD Thể chất', teacher: 'Thầy Lê Văn Hùng' }
        ]
      },
      {
        day: 'Thứ Tư',
        periods: [
          { period: 1, subject: 'Tiếng Việt', teacher: 'Thầy Nguyễn Văn Nam' },
          { period: 2, subject: 'Toán', teacher: 'Thầy Nguyễn Văn Nam' },
          { period: 3, subject: 'Tự nhiên & Xã hội', teacher: 'Thầy Nguyễn Văn Nam' },
          { period: 4, subject: 'Mĩ thuật', teacher: 'Thầy Đỗ Văn Thành' }
        ]
      },
      {
        day: 'Thứ Năm',
        periods: [
          { period: 1, subject: 'Tiếng Anh', teacher: 'Cô Phạm Thúy Nga' },
          { period: 2, subject: 'Tiếng Việt', teacher: 'Thầy Nguyễn Văn Nam' },
          { period: 3, subject: 'Đạo đức', teacher: 'Thầy Nguyễn Văn Nam' },
          { period: 4, subject: 'Âm nhạc', teacher: 'Cô Nguyễn Mai Hương' }
        ]
      },
      {
        day: 'Thứ Sáu',
        periods: [
          { period: 1, subject: 'Toán', teacher: 'Thầy Nguyễn Văn Nam' },
          { period: 2, subject: 'Tiếng Việt', teacher: 'Thầy Nguyễn Văn Nam' },
          { period: 3, subject: 'Hoạt động trải nghiệm', teacher: 'Thầy Nguyễn Văn Nam' },
          { period: 4, subject: 'Sinh hoạt lớp', teacher: 'Thầy Nguyễn Văn Nam' }
        ]
      }
    ]
  },
  {
    grade: 5,
    classId: '5A',
    schedule: [
      {
        day: 'Thứ Hai',
        periods: [
          { period: 1, subject: 'Chào cờ / HĐTN', teacher: 'GVCN' },
          { period: 2, subject: 'Toán nâng cao', teacher: 'Cô Hoàng Thu Hà' },
          { period: 3, subject: 'Tập đọc', teacher: 'Cô Hoàng Thu Hà' },
          { period: 4, subject: 'Khoa học', teacher: 'Cô Hoàng Thu Hà' }
        ]
      },
      {
        day: 'Thứ Ba',
        periods: [
          { period: 1, subject: 'Luyện từ và câu', teacher: 'Cô Hoàng Thu Hà' },
          { period: 2, subject: 'Toán', teacher: 'Cô Hoàng Thu Hà' },
          { period: 3, subject: 'Tiếng Anh', teacher: 'Cô Phạm Thúy Nga' },
          { period: 4, subject: 'Lịch sử & Địa lí', teacher: 'Cô Hoàng Thu Hà' }
        ]
      },
      {
        day: 'Thứ Tư',
        periods: [
          { period: 1, subject: 'Tập làm văn', teacher: 'Cô Hoàng Thu Hà' },
          { period: 2, subject: 'Toán', teacher: 'Cô Hoàng Thu Hà' },
          { period: 3, subject: 'Tin học', teacher: 'Thầy Bùi Minh Đức' },
          { period: 4, subject: 'GD Thể chất', teacher: 'Thầy Lê Văn Hùng' }
        ]
      },
      {
        day: 'Thứ Năm',
        periods: [
          { period: 1, subject: 'Toán', teacher: 'Cô Hoàng Thu Hà' },
          { period: 2, subject: 'Luyện từ và câu', teacher: 'Cô Hoàng Thu Hà' },
          { period: 3, subject: 'Tiếng Anh', teacher: 'Cô Phạm Thúy Nga' },
          { period: 4, subject: 'Mĩ thuật', teacher: 'Thầy Đỗ Văn Thành' }
        ]
      },
      {
        day: 'Thứ Sáu',
        periods: [
          { period: 1, subject: 'Khoa học', teacher: 'Cô Hoàng Thu Hà' },
          { period: 2, subject: 'Toán', teacher: 'Cô Hoàng Thu Hà' },
          { period: 3, subject: 'Âm nhạc', teacher: 'Cô Nguyễn Mai Hương' },
          { period: 4, subject: 'Sinh hoạt chi đội / HĐTN', teacher: 'Cô Hoàng Thu Hà' }
        ]
      }
    ]
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Đạt danh hiệu "Tập thể Lao động Xuất sắc" cấp Huyện',
    category: 'truong',
    categoryLabel: 'Nhà trường',
    year: 'Năm học 2025 - 2026',
    description: 'Được UBND biểu dương thành tích xuất sắc trong công tác giảng dạy, hoàn thành vượt mức các chỉ tiêu đề ra.',
  },
  {
    id: 'ach-2',
    title: 'Giáo viên đạt giải cao trong Hội thi Giáo viên dạy giỏi các cấp',
    category: 'giao-vien',
    categoryLabel: 'Giáo viên',
    year: 'Năm học 2025 - 2026',
    description: 'Tôn vinh sự nỗ lực đổi mới phương pháp giảng dạy, ứng dụng hiệu quả công nghệ thông tin trong từng tiết học.',
  },
  {
    id: 'ach-3',
    title: 'Giải Nhất toàn đoàn Hội thi Thể dục Thể thao học đường và Hội thi Vẽ tranh',
    category: 'hoc-sinh',
    categoryLabel: 'Học sinh',
    year: 'Năm học 2025 - 2026',
    description: 'Các em học sinh thể hiện năng khiếu thẩm mỹ và tinh thần thể thao rèn luyện thân thể theo gương Bác Hồ vĩ đại.',
  },
  {
    id: 'ach-4',
    title: 'Liên đội đạt danh hiệu "Liên đội vững mạnh xuất sắc dẫn đầu"',
    category: 'truong',
    categoryLabel: 'Nhà trường',
    year: 'Năm học 2025 - 2026',
    description: 'Hội đồng Đội trao tặng cờ thi đua dẫn đầu phong trào thiếu nhi và công tác Đội TNTP Hồ Chí Minh.',
  }
];

export const INITIAL_MEDIA: MediaItem[] = [
  {
    id: 'med-1',
    title: 'Toàn cảnh Lễ chào cờ và sinh hoạt toàn trường dưới cờ tại sân trường khang trang',
    album: 'Sân trường & Hoạt động toàn trường',
    type: 'photo',
    date: '28/10/2026',
    count: 35,
    description: 'Hơn một nghìn học sinh tề tựu trong không gian rực rỡ cờ hoa, khẩu hiệu "Lễ phép - Chăm ngoan - Học giỏi" và "Trường khang trang, lớp thân thiện".',
    thumbnail: SCHOOL_IMAGES.campusAssembly,
  },
  {
    id: 'med-2',
    title: 'Đại hội Liên đội Trường Tiểu học số 1 Bình Sơn Nhiệm kỳ 2026 - 2027',
    album: 'Phong trào Đội TNTP',
    type: 'photo',
    date: '10/10/2026',
    count: 24,
    description: 'Hình ảnh rạng ngời của Ban Giám hiệu, thầy cô phụ trách và các em đội viên tiêu biểu trong ngày hội lớn của Liên đội.',
    thumbnail: SCHOOL_IMAGES.youngPioneerCongress,
  },
  {
    id: 'med-3',
    title: 'Phát động phong trào "Em làm kế hoạch nhỏ - Nuôi heo đất" giúp bạn đến trường',
    album: 'Hoạt động Thiếu nhi',
    type: 'photo',
    date: '26/10/2026',
    count: 28,
    description: 'Những chú heo đất mang tình yêu thương, sẻ chia của các em học sinh và sự đồng hành của quý thầy cô giáo.',
    thumbnail: SCHOOL_IMAGES.piggyBankMovement,
  },
  {
    id: 'med-4',
    title: 'Hội nghị Chi bộ Đảng và Hội đồng sư phạm Trường Tiểu học số 1 Bình Sơn',
    album: 'Công tác Chi bộ & Sư phạm',
    type: 'photo',
    date: '18/10/2026',
    count: 16,
    description: 'Đội ngũ cán bộ, giáo viên trong tà áo dài truyền thống và trang phục trang trọng thể hiện quyết tâm đổi mới căn bản, toàn diện giáo dục.',
    thumbnail: SCHOOL_IMAGES.partyConference,
  },
  {
    id: 'med-5',
    title: 'Hội thi Vẽ tranh cấp trường với chủ đề "Quê hương trong mắt em"',
    album: 'Hoạt động Trải nghiệm',
    type: 'photo',
    date: '22/10/2026',
    count: 42,
    description: 'Không gian lớp học yên tĩnh, nghiêm túc nhưng tràn ngập sắc màu sáng tạo của các họa sĩ nhí.',
    thumbnail: SCHOOL_IMAGES.artContest,
  },
  {
    id: 'med-6',
    title: 'Tuyên truyền An toàn Vệ sinh Thực phẩm và Phòng bệnh Sốt xuất huyết',
    album: 'Y tế & Kỹ năng sống',
    type: 'photo',
    date: '15/10/2026',
    count: 20,
    description: 'Buổi tuyên truyền trực quan sinh động trên sân khấu nhà trường giúp học sinh nâng cao ý thức tự bảo vệ sức khỏe.',
    thumbnail: SCHOOL_IMAGES.healthAwareness,
  }
];

export const INITIAL_ACTIVITIES: EducationActivity[] = [
  {
    id: 'day-hoc',
    title: 'Hoạt động Dạy và Học',
    subtitle: 'Đổi mới phương pháp, lấy học sinh làm trung tâm',
    iconName: 'book',
    iconColor: 'bg-blue-600',
    description: 'Ứng dụng công nghệ thông tin, bài giảng điện tử tương tác và các phương pháp dạy học tích cực; phát triển tư duy sáng tạo cho học sinh.',
    highlights: ['Tiết học số & STEM', 'Dạy học theo năng lực', 'Sinh hoạt chuyên môn định kỳ']
  },
  {
    id: 'trai-nghiem',
    title: 'Hoạt động Trải nghiệm & STEM',
    subtitle: 'Học đi đôi với hành, gắn liền đời sống',
    iconName: 'flask',
    iconColor: 'bg-emerald-600',
    description: 'Tổ chức các buổi tham quan dã ngoại, chăm sóc vườn trường, câu lạc bộ khoa học kỹ thuật và ngày hội sáng tạo tuổi thơ.',
    highlights: ['Không gian sáng chế STEM', 'Trải nghiệm nông nghiệp xanh', 'Kỹ năng sống tự lập']
  },
  {
    id: 'the-thao',
    title: 'Thể dục Thể thao Học đường',
    subtitle: 'Khỏe để học tập, xây dựng và bảo vệ Tổ quốc',
    iconName: 'trophy',
    iconColor: 'bg-amber-500',
    description: 'Phong trào thể thao sôi nổi với các câu lạc bộ bóng đá, bơi lội phòng chống đuối nước, cờ vua và Hội khỏe Phù Đổng hàng năm.',
    highlights: ['Giải bóng đá mini tiểu học', 'Tập huấn bơi an toàn', 'Bài tập thể dục giữa giờ']
  },
  {
    id: 'doi-thieu-nhi',
    title: 'Công tác Đội & Phong trào Thiếu nhi',
    subtitle: 'Tiếp bước cha anh, rèn luyện làm con ngoan trò giỏi',
    iconName: 'sparkles',
    iconColor: 'bg-red-600',
    description: 'Tổ chức sinh hoạt Sao Nhi đồng, kết nạp Đội viên, phong trào "Nghìn việc tốt", "Kế hoạch nhỏ" và "Đôi bạn cùng tiến".',
    highlights: ['Đại hội Cháu ngoan Bác Hồ', 'Sao Nhi đồng chăm ngoan', 'Đội tuyên truyền măng non']
  }
];

