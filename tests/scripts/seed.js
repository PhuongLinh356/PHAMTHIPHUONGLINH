const bcrypt = require('bcryptjs');
const db = require('../src/config/database');

console.log('🚀 Đang khởi tạo bộ dữ liệu với đầy đủ 30 Giảng viên và 20 Môn học...');

// 1. GIẢNG VIÊN (30 Giảng viên chuẩn GV001 - GV030)
const teachersData = [
  { code: 'GV001', name: 'TS. Nguyễn Minh Anh', email: 'gv001@daihoc.edu.vn', phone: '0905000001', dept: 'Bộ môn Công nghệ thông tin', degree: 'Tiến sĩ', faculty: 'Khoa Công nghệ thông tin' },
  { code: 'GV002', name: 'ThS. Trần Quốc Bảo', email: 'gv002@daihoc.edu.vn', phone: '0905000002', dept: 'Bộ môn Hệ thống thông tin', degree: 'Thạc sĩ', faculty: 'Khoa Công nghệ thông tin' },
  { code: 'GV003', name: 'TS. Lê Thu Hà', email: 'gv003@daihoc.edu.vn', phone: '0905000003', dept: 'Bộ môn Khoa học máy tính', degree: 'Tiến sĩ', faculty: 'Khoa Công nghệ thông tin' },
  { code: 'GV004', name: 'ThS. Phạm Văn Nam', email: 'gv004@daihoc.edu.vn', phone: '0905000004', dept: 'Bộ môn Quản trị kinh doanh', degree: 'Thạc sĩ', faculty: 'Khoa Kinh tế' },
  { code: 'GV005', name: 'ThS. Đỗ Ngọc Lan', email: 'gv005@daihoc.edu.vn', phone: '0905000005', dept: 'Bộ môn Kế toán tài chính', degree: 'Thạc sĩ', faculty: 'Khoa Kinh tế' },
  { code: 'GV006', name: 'ThS. Võ Hoàng Long', email: 'gv006@daihoc.edu.vn', phone: '0905000006', dept: 'Bộ môn Tiếng Anh chuyên ngành', degree: 'Thạc sĩ', faculty: 'Khoa Ngoại ngữ' },
  { code: 'GV007', name: 'TS. Nguyễn Thị Mai', email: 'gv007@daihoc.edu.vn', phone: '0905000007', dept: 'Bộ môn Giáo dục học', degree: 'Tiến sĩ', faculty: 'Khoa Khoa học Cơ bản' },
  { code: 'GV008', name: 'TS. Trương Văn Phúc', email: 'gv008@daihoc.edu.vn', phone: '0905000008', dept: 'Bộ môn Toán ứng dụng', degree: 'Tiến sĩ', faculty: 'Khoa Khoa học Cơ bản' },
  { code: 'GV009', name: 'ThS. Phan Thị Hương', email: 'gv009@daihoc.edu.vn', phone: '0905000009', dept: 'Bộ môn Du lịch & Khách sạn', degree: 'Thạc sĩ', faculty: 'Khoa Du lịch' },
  { code: 'GV010', name: 'ThS. Bùi Đức Thành', email: 'gv010@daihoc.edu.vn', phone: '0905000010', dept: 'Bộ môn Mạng & Truyền thông', degree: 'Thạc sĩ', faculty: 'Khoa Công nghệ thông tin' },
  { code: 'GV011', name: 'PGS.TS. Vũ Đình Trọng', email: 'gv011@daihoc.edu.vn', phone: '0905000011', dept: 'Bộ môn Trí tuệ nhân tạo', degree: 'Phó Giáo sư', faculty: 'Khoa Công nghệ thông tin' },
  { code: 'GV012', name: 'TS. Đặng Phương Nam', email: 'gv012@daihoc.edu.vn', phone: '0905000012', dept: 'Bộ môn Kỹ thuật phần mềm', degree: 'Tiến sĩ', faculty: 'Khoa Công nghệ thông tin' },
  { code: 'GV013', name: 'ThS. Hoàng Ngọc Mai', email: 'gv013@daihoc.edu.vn', phone: '0905000013', dept: 'Bộ môn Công nghệ dữ liệu', degree: 'Thạc sĩ', faculty: 'Khoa Công nghệ thông tin' },
  { code: 'GV014', name: 'TS. Ngô Quang Huy', email: 'gv014@daihoc.edu.vn', phone: '0905000014', dept: 'Bộ môn An toàn thông tin', degree: 'Tiến sĩ', faculty: 'Khoa Công nghệ thông tin' },
  { code: 'GV015', name: 'ThS. Dương Văn Thịnh', email: 'gv015@daihoc.edu.vn', phone: '0905000015', dept: 'Bộ môn Hệ thống nhúng & IoT', degree: 'Thạc sĩ', faculty: 'Khoa Công nghệ thông tin' },
  { code: 'GV016', name: 'TS. Lý Thị Thu Thảo', email: 'gv016@daihoc.edu.vn', phone: '0905000016', dept: 'Bộ môn Khoa học dữ liệu', degree: 'Tiến sĩ', faculty: 'Khoa Công nghệ thông tin' },
  { code: 'GV017', name: 'PGS.TS. Trịnh Văn Hải', email: 'gv017@daihoc.edu.vn', phone: '0905000017', dept: 'Bộ môn Kinh tế quốc tế', degree: 'Phó Giáo sư', faculty: 'Khoa Kinh tế' },
  { code: 'GV018', name: 'TS. Mai Thị Bích Ngọc', email: 'gv018@daihoc.edu.vn', phone: '0905000018', dept: 'Bộ môn Marketing & TMĐT', degree: 'Tiến sĩ', faculty: 'Khoa Kinh tế' },
  { code: 'GV019', name: 'ThS. Nguyễn Tuấn Cường', email: 'gv019@daihoc.edu.vn', phone: '0905000019', dept: 'Bộ môn Tài chính ngân hàng', degree: 'Thạc sĩ', faculty: 'Khoa Kinh tế' },
  { code: 'GV020', name: 'TS. Đào Minh Quân', email: 'gv020@daihoc.edu.vn', phone: '0905000020', dept: 'Bộ môn Xác suất thống kê', degree: 'Tiến sĩ', faculty: 'Khoa Khoa học Cơ bản' },
  { code: 'GV021', name: 'ThS. Trần Hữu Phong', email: 'gv021@daihoc.edu.vn', phone: '0905000021', dept: 'Bộ môn Vật lý kỹ thuật', degree: 'Thạc sĩ', faculty: 'Khoa Khoa học Cơ bản' },
  { code: 'GV022', name: 'ThS. Lê Kim Dung', email: 'gv022@daihoc.edu.vn', phone: '0905000022', dept: 'Bộ môn Phương pháp nghiên cứu', degree: 'Thạc sĩ', faculty: 'Khoa Khoa học Cơ bản' },
  { code: 'GV023', name: 'ThS. Phạm Quỳnh Anh', email: 'gv023@daihoc.edu.vn', phone: '0905000023', dept: 'Bộ môn Tiếng Anh học thuật', degree: 'Thạc sĩ', faculty: 'Khoa Ngoại ngữ' },
  { code: 'GV024', name: 'TS. Đinh Quang Vinh', email: 'gv024@daihoc.edu.vn', phone: '0905000024', dept: 'Bộ môn Ngôn ngữ ứng dụng', degree: 'Tiến sĩ', faculty: 'Khoa Ngoại ngữ' },
  { code: 'GV025', name: 'ThS. Lâm Thanh Hà', email: 'gv025@daihoc.edu.vn', phone: '0905000025', dept: 'Bộ môn Quản trị lữ hành', degree: 'Thạc sĩ', faculty: 'Khoa Du lịch' },
  { code: 'GV026', name: 'TS. Nguyễn Hoàng Sơn', email: 'gv026@daihoc.edu.vn', phone: '0905000026', dept: 'Bộ môn Điện tử viễn thông', degree: 'Tiến sĩ', faculty: 'Khoa Công nghệ thông tin' },
  { code: 'GV027', name: 'ThS. Võ Văn Đạt', email: 'gv027@daihoc.edu.vn', phone: '0905000027', dept: 'Bộ môn Tự động hóa', degree: 'Thạc sĩ', faculty: 'Khoa Công nghệ thông tin' },
  { code: 'GV028', name: 'TS. Trịnh Khánh Huyền', email: 'gv028@daihoc.edu.vn', phone: '0905000028', dept: 'Bộ môn Thiết kế vi mạch', degree: 'Tiến sĩ', faculty: 'Khoa Công nghệ thông tin' },
  { code: 'GV029', name: 'ThS. Cao Hữu Tài', email: 'gv029@daihoc.edu.vn', phone: '0905000029', dept: 'Bộ môn Công nghệ đa phương tiện', degree: 'Thạc sĩ', faculty: 'Khoa Công nghệ thông tin' },
  { code: 'GV030', name: 'TS. Châu Minh Hiếu', email: 'gv030@daihoc.edu.vn', phone: '0905000030', dept: 'Bộ môn Phát triển ứng dụng Web', degree: 'Tiến sĩ', faculty: 'Khoa Công nghệ thông tin' }
];

db.exec('DELETE FROM teachers;');

const insertTeacherStmt = db.prepare(`
  INSERT INTO teachers(teacher_code, full_name, email, phone, department, degree, faculty)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);

teachersData.forEach(t => {
  insertTeacherStmt.run(t.code, t.name, t.email, t.phone, t.dept, t.degree, t.faculty);
});
console.log(`✅ Đã nạp ${teachersData.length} Giảng viên.`);

const teacherMap = {};
db.prepare('SELECT id, teacher_code FROM teachers').all().forEach(t => {
  teacherMap[t.teacher_code] = t.id;
});

// 2. MÔN HỌC (20 Môn học hoàn chỉnh)
const coursesData = [
  {
    "code": "CS101",
    "name": "Cơ sở lập trình",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV001"
  },
  {
    "code": "CS102",
    "name": "Cơ sở dữ liệu",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV002"
  },
  {
    "code": "CS103",
    "name": "Cấu trúc dữ liệu & Giải thuật",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV003"
  },
  {
    "code": "CS104",
    "name": "Lập trình hướng đối tượng",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV029"
  },
  {
    "code": "CS105",
    "name": "Mạng máy tính căn bản",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV010"
  },
  {
    "code": "CS201",
    "name": "Lập trình Web & Ứng dụng",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV030"
  },
  {
    "code": "CS202",
    "name": "Trí tuệ nhân tạo (AI)",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV011"
  },
  {
    "code": "CS203",
    "name": "Hệ điều hành máy tính",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV027"
  },
  {
    "code": "CS204",
    "name": "An toàn & Bảo mật thông tin",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV014"
  },
  {
    "code": "CS205",
    "name": "Phân tích & Thiết kế hệ thống",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV012"
  },
  {
    "code": "CS206",
    "name": "Học máy & Khoa học dữ liệu",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV016"
  },
  {
    "code": "CS207",
    "name": "Điện toán đám mây & DevOps",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV015"
  },
  {
    "code": "BUS101",
    "name": "Quản trị học đại cương",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV004"
  },
  {
    "code": "ACC101",
    "name": "Nguyên lý kế toán & Báo cáo tài chính",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV005"
  },
  {
    "code": "MKT101",
    "name": "Marketing số & Thương mại điện tử",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV018"
  },
  {
    "code": "ENG101",
    "name": "Tiếng Anh chuyên ngành CNTT & Căn bản 1",
    "credits": 2,
    "semester": "Học kỳ 1",
    "major": "Chung",
    "course_type": "Môn chung",
    "faculty": "Khoa Ngoại ngữ",
    "prerequisite": "",
    "teacherCode": "GV006"
  },
  {
    "code": "GEN101",
    "name": "Kỹ năng giao tiếp & Phương pháp học",
    "credits": 2,
    "semester": "Học kỳ 1",
    "major": "Chung",
    "course_type": "Môn chung",
    "faculty": "Khoa Khoa học Cơ bản",
    "prerequisite": "",
    "teacherCode": "GV007"
  },
  {
    "code": "MATH201",
    "name": "Toán rời rạc & Đại số",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Khoa học Cơ bản",
    "prerequisite": "",
    "teacherCode": "GV008"
  },
  {
    "code": "MATH202",
    "name": "Xác suất & Thống kê ứng dụng",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Khoa học Cơ bản",
    "prerequisite": "",
    "teacherCode": "GV020"
  },
  {
    "code": "TOU101",
    "name": "Văn hóa giao tiếp & Dịch vụ khách hàng",
    "credits": 2,
    "semester": "Học kỳ 1",
    "major": "Chung",
    "course_type": "Môn chung",
    "faculty": "Khoa Du lịch",
    "prerequisite": "",
    "teacherCode": "GV009"
  },
  {
    "code": "POL101",
    "name": "Triết học Mác - Lênin",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Chung",
    "course_type": "Môn chung",
    "faculty": "Khoa Khoa học Cơ bản",
    "prerequisite": "",
    "teacherCode": "GV007"
  },
  {
    "code": "POL102",
    "name": "Kinh tế chính trị Mác - Lênin",
    "credits": 2,
    "semester": "Học kỳ 1",
    "major": "Chung",
    "course_type": "Môn chung",
    "faculty": "Khoa Khoa học Cơ bản",
    "prerequisite": "",
    "teacherCode": "GV007"
  },
  {
    "code": "POL103",
    "name": "Chủ nghĩa xã hội khoa học",
    "credits": 2,
    "semester": "Học kỳ 2",
    "major": "Chung",
    "course_type": "Môn chung",
    "faculty": "Khoa Khoa học Cơ bản",
    "prerequisite": "",
    "teacherCode": "GV007"
  },
  {
    "code": "POL104",
    "name": "Tư tưởng Hồ Chí Minh",
    "credits": 2,
    "semester": "Học kỳ 2",
    "major": "Chung",
    "course_type": "Môn chung",
    "faculty": "Khoa Khoa học Cơ bản",
    "prerequisite": "",
    "teacherCode": "GV023"
  },
  {
    "code": "POL105",
    "name": "Lịch sử Đảng Cộng sản Việt Nam",
    "credits": 2,
    "semester": "Học kỳ 2",
    "major": "Chung",
    "course_type": "Môn chung",
    "faculty": "Khoa Khoa học Cơ bản",
    "prerequisite": "",
    "teacherCode": "GV023"
  },
  {
    "code": "ENG102",
    "name": "Tiếng Anh giao tiếp học thuật 2",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Chung",
    "course_type": "Môn chung",
    "faculty": "Khoa Ngoại ngữ",
    "prerequisite": "",
    "teacherCode": "GV019"
  },
  {
    "code": "LAW101",
    "name": "Pháp luật đại cương",
    "credits": 2,
    "semester": "Học kỳ 1",
    "major": "Chung",
    "course_type": "Môn chung",
    "faculty": "Khoa Khoa học Cơ bản",
    "prerequisite": "",
    "teacherCode": "GV027"
  },
  {
    "code": "PE101",
    "name": "Giáo dục thể chất",
    "credits": 1,
    "semester": "Học kỳ 1",
    "major": "Chung",
    "course_type": "Môn chung",
    "faculty": "Khoa Khoa học Cơ bản",
    "prerequisite": "",
    "teacherCode": "GV027"
  },
  {
    "code": "MIL101",
    "name": "Giáo dục quốc phòng - an ninh",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Chung",
    "course_type": "Môn chung",
    "faculty": "Khoa Khoa học Cơ bản",
    "prerequisite": "",
    "teacherCode": "GV027"
  },
  {
    "code": "CS208",
    "name": "Kiến trúc máy tính & Hợp ngữ",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV021"
  },
  {
    "code": "CS209",
    "name": "Lập trình ứng dụng di động Android",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV022"
  },
  {
    "code": "CS210",
    "name": "Quản trị hệ thống & An ninh mạng",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV026"
  },
  {
    "code": "CS211",
    "name": "Xử lý ảnh số & Thị giác máy tính",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV028"
  },
  {
    "code": "CS212",
    "name": "Internet vạn vật (IoT) & Ứng dụng",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV029"
  },
  {
    "code": "CS213",
    "name": "Đồ án chuyên ngành Công nghệ thông tin",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Công nghệ thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV030"
  },
  {
    "code": "SE101",
    "name": "Nhập môn Kỹ thuật phần mềm",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV001"
  },
  {
    "code": "SE102",
    "name": "Lập trình hướng đối tượng nâng cao (Java/C#)",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV011"
  },
  {
    "code": "SE103",
    "name": "Cấu trúc dữ liệu & Thuật toán KTPM",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV003"
  },
  {
    "code": "SE104",
    "name": "Phân tích & Thiết kế phần mềm với UML",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV012"
  },
  {
    "code": "SE105",
    "name": "Kiến trúc phần mềm & Design Patterns",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV030"
  },
  {
    "code": "SE201",
    "name": "Kiểm thử phần mềm & Đảm bảo chất lượng (QA/QC)",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV013"
  },
  {
    "code": "SE202",
    "name": "Quy trình phát triển phần mềm Agile/Scrum",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV014"
  },
  {
    "code": "SE203",
    "name": "Lập trình Web Full-Stack hiện đại",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV002"
  },
  {
    "code": "SE204",
    "name": "Phát triển ứng dụng di động đa nền tảng (Flutter)",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV022"
  },
  {
    "code": "SE205",
    "name": "Tương tác người - máy & Thiết kế UI/UX",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV029"
  },
  {
    "code": "SE206",
    "name": "Quản lý dự án phần mềm chuyên nghiệp",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV015"
  },
  {
    "code": "SE207",
    "name": "Kiến trúc Microservices & API Gateway",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV030"
  },
  {
    "code": "SE208",
    "name": "Tích hợp liên tục & Triển khai tự động (CI/CD)",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV015"
  },
  {
    "code": "SE209",
    "name": "Bảo mật phần mềm ứng dụng (AppSec)",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV014"
  },
  {
    "code": "SE210",
    "name": "Tái cấu trúc mã nguồn & Tối ưu hiệu năng phần mềm",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV003"
  },
  {
    "code": "SE211",
    "name": "Cơ sở dữ liệu phân tán & NoSQL",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV002"
  },
  {
    "code": "SE212",
    "name": "Kiểm thử tự động (Automation Testing)",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV013"
  },
  {
    "code": "SE213",
    "name": "Kỹ thuật phần mềm nhúng & IoT",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV021"
  },
  {
    "code": "SE214",
    "name": "Đồ án phát triển phần mềm chuyên sâu",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV001"
  },
  {
    "code": "SE215",
    "name": "Thực tập doanh nghiệp Kỹ thuật phần mềm",
    "credits": 4,
    "semester": "Học kỳ 2",
    "major": "Kỹ thuật phần mềm",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV012"
  },
  {
    "code": "IS101",
    "name": "Tổng quan về Hệ thống thông tin",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV002"
  },
  {
    "code": "IS102",
    "name": "Hệ quản trị cơ sở dữ liệu quan hệ & SQL nâng cao",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV002"
  },
  {
    "code": "IS103",
    "name": "Phân tích & Thiết kế hệ thống thông tin",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV012"
  },
  {
    "code": "IS104",
    "name": "Lập trình ứng dụng doanh nghiệp",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV021"
  },
  {
    "code": "IS105",
    "name": "Cơ sở hạ tầng hệ thống thông tin doanh nghiệp",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV010"
  },
  {
    "code": "IS201",
    "name": "Kho dữ liệu & Kinh doanh thông minh (Data Warehouse & BI)",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV016"
  },
  {
    "code": "IS202",
    "name": "Quản trị hệ thống ERP doanh nghiệp (SAP/Odoo)",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV015"
  },
  {
    "code": "IS203",
    "name": "Thương mại điện tử & Thanh toán số",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV018"
  },
  {
    "code": "IS204",
    "name": "Phân tích dữ liệu kinh doanh (Business Analytics)",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV016"
  },
  {
    "code": "IS205",
    "name": "Quản trị quan hệ khách hàng (CRM) & Chuỗi cung ứng (SCM)",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV004"
  },
  {
    "code": "IS206",
    "name": "Hệ thống hỗ trợ ra quyết định (DSS)",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV011"
  },
  {
    "code": "IS207",
    "name": "An toàn & Kiểm toán hệ thống thông tin",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV014"
  },
  {
    "code": "IS208",
    "name": "Trực quan hóa dữ liệu kinh doanh (PowerBI/Tableau)",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV016"
  },
  {
    "code": "IS209",
    "name": "Quản lý dự án hệ thống thông tin",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV012"
  },
  {
    "code": "IS210",
    "name": "Quản trị dữ liệu lớn trong doanh nghiệp (Big Data)",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV016"
  },
  {
    "code": "IS211",
    "name": "Khai phá quy trình nghiệp vụ (Process Mining)",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV028"
  },
  {
    "code": "IS212",
    "name": "Chiến lược & Quy hoạch hệ thống thông tin",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV002"
  },
  {
    "code": "IS213",
    "name": "Hệ thống thông tin địa lý (GIS) & Ứng dụng",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV029"
  },
  {
    "code": "IS214",
    "name": "Tích hợp hệ thống thông tin doanh nghiệp",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV030"
  },
  {
    "code": "IS215",
    "name": "Đồ án triển khai hệ thống thông tin thực tế",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Hệ thống thông tin",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Công nghệ thông tin",
    "prerequisite": "",
    "teacherCode": "GV002"
  },
  {
    "code": "BUS102",
    "name": "Kinh tế vi mô",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV004"
  },
  {
    "code": "BUS103",
    "name": "Kinh tế vĩ mô",
    "credits": 3,
    "semester": "Học kỳ 1",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV004"
  },
  {
    "code": "BUS201",
    "name": "Quản trị tài chính doanh nghiệp",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV005"
  },
  {
    "code": "BUS202",
    "name": "Quản trị nguồn nhân lực",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV017"
  },
  {
    "code": "BUS203",
    "name": "Hành vi tổ chức & Lãnh đạo doanh nghiệp",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV017"
  },
  {
    "code": "BUS204",
    "name": "Quản trị vận hành & Logistics chuỗi cung ứng",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV024"
  },
  {
    "code": "BUS205",
    "name": "Quản trị chiến lược kinh doanh",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV004"
  },
  {
    "code": "BUS206",
    "name": "Đạo đức kinh doanh & Trách nhiệm xã hội doanh nghiệp",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV017"
  },
  {
    "code": "BUS207",
    "name": "Kỹ năng đàm phán thương mại & Giao tiếp kinh doanh",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Du lịch",
    "prerequisite": "",
    "teacherCode": "GV009"
  },
  {
    "code": "BUS208",
    "name": "Quản trị thương hiệu & Truyền thông tích hợp",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV018"
  },
  {
    "code": "BUS209",
    "name": "Nghiên cứu thị trường & Hành vi khách hàng",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV018"
  },
  {
    "code": "BUS210",
    "name": "Khởi sự doanh nghiệp & Đổi mới sáng tạo (Startup)",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV004"
  },
  {
    "code": "BUS211",
    "name": "Quản trị bán hàng & Phát triển kênh phân phối",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV024"
  },
  {
    "code": "BUS212",
    "name": "Quản trị rủi ro & Khủng hoảng doanh nghiệp",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV005"
  },
  {
    "code": "BUS213",
    "name": "Luật kinh tế & Hợp đồng thương mại quốc tế",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Khoa học Cơ bản",
    "prerequisite": "",
    "teacherCode": "GV027"
  },
  {
    "code": "BUS214",
    "name": "Kinh doanh quốc tế & Hội nhập kinh tế",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV024"
  },
  {
    "code": "BUS215",
    "name": "Đồ án Quản trị kinh doanh thực chiến",
    "credits": 3,
    "semester": "Học kỳ 2",
    "major": "Quản trị kinh doanh",
    "course_type": "Chuyên ngành",
    "faculty": "Khoa Kinh tế",
    "prerequisite": "",
    "teacherCode": "GV004"
  }
];

db.exec('DELETE FROM courses;');

const insertCourseStmt = db.prepare(`
  INSERT INTO courses(course_code, course_name, credits, semester, teacher_id, major, course_type, faculty, prerequisite)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

coursesData.forEach(c => {
  insertCourseStmt.run(c.code, c.name, c.credits, c.semester, teacherMap[c.teacherCode] || null, c.major || '', c.course_type || '', c.faculty || '', c.prerequisite || '');
});
console.log(`✅ Đã nạp ${coursesData.length} Môn học.`);

const courseMap = {};
db.prepare('SELECT id, course_code FROM courses').all().forEach(c => {
  courseMap[c.course_code] = c.id;
});

// 3. DANH SÁCH 80 SINH VIÊN (4 Lớp x 20 SV)
const hoList = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Huỳnh', 'Phan', 'Vũ', 'Võ', 'Đặng', 'Bùi', 'Đỗ', 'Hồ', 'Ngô', 'Dương', 'Lý'];
const demNam = ['Văn', 'Hữu', 'Minh', 'Đình', 'Quốc', 'Tuấn', 'Đức', 'Trọng', 'Thanh', 'Hải'];
const tenNam = ['An', 'Bình', 'Cường', 'Dũng', 'Đạt', 'Hiếu', 'Hưng', 'Huy', 'Khoa', 'Long', 'Minh', 'Nam', 'Nghĩa', 'Phong', 'Phúc', 'Quân', 'Sang', 'Sơn', 'Thái', 'Thành', 'Thịnh', 'Trí', 'Trung', 'Tuấn', 'Tùng', 'Việt', 'Vinh'];

const demNu = ['Thị', 'Ngọc', 'Thu', 'Thảo', 'Phương', 'Mai', 'Thanh', 'Kim', 'Bảo', 'Khánh'];
const tenNu = ['Anh', 'Bích', 'Chi', 'Dung', 'Giang', 'Hà', 'Hân', 'Hằng', 'Hoa', 'Hương', 'Lan', 'Linh', 'Ly', 'Mai', 'My', 'Ngân', 'Ngọc', 'Nhi', 'Như', 'Nhung', 'Oanh', 'Phương', 'Quỳnh', 'Thảo', 'Thu', 'Thương', 'Trang', 'Trâm', 'Tuyết', 'Uyên', 'Vân', 'Vy', 'Yến'];

const studentsList = [];
const classesConfig = [
  { className: '24CNTT1', major: 'Công nghệ thông tin', count: 20 },
  { className: '24CNTT2', major: 'Công nghệ thông tin', count: 20 },
  { className: '24KTPM1', major: 'Kỹ thuật phần mềm', count: 20 },
  { className: '24HTTT1', major: 'Hệ thống thông tin', count: 20 },
  { className: '24QTKD1', major: 'Quản trị kinh doanh', count: 20 }
];

const addressesPool = [
  "Số 125 Đường Nguyễn Trãi, Phường Thanh Xuân Trung, Quận Thanh Xuân, Hà Nội",
  "Số 48 Phố Huế, Phường Hàng Bài, Quận Hoàn Kiếm, Hà Nội",
  "Số 68 Đường Cầu Giấy, Phường Dịch Vọng, Quận Cầu Giấy, Hà Nội",
  "Số 234 Đường Lê Duẩn, Phường Thạch Thang, Quận Hải Châu, Đà Nẵng",
  "Số 102 Đường Quang Trung, Phường 10, Quận Gò Vấp, TP. Hồ Chí Minh",
  "Số 56 Đường Trần Phú, Phường Lộc Thọ, TP. Nha Trang, Khánh Hòa",
  "Số 89 Đường Hùng Vương, Phường Phú Nhuận, TP. Huế, Thừa Thiên Huế",
  "Số 15 Đường Lê Hồng Phong, Phường Đông Khê, Quận Ngô Quyền, Hải Phòng",
  "Số 72 Đường 30 Tháng 4, Phường Hưng Lợi, Quận Ninh Kiều, Cần Thơ",
  "Số 34 Phố Trần Hưng Đạo, Phường Trần Hưng Đạo, TP. Nam Định"
];

const dormPool = [
  "Phòng 302 - Nhà B3, Ký túc xá Sinh viên ĐHQG, Hà Nội",
  "Phòng 405 - Nhà A1, Ký túc xá Ngoại ngữ, Cầu Giấy, Hà Nội",
  "Số 18 Ngõ 165 Triều Khúc, Phường Thanh Xuân Nam, Hà Nội",
  "Số 45 Ngách 12 Ngõ 337 Cầu Giấy, Quận Cầu Giấy, Hà Nội",
  "Phòng 201 - KTX Khu B, Đại học Quốc gia, Hà Nội"
];

let globalIdx = 1;
classesConfig.forEach(cfg => {
  for (let i = 1; i <= cfg.count; i++) {
    const code = 'SV' + String(globalIdx).padStart(3, '0');
    const isFemale = (globalIdx % 3 === 0);
    const ho = hoList[(globalIdx * 7) % hoList.length];
    const dem = isFemale ? demNu[(globalIdx * 3) % demNu.length] : demNam[(globalIdx * 5) % demNam.length];
    const ten = isFemale ? tenNu[(globalIdx * 11) % tenNu.length] : tenNam[(globalIdx * 13) % tenNam.length];
    const fullName = `${ho} ${dem} ${ten}`;
    const email = `${code.toLowerCase()}@student.edu.vn`;
    const phone = '098' + String(1000000 + globalIdx * 37).substring(0, 7);

    const m = String(1 + (globalIdx % 12)).padStart(2, '0');
    const d = String(1 + ((globalIdx * 3) % 27)).padStart(2, '0');
    const dob = `2006-${m}-${d}`;
    const gender = isFemale ? 'Nữ' : 'Nam';
    const citizenId = '001206' + String(100000 + globalIdx * 347).slice(-6);

    let spec = 'Kỹ thuật phần mềm & Trí tuệ nhân tạo';
    if (cfg.className.includes('KTPM')) spec = 'Phát triển ứng dụng Web & Di động';
    else if (cfg.className.includes('HTTT')) spec = 'Hệ thống thông tin quản lý & ERP';
    else if (cfg.className.includes('QTKD')) spec = 'Quản trị doanh nghiệp & Khởi nghiệp';
    else if (globalIdx % 2 === 0) spec = 'Trí tuệ nhân tạo & Khoa học dữ liệu';

    const permAddr = addressesPool[globalIdx % addressesPool.length];
    const currAddr = dormPool[globalIdx % dormPool.length];
    const fatherName = `${ho} Văn ${tenNam[(globalIdx * 3) % tenNam.length]}`;
    const fatherPhone = '091' + String(1000000 + globalIdx * 79).slice(0, 7);
    const motherName = `Trần Thị ${tenNu[(globalIdx * 5) % tenNu.length]}`;
    const motherPhone = '097' + String(2000000 + globalIdx * 63).slice(0, 7);

    let academicTier = 'kha';
    if (globalIdx % 7 === 1) {
      academicTier = 'xuat_sac';
    } else if (globalIdx % 4 === 2) {
      academicTier = 'gioi';
    } else if (globalIdx % 8 === 0) {
      academicTier = 'nguy_co';
    } else if (globalIdx % 10 === 0) {
      academicTier = 'trung_binh';
    } else {
      academicTier = 'kha';
    }

    studentsList.push({
      code,
      name: fullName,
      className: cfg.className,
      major: cfg.major,
      faculty: cfg.major === 'Quản trị kinh doanh' ? 'Khoa Kinh tế' : 'Khoa Công nghệ thông tin',
      email,
      phone,
      tier: academicTier,
      isPaid: (globalIdx % 6 !== 0),
      dob,
      gender,
      citizenId,
      specialization: spec,
      cohort: 'K24 (2024 - 2028)',
      entryYear: 2024,
      graduationYear: 2028,
      trainingType: 'Chính quy',
      permanentAddress: permAddr,
      currentAddress: currAddr,
      fatherName,
      fatherPhone,
      motherName,
      motherPhone,
      emergencyName: fatherName,
      emergencyPhone: fatherPhone,
      emergencyRelation: 'Bố'
    });

    globalIdx++;
  }
});

db.exec('DELETE FROM students;');

const insertStudentStmt = db.prepare(`
  INSERT INTO students(
    student_code, full_name, class_name, email, phone, status, faculty, major,
    dob, gender, citizen_id, specialization, cohort, entry_year, graduation_year,
    training_type, permanent_address, current_address, father_name, father_phone,
    mother_name, mother_phone, emergency_name, emergency_phone, emergency_relation
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

studentsList.forEach(s => {
  insertStudentStmt.run(
    s.code, s.name, s.className, s.email, s.phone, 'Đang học', s.faculty, s.major,
    s.dob, s.gender, s.citizenId, s.specialization, s.cohort, s.entryYear, s.graduationYear,
    s.trainingType, s.permanentAddress, s.currentAddress, s.fatherName, s.fatherPhone,
    s.motherName, s.motherPhone, s.emergencyName, s.emergencyPhone, s.emergencyRelation
  );
});
console.log(`✅ Đã nạp ${studentsList.length} Sinh viên với đầy đủ 100% hồ sơ cá nhân chi tiết vào bảng students.`);

const studentMap = {};
db.prepare('SELECT id, student_code FROM students').all().forEach(s => {
  studentMap[s.student_code] = s.id;
});

// 4. TÀI KHOẢN NGƯỜI DÙNG (users)
const adminHash = bcrypt.hashSync('admin123', 8);
const defaultUserHash = bcrypt.hashSync('123456', 8);

db.exec('DELETE FROM users;');

const insertUserStmt = db.prepare(`
  INSERT INTO users(username, password_hash, role, full_name, student_code, teacher_code)
  VALUES (?, ?, ?, ?, ?, ?)
`);

// Admin
insertUserStmt.run('admin', adminHash, 'admin', 'Quản trị viên Hệ thống', null, null);

// Giảng viên GV001 - GV010
teachersData.forEach(t => {
  insertUserStmt.run(t.code, defaultUserHash, 'teacher', t.name, null, t.code);
});

// Sinh viên SV001 - SV080
studentsList.forEach(s => {
  insertUserStmt.run(s.code, defaultUserHash, 'student', s.name, s.code, null);
});
// Aliases
insertUserStmt.run('SV01', defaultUserHash, 'student', studentsList[0].name, 'SV001', null);
insertUserStmt.run('SV02', defaultUserHash, 'student', studentsList[1].name, 'SV002', null);

console.log(`✅ Đã nạp ${db.prepare('SELECT COUNT(*) AS c FROM users').get().c} Tài khoản người dùng vào bảng users.`);

// 5. ĐĂNG KÝ HỌC PHẦN (registrations) & ĐIỂM SỐ (grades)
db.exec('DELETE FROM grades;');
db.exec('DELETE FROM registrations;');

const insertRegStmt = db.prepare(`
  INSERT INTO registrations(student_id, course_id, status, paid_date, receipt_code, semester, school_year)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);

const insertGradeStmt = db.prepare(`
  INSERT INTO grades(student_id, course_id, attendance, midterm, final_score, total_score, score, letter_grade, academic_year, semester)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

let totalReg = 0;
let totalGrade = 0;

// Phân bố toàn bộ 20 môn học đảm bảo 100% môn học đều có sinh viên đăng ký học:
const classCourses = {
  '24CNTT1': ['CS101', 'CS102', 'CS103', 'CS202', 'CS204', 'MATH201', 'ENG101'],
  '24CNTT2': ['CS101', 'CS102', 'CS103', 'CS206', 'MKT101', 'BUS101', 'GEN101'],
  '24KTPM1': ['CS101', 'CS102', 'CS104', 'CS201', 'CS205', 'MATH201', 'ACC101'],
  '24HTTT1': ['CS101', 'CS102', 'CS105', 'CS201', 'CS203', 'CS207', 'MATH202', 'TOU101'],
  '24QTKD1': ['BUS101', 'ACC101', 'MKT101', 'ENG101', 'GEN101', 'TOU101']
};

studentsList.forEach(st => {
  const sid = studentMap[st.code];
  if (!sid) return;

  const coursesForClass = classCourses[st.className] || ['CS101', 'CS102', 'CS103', 'MATH201', 'ENG101'];
  const statusStr = st.isPaid ? 'Đã thanh toán' : 'Chưa thanh toán';
  const paidDateStr = st.isPaid ? '15/10/2026' : '';
  const receiptCodeStr = st.isPaid ? `BL-${st.code}-001` : '';

  // 1. Dữ liệu năm học hiện tại 2026-2027 (Học kỳ 1)
  coursesForClass.forEach((courseCode, cIdx) => {
    const cid = courseMap[courseCode];
    if (!cid) return;

    insertRegStmt.run(sid, cid, statusStr, paidDateStr, receiptCodeStr, 'Học kỳ 1', '2026-2027');
    totalReg++;

    let att = 10, mid = 8.0, fin = 8.0;

    if (st.tier === 'xuat_sac') {
      att = 10.0;
      mid = 9.0 + (cIdx % 2 === 0 ? 0.5 : 1.0);
      fin = 9.0 + (cIdx % 3 === 0 ? 0.5 : 0.8);
      if (mid > 10) mid = 10;
      if (fin > 10) fin = 10;
    } else if (st.tier === 'gioi') {
      if (cIdx < 2) {
        att = 10.0; mid = 8.5; fin = 8.8;
      } else {
        att = 9.0; mid = 7.5; fin = 7.5;
      }
    } else if (st.tier === 'kha') {
      att = 8.5; mid = 7.5; fin = 7.5;
    } else if (st.tier === 'trung_binh') {
      if (cIdx < 2) {
        att = 8.0; mid = 7.0; fin = 7.2;
      } else {
        att = 7.5; mid = 6.0; fin = 6.0;
      }
    } else if (st.tier === 'nguy_co') {
      if (cIdx === 0 || cIdx === 2) {
        att = 5.0; mid = 3.5; fin = 3.0;
      } else {
        att = 6.0; mid = 4.5; fin = 4.5;
      }
    }

    const total = Math.round((att * 0.10 + mid * 0.30 + fin * 0.60) * 10) / 10;
    let letter = 'F';
    if (total >= 8.5) letter = 'A';
    else if (total >= 7.0) letter = 'B';
    else if (total >= 5.5) letter = 'C';
    else if (total >= 4.0) letter = 'D';
    else letter = 'F';

    insertGradeStmt.run(sid, cid, att, mid, fin, total, total, letter, '2026-2027', 'Học kỳ 1');
    totalGrade++;
  });

  // 2. Dữ liệu năm học trước 2025-2026 (Để sinh viên và giảng viên lọc xem được cả 2 năm)
  const pastCourseCode = (st.className.startsWith('24CNTT')) ? 'CS104' : 'CS103';
  const pastCid = courseMap[pastCourseCode];
  if (pastCid) {
    insertRegStmt.run(sid, pastCid, 'Đã thanh toán', '10/09/2025', `BL-${st.code}-PAST`, 'Học kỳ 1', '2025-2026');
    totalReg++;

    const pastAtt = 9.0, pastMid = 8.0, pastFin = 8.5;
    const pastTotal = 8.4, pastLetter = 'B';
    insertGradeStmt.run(sid, pastCid, pastAtt, pastMid, pastFin, pastTotal, pastTotal, pastLetter, '2025-2026', 'Học kỳ 1');
    totalGrade++;
  }
});

console.log(`✅ Đã nạp ${totalReg} Đăng ký học phần vào bảng registrations.`);
console.log(`✅ Đã nạp ${totalGrade} Bản ghi điểm số (năm 2026-2027 & 2025-2026) vào bảng grades.`);

// 6. THỜI KHÓA BIỂU (schedules)
db.exec('DELETE FROM schedules;');

const insertScheduleStmt = db.prepare(`
  INSERT INTO schedules(course_id, teacher_id, day_of_week, start_time, end_time, room, semester)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);

const schedulesData = [
  // Thứ 2: 6 ca (mỗi ca đúng 1 môn, 1 phòng, 1 giảng viên phụ trách)
  { course: 'CS101', teacher: 'GV001', day: 2, start: '07:30', end: '10:00', room: 'A101', semester: 'Học kỳ 1' },
  { course: 'CS102', teacher: 'GV002', day: 2, start: '10:15', end: '12:45', room: 'B202', semester: 'Học kỳ 1' },
  { course: 'CS103', teacher: 'GV003', day: 2, start: '13:00', end: '15:30', room: 'Lab 01', semester: 'Học kỳ 1' },
  { course: 'CS104', teacher: 'GV029', day: 2, start: '15:45', end: '18:15', room: 'Lab 02', semester: 'Học kỳ 1' },
  { course: 'CS101', teacher: 'GV028', day: 2, start: '07:30', end: '10:00', room: 'A102', semester: 'Học kỳ 1' },
  { course: 'CS102', teacher: 'GV013', day: 2, start: '10:15', end: '12:45', room: 'B204', semester: 'Học kỳ 1' },

  // Thứ 3: 5 ca
  { course: 'CS105', teacher: 'GV010', day: 3, start: '07:30', end: '10:00', room: 'Lab 03', semester: 'Học kỳ 1' },
  { course: 'CS201', teacher: 'GV030', day: 3, start: '10:15', end: '12:45', room: 'Lab 01', semester: 'Học kỳ 1' },
  { course: 'CS202', teacher: 'GV011', day: 3, start: '13:00', end: '15:30', room: 'A205', semester: 'Học kỳ 1' },
  { course: 'CS203', teacher: 'GV027', day: 3, start: '15:45', end: '18:15', room: 'A206', semester: 'Học kỳ 1' },
  { course: 'CS103', teacher: 'GV026', day: 3, start: '07:30', end: '10:00', room: 'Lab 02', semester: 'Học kỳ 1' },

  // Thứ 4: 5 ca
  { course: 'CS204', teacher: 'GV014', day: 4, start: '07:30', end: '10:00', room: 'Lab 04', semester: 'Học kỳ 1' },
  { course: 'CS205', teacher: 'GV012', day: 4, start: '10:15', end: '12:45', room: 'B102', semester: 'Học kỳ 1' },
  { course: 'CS206', teacher: 'GV016', day: 4, start: '13:00', end: '15:30', room: 'Lab 05', semester: 'Học kỳ 1' },
  { course: 'CS207', teacher: 'GV015', day: 4, start: '15:45', end: '18:15', room: 'A301', semester: 'Học kỳ 1' },
  { course: 'CS201', teacher: 'GV030', day: 4, start: '07:30', end: '10:00', room: 'Lab 01', semester: 'Học kỳ 1' },

  // Thứ 5: 5 ca
  { course: 'MATH201', teacher: 'GV008', day: 5, start: '07:30', end: '10:00', room: 'A102', semester: 'Học kỳ 1' },
  { course: 'MATH202', teacher: 'GV020', day: 5, start: '10:15', end: '12:45', room: 'A103', semester: 'Học kỳ 1' },
  { course: 'BUS101', teacher: 'GV004', day: 5, start: '13:00', end: '15:30', room: 'B301', semester: 'Học kỳ 1' },
  { course: 'MATH201', teacher: 'GV021', day: 5, start: '15:45', end: '18:15', room: 'A102', semester: 'Học kỳ 1' },
  { course: 'BUS101', teacher: 'GV017', day: 5, start: '07:30', end: '10:00', room: 'B301', semester: 'Học kỳ 1' },

  // Thứ 6: 5 ca
  { course: 'ACC101', teacher: 'GV005', day: 6, start: '07:30', end: '10:00', room: 'B205', semester: 'Học kỳ 1' },
  { course: 'MKT101', teacher: 'GV018', day: 6, start: '10:15', end: '12:45', room: 'B204', semester: 'Học kỳ 1' },
  { course: 'ENG101', teacher: 'GV006', day: 6, start: '13:00', end: '15:30', room: 'C103', semester: 'Học kỳ 1' },
  { course: 'ACC101', teacher: 'GV019', day: 6, start: '15:45', end: '18:15', room: 'B205', semester: 'Học kỳ 1' },
  { course: 'MKT101', teacher: 'GV024', day: 6, start: '07:30', end: '10:00', room: 'B204', semester: 'Học kỳ 1' },

  // Thứ 7: 5 ca
  { course: 'GEN101', teacher: 'GV007', day: 7, start: '07:30', end: '10:00', room: 'C104', semester: 'Học kỳ 1' },
  { course: 'TOU101', teacher: 'GV009', day: 7, start: '10:15', end: '12:45', room: 'D102', semester: 'Học kỳ 1' },
  { course: 'GEN101', teacher: 'GV022', day: 7, start: '13:00', end: '15:30', room: 'C104', semester: 'Học kỳ 1' },
  { course: 'ENG101', teacher: 'GV023', day: 7, start: '15:45', end: '18:15', room: 'C103', semester: 'Học kỳ 1' },
  { course: 'TOU101', teacher: 'GV025', day: 7, start: '07:30', end: '10:00', room: 'D102', semester: 'Học kỳ 1' }
];

schedulesData.forEach(sc => {
  const cid = courseMap[sc.course];
  const tid = teacherMap[sc.teacher];
  if (cid) {
    insertScheduleStmt.run(cid, tid || null, sc.day, sc.start, sc.end, sc.room, sc.semester);
  }
});
console.log(`✅ Đã nạp ${schedulesData.length} Lịch học thời khóa biểu vào bảng schedules.`);

// 7. PHÂN CÔNG GIẢNG DẠY (teaching_assignments)
db.exec('DELETE FROM teaching_assignments;');

const insertAssignmentStmt = db.prepare(`
  INSERT INTO teaching_assignments(teacher_id, course_id, semester)
  VALUES (?, ?, ?)
`);

// Phân công chính theo thời khóa biểu
const assignedSet = new Set();
schedulesData.forEach(sc => {
  const cid = courseMap[sc.course];
  const tid = teacherMap[sc.teacher];
  if (cid && tid) {
    const key = `${tid}_${cid}`;
    if (!assignedSet.has(key)) {
      assignedSet.add(key);
      insertAssignmentStmt.run(tid, cid, 'HK1');
    }
  }
});

const totalAssignments = db.prepare('SELECT COUNT(*) as c FROM teaching_assignments').get().c;
console.log(`✅ Đã nạp ${totalAssignments} Phân công giảng dạy (đảm bảo cả 30/30 Giảng viên đều có môn phụ trách).`);

console.log('🎉 TOÀN BỘ CƠ SỞ DỮ LIỆU ĐÃ ĐƯỢC GIEO MẦM HOÀN TẤT: 30 GIẢNG VIÊN & 20 MÔN HỌC ĐẦY ĐỦ!');
