const app = require('./app');
const env = require('./config/env');
const { execSync } = require('child_process');

function freePort(port) {
  try {
    if (process.platform === 'win32') {
      const myPid = process.pid;
      const pids = new Set();

      // 1. Thử dùng PowerShell Get-NetTCPConnection (chuẩn xác nhất)
      try {
        const psOut = execSync(`powershell -NoProfile -Command "Get-NetTCPConnection -LocalPort ${port} -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess"`, {
          encoding: 'utf8',
          stdio: ['pipe', 'pipe', 'ignore'],
          timeout: 4000
        });
        psOut.trim().split(/\r?\n/).forEach(line => {
          const pid = parseInt(line.trim(), 10);
          if (pid && pid !== myPid) pids.add(pid);
        });
      } catch (err) {}

      // 2. Thử thêm bằng netstat dự phòng
      try {
        const output = execSync(`netstat -ano | findstr :${port}`, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] });
        const lines = output.trim().split(/\r?\n/);
        for (const line of lines) {
          const parts = line.trim().split(/\s+/);
          if (parts.length >= 5 && parts[1].includes(`:${port}`)) {
            const pid = parseInt(parts[parts.length - 1], 10);
            if (pid && pid !== myPid) {
              pids.add(pid);
            }
          }
        }
      } catch (err) {}

      // 3. Tiến hành giải phóng tất cả PID đang giữ cổng
      let killedAny = false;
      for (const pid of pids) {
        try {
          execSync(`taskkill /F /PID ${pid}`, { stdio: 'ignore' });
          console.log(`🧹 Đã tự động giải phóng tiến trình cũ (PID: ${pid}) đang chiếm cổng ${port}.`);
          killedAny = true;
        } catch (e) {
          try {
            execSync(`powershell -NoProfile -Command "Stop-Process -Id ${pid} -Force -ErrorAction SilentlyContinue"`, { stdio: 'ignore' });
            killedAny = true;
          } catch (err2) {}
        }
      }

      // Nếu vừa tắt tiến trình cũ, tạm dừng 600ms để hệ điều hành Windows giải phóng socket hoàn toàn
      if (killedAny) {
        try {
          execSync(`powershell -NoProfile -Command "Start-Sleep -Milliseconds 600"`, { stdio: 'ignore' });
        } catch (e) {}
      }
    }
  } catch (e) {
    // Không có tiến trình nào chiếm cổng
  }
}

function startServer(port = 3002, retryCount = 2) {
  const targetPort = Number(port || env.PORT || 3002);

  // Luôn chủ động giải phóng cổng trước khi bind nếu có tiến trình treo
  freePort(targetPort);

  const server = app.listen(targetPort, () => {
    console.log('================================================================');
    console.log(`🎓 HỆ THỐNG PHÂN TÍCH DỮ LIỆU HỌC TẬP (ĐACN)`);
    console.log('================================================================');
    console.log(`🌐 Trang web hoạt động tại: http://localhost:${targetPort}`);
    console.log(`📡 Backend API:            http://localhost:${targetPort}/api`);
    console.log(`🩺 Kiểm tra trạng thái:     http://localhost:${targetPort}/api/health`);
    console.log(`📁 Cơ sở dữ liệu:          ${env.DB_FILE}`);
    console.log('----------------------------------------------------------------');
    console.log(`🔑 TÀI KHOẢN ĐĂNG NHẬP MẶC ĐỊNH:`);
    console.log(`   • Quản trị viên : Admin  | Mật khẩu: admin123`);
    console.log(`   • Giảng viên    : GV001   | Mật khẩu: 123456`);
    console.log(`   • Sinh viên     : SV001   | Mật khẩu: 123456`);
    console.log('================================================================');
    console.log('👉 Nhấn Ctrl + C để dừng hệ thống bất kỳ lúc nào.');
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      if (retryCount > 0) {
        console.warn(`⚠️ Cổng ${targetPort} đang bận. Đang giải phóng và thử lại (${retryCount} lần còn lại)...`);
        freePort(targetPort);
        setTimeout(() => {
          startServer(targetPort, retryCount - 1);
        }, 1200);
      } else {
        console.error(`❌ Cổng ${targetPort} không thể khởi động sau các lần thử. Vui lòng chạy lệnh: Stop-Process -Name node -Force`);
        process.exit(1);
      }
    } else {
      console.error('❌ Lỗi khởi động server:', err.message);
      process.exit(1);
    }
  });

  process.on('SIGINT', () => {
    console.log('\n🛑 Đang dừng server (SIGINT)...');
    server.close(() => {
      console.log('✅ Server đã dừng an toàn.');
      process.exit(0);
    });
  });

  process.on('SIGTERM', () => {
    console.log('\n🛑 Đang dừng server (SIGTERM)...');
    server.close(() => {
      console.log('✅ Server đã dừng an toàn.');
      process.exit(0);
    });
  });

  process.on('uncaughtException', (err) => {
    console.error('💥 Lỗi uncaughtException:', err);
  });

  process.on('unhandledRejection', (reason, promise) => {
    console.error('💥 Lỗi unhandledRejection:', reason);
  });

  return server;
}

const initialPort = Number(env.PORT || 3002);
module.exports = startServer(initialPort);
