# Cơ sở dữ liệu SQLite

Hệ thống sử dụng cơ sở dữ liệu SQLite nhúng trực tiếp, không yêu cầu cài đặt MySQL/PostgreSQL phức tạp.

## 1. Lưu Trữ
- **File nhị phân SQLite (Hệ thống chạy trực tiếp)**: `database/app.db`.
- **File kịch bản SQL (Dễ đọc, mở trong VS Code, import/export)**: 
  - `database/database.sql`
  - `database/app.sql`
- Cả 2 file `.sql` chứa toàn bộ câu lệnh `CREATE TABLE` và `INSERT INTO` của tất cả 8 bảng dữ liệu thực tế (80 sinh viên, 10 giảng viên, 15 môn, 560 điểm số, 560 đăng ký...).

## 2. Các lệnh thao tác với file .SQL
- **Xuất toàn bộ CSDL ra file .sql**:
  ```bash
  npm run db:export
  ```
- **Nạp lại dữ liệu từ file .sql vào database app.db**:
  ```bash
  npm run db:import
  ```

## 2. Danh Sách Các Bảng (Tables)
1. `users`: Tài khoản đăng nhập (Admin, Giảng viên, Sinh viên) - mật khẩu mã hóa bcrypt.
2. `students`: Thông tin hồ sơ sinh viên (Mã SV, họ tên, lớp, email, SĐT, trạng thái).
3. `teachers`: Thông tin giảng viên (Mã GV, họ tên, email, SĐT, khoa).
4. `courses`: Danh mục môn học (Mã môn, tên môn, tín chỉ, học kỳ, giảng viên phụ trách).
5. `registrations`: Dữ liệu đăng ký học phần của sinh viên.
6. `grades`: Điểm số học phần (điểm số 0-10, điểm chữ, năm học, học kỳ).
7. `schedules`: Thời khóa biểu các tiết học (thứ, giờ bắt đầu, kết thúc, phòng học).
8. `teaching_assignments`: Phân công nhiệm vụ giảng dạy cho giảng viên.

## 3. Sao Lưu & Phục Hồi (Backup)
- **Sao lưu**: Tắt server (`Ctrl + C`), sau đó copy file `database/app.db` lưu vào nơi an toàn.
- **Lưu ý bảo mật**: File `database/app.db` và các file tạm (`*.db-wal`, `*.db-shm`) đã được thêm vào `.gitignore` để tránh rò rỉ dữ liệu lên Git.

