# Hệ Thống Phân Tích Dữ Liệu Học Tập (Full Stack)

Hệ thống quản lý, phân tích dữ liệu học tập, tự động phân công giảng viên và xếp thời khóa biểu thông minh. Xây dựng trên nền tảng **Node.js, Express và SQLite** kết hợp giao diện Web trực quan.

---

## 📁 Cấu Trúc Cây Thư Mục Dự Án (Project Structure)

```text
D:\CODE ĐACN\
├── .vscode/                     # Cấu hình môi trường phát triển trên VS Code
│   ├── launch.json              # Debugger cấu hình sẵn cho Backend và Chrome
│   └── settings.json            # Thiết lập mã hóa UTF-8 và định dạng code
├── database/                    # Lưu trữ cơ sở dữ liệu SQLite
│   ├── app.db                   # File dữ liệu SQLite (tự sinh khi khởi chạy)
│   └── README.md                # Tài liệu hướng dẫn quản trị database
├── public/                      # Giao diện người dùng Web (Frontend Client)
│   ├── index.html               # Trang chính đầy đủ tính năng (TKB, Phân công GV)
│   ├── index.legacy.html        # Bản lưu trữ giao diện phiên bản trước
│   └── README.md
├── scripts/                     # Kịch bản dòng lệnh quản trị
│   └── seed.js                  # Tạo dữ liệu mẫu khởi đầu (Admin, GV, SV, Môn học)
├── src/                         # Toàn bộ mã nguồn Backend (Node.js/Express)
│   ├── config/                  # Quản lý cấu hình & kết nối
│   │   ├── env.js               # Đọc và quản lý các biến môi trường
│   │   └── database.js          # Kết nối SQLite, chế độ WAL, khởi tạo bảng
│   ├── middlewares/             # Các bộ lọc trung gian
│   │   ├── auth.js              # Xác thực JWT Token & kiểm tra phân quyền
│   │   └── errorHandler.js      # Bắt lỗi toàn cục, chuẩn hóa phản hồi lỗi
│   ├── routes/                  # Chia module định tuyến API rõ ràng
│   │   ├── index.js             # Bộ điều hướng tập trung các API
│   │   ├── auth.routes.js       # Xác thực (/api/auth/login, /api/auth/me)
│   │   ├── dashboard.routes.js  # Thống kê tổng quan (/api/dashboard)
│   │   ├── student.routes.js    # Quản lý sinh viên (/api/students)
│   │   ├── teacher.routes.js    # Quản lý giảng viên (/api/teachers)
│   │   ├── course.routes.js     # Quản lý môn học (/api/courses)
│   │   ├── registration.routes.js # Đăng ký học phần (/api/registrations)
│   │   ├── grade.routes.js      # Quản lý điểm số (/api/grades)
│   │   ├── schedule.routes.js   # Thời khóa biểu (/api/schedules)
│   │   └── assignment.routes.js # Phân công giảng dạy (/api/assignments)
│   ├── app.js                   # Cấu hình Express App, CORS, Static Files
│   └── server.js                # Điểm khởi chạy HTTP Server
├── tests/                       # Tài liệu & Kịch bản kiểm thử API
│   ├── api-smoke-tests.md       # Tài liệu kịch bản test thủ công (CURL/Postman)
│   └── smoke-test.js            # Kịch bản kiểm thử tự động toàn diện
├── .env                         # Biến môi trường thực tế (PORT, JWT_SECRET,...)
├── .env.example                 # Mẫu cấu hình môi trường
├── .gitignore                   # Loại trừ node_modules, .env, *.db khỏi Git
├── package.json                 # Cấu hình dự án & thư viện phụ thuộc
├── start.bat                    # Chạy 1-click trên Windows (tự cài thư viện & mở server)
├── dev.bat                      # Chạy 1-click chế độ phát triển (Nodemon)
└── README.md                    # Tài liệu hướng dẫn sử dụng này
```

---

## ⚡ Hướng Dẫn Cài Đặt Và Chạy Local

### Cách 1: Chạy Nhanh 1-Click (Khuyên Dùng Trên Windows)
Chỉ cần nhấp đúp chuột vào file **`start.bat`** tại thư mục gốc:
- File sẽ tự động kiểm tra Node.js.
- Tự động tạo file `.env`.
- Tự động chạy `npm install` nếu chưa có thư viện.
- Tự động tạo database và dữ liệu mẫu nếu chạy lần đầu.
- Khởi động server và sẵn sàng phục vụ tại `http://localhost:3000`.

### Cách 2: Chạy Bằng Dòng Lệnh (Terminal / PowerShell)

1. **Cài đặt thư viện:**
   ```bash
   npm install
   ```

2. **Cấu hình môi trường:**
   Sao chép `.env.example` thành `.env` (hệ thống đã tạo sẵn `.env` cho bạn):
   ```env
   PORT=3000
   JWT_SECRET=super_secret_jwt_key_dacn_2026_change_in_production
   DB_FILE=./database/app.db
   NODE_ENV=development
   ```

3. **Khởi tạo dữ liệu mẫu (Seed Data):**
   ```bash
   npm run seed
   ```

4. **Khởi động Server:**
   - Chế độ thông thường:
     ```bash
     npm start
     ```
   - Chế độ lập trình (Tự động tải lại khi đổi code):
     ```bash
     npm run dev
     ```

5. **Truy cập ứng dụng:**
   - Mở trình duyệt: [http://localhost:3000](http://localhost:3000)
   - Kiểm tra API Health: [http://localhost:3000/api/health](http://localhost:3000/api/health)

---

## 🔑 Tài Khoản Thử Nghiệm Mẫu

Sau khi chạy lệnh `npm run seed`, hệ thống có sẵn các tài khoản sau:

| Vai trò | Tên đăng nhập | Mật khẩu | Quyền hạn |
| :--- | :--- | :--- | :--- |
| **Quản trị viên (Admin)** | `admin` | `admin123` | Toàn quyền quản trị hệ thống, thêm/sửa/xóa GV, SV, Môn học, Phân công |
| **Giảng viên** | `GV001` | `123456` | Xem danh sách môn phụ trách, nhập điểm, xem dashboard |
| **Sinh viên** | `SV001` | `123456` | Đăng ký học phần, xem thời khóa biểu tuần, tra cứu điểm cá nhân |

---

## 🧪 Kiểm Thử Hệ Thống (Testing)

Trong khi server đang chạy, bạn có thể chạy kiểm thử tự động toàn bộ API:
```bash
npm run test:smoke
```
Kịch bản test sẽ tự động xác minh:
1. Health check máy chủ.
2. Đăng nhập và tạo JWT token hợp lệ.
3. Kiểm tra thông tin phiên làm việc (`/api/auth/me`).
4. Kiểm tra quyền truy cập Dashboard và danh sách sinh viên.
5. Kiểm tra API phân công giảng dạy (`/api/assignments`).
6. Kiểm tra bảo mật phân quyền (Sinh viên bị chặn truy cập API quản trị với mã HTTP 403).

---

## 🌟 Các Tính Năng Nổi Bật
- **Cấu trúc module chuẩn Express**: Tách biệt rõ ràng Config, Middleware, Routes, Controllers.
- **SQLite tốc độ cao**: Chạy ở chế độ WAL, tối ưu cho xử lý dữ liệu đồng thời.
- **Xác thực bảo mật**: Sử dụng chuẩn JWT kết hợp băm mật khẩu `bcryptjs`.
- **Giao diện tích hợp thông minh**: Kiểm tra trùng lịch học theo thời gian thực, giới hạn không quá 12 tiết/ngày, lưới lịch trực quan theo tuần.

