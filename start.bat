@echo off
chcp 65001 >nul
title Hệ thống Phân tích Dữ liệu Học tập - Server
cd /d "%~dp0"

echo ====================================================================
echo    HỆ THỐNG PHÂN TÍCH DỮ LIỆU HỌC TẬP - KHỞI ĐỘNG LOCAL
echo ====================================================================

:: 1. Kiểm tra Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [LỖI] Chưa tìm thấy Node.js trên máy!
    echo Vui lòng cài đặt Node.js từ https://nodejs.org/ trước khi tiếp tục.
    pause
    exit /b 1
)

:: 2. Kiểm tra file cấu hình .env
if not exist .env (
    echo [THÔNG BÁO] Đang tạo file cấu hình .env từ .env.example...
    copy .env.example .env >nul
)

:: 3. Kiểm tra cài đặt thư viện node_modules
if not exist node_modules (
    echo [THÔNG BÁO] Đang cài đặt các thư viện cần thiết (npm install)...
    call npm install
    if %errorlevel% neq 0 (
        echo [LỖI] Quá trình cài đặt thư viện thất bại!
        pause
        exit /b 1
    )
)

:: 4. Tự động khởi tạo dữ liệu mẫu nếu database chưa tồn tại
if not exist database\app.db (
    echo [THÔNG BÁO] Đang tạo cơ sở dữ liệu và dữ liệu mẫu ban đầu...
    call npm run seed
)

:: 5. Khởi chạy Server
echo.
echo [THÀNH CÔNG] Đang khởi động Server Node.js/Express...
echo Trình duyệt sẽ mở tại: http://localhost:3000
echo Nhấn Ctrl + C để dừng máy chủ.
echo ====================================================================
echo.

call npm start
pause

