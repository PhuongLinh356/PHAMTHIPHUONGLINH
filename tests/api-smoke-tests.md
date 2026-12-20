# Kiểm Thử Nhanh Toàn Diện API (Smoke Tests)

Bộ kiểm thử nhằm đảm bảo các API backend hoạt động chính xác trước khi đưa vào sử dụng.

## 1. Chạy Tự Động Bằng Node.js
Trong khi server đang chạy (`npm start`):
```bash
npm run test:smoke
```

## 2. Kịch Bản Kiểm Thử Thủ Công (CURL / Postman)

### 2.1 Kiểm tra trạng thái máy chủ (Health Check)
```bash
curl http://localhost:3000/api/health
# Kết quả mong đợi: {"ok": true, "service": "learning-analytics-api", ...}
```

### 2.2 Đăng nhập với quyền Quản trị viên (Admin)
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
# Nhận về JSON chứa "token" và thông tin user
```

### 2.3 Lấy thông tin tài khoản hiện tại
```bash
curl http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer <TOKEN_ADMIN>"
```

### 2.4 Xem Dashboard thống kê (Admin/Giảng viên)
```bash
curl http://localhost:3000/api/dashboard \
  -H "Authorization: Bearer <TOKEN_ADMIN>"
```

### 2.5 Danh sách Sinh viên
```bash
curl http://localhost:3000/api/students \
  -H "Authorization: Bearer <TOKEN_ADMIN>"
```

### 2.6 Danh sách Giảng viên
```bash
curl http://localhost:3000/api/teachers \
  -H "Authorization: Bearer <TOKEN_ADMIN>"
```

### 2.7 Danh sách Môn học
```bash
curl http://localhost:3000/api/courses \
  -H "Authorization: Bearer <TOKEN_ADMIN>"
```

### 2.8 Danh sách Phân công Giảng dạy
```bash
curl http://localhost:3000/api/assignments
```

### 2.9 Đăng nhập Sinh viên và kiểm tra phân quyền bảo mật
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"SV001","password":"123456"}'
```
Dùng token sinh viên để gọi `POST /api/students`:
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Authorization: Bearer <TOKEN_SV>" \
  -H "Content-Type: application/json" \
  -d '{"student_code":"SV999","full_name":"Test"}'
# Kết quả mong đợi: HTTP 403 Forbidden ("Bạn không có quyền thực hiện thao tác này.")
```

