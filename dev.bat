@echo off
chcp 65001 >nul
title Hệ thống Phân tích Dữ liệu Học tập - Development Server (Nodemon)
cd /d "%~dp0"

if not exist node_modules (
    echo [THÔNG BÁO] Đang cài đặt thư viện...
    call npm install
)

if not exist .env copy .env.example .env >nul

echo [DEV MODE] Đang chạy server chế độ tự động reload khi sửa code...
call npm run dev
pause

