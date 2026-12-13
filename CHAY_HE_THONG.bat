@echo off
chcp 65001 >nul
title HỆ THỐNG PHÂN TÍCH DỮ LIỆU HỌC TẬP (ĐACN)
color 0A

echo ================================================================
echo   🎓 ĐANG KHỞI ĐỘNG HỆ THỐNG PHÂN TÍCH DỮ LIỆU HỌC TẬP (ĐACN)
echo ================================================================
echo.

:: 1. Kiểm tra Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [!] Máy tính của bạn chưa nhận Node.js trong biến môi trường PATH.
    echo [*] Đang tự động mở giao diện trực tiếp trên trình duyệt...
    start "" "%~dp0public\index.html"
    echo.
    echo [*] Giao diện đã được mở thành công. Nhấn phím bất kỳ để thoát.
    pause >nul
    exit /b
)

:: 2. Tự động mở trình duyệt web cổng 3002 sau 1 giây
start "" "http://localhost:3002"

:: 3. Khởi chạy Server cổng 3002
echo [*] Server đang chạy tại: http://localhost:3002
echo [*] Trình duyệt web sẽ tự động mở trong giây lát...
echo.
echo ----------------------------------------------------------------
echo   TÀI KHOẢN ĐĂNG NHẬP MẶC ĐỊNH:
echo   • Quản trị viên : Admin  ^| Mật khẩu: admin123
echo   • Giảng viên    : GV001   ^| Mật khẩu: 123456
echo   • Sinh viên     : SV001   ^| Mật khẩu: 123456
echo ----------------------------------------------------------------
echo.
echo [!] Để dừng hệ thống, hãy đóng cửa sổ này hoặc nhấn Ctrl + C.
echo.

node src/server.js
pause
