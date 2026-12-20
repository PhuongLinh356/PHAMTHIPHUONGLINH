const http = require('http');
const app = require('../src/app');
const db = require('../src/config/database');
const bcrypt = require('bcryptjs');

let CURRENT_PORT = 3000;

function request(method, path, data = null, token = null) {
  return new Promise((resolve, reject) => {
    const postData = data ? JSON.stringify(data) : null;
    
    const options = {
      hostname: '127.0.0.1',
      port: CURRENT_PORT,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    if (postData) {
      options.headers['Content-Length'] = Buffer.byteLength(postData);
    }

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(body) });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', reject);
    if (postData) {
      req.write(postData);
    }
    req.end();
  });
}

async function runTests() {
  console.log('🧪 Bắt đầu kiểm thử toàn diện hệ thống API (Smoke Tests)...\n');
  
  let internalServer = null;
  try {
    await request('GET', '/api/health');
  } catch (err) {
    internalServer = await new Promise((resolve, reject) => {
      const s = app.listen(0, '127.0.0.1', () => {
        CURRENT_PORT = s.address().port;
        resolve(s);
      });
      s.on('error', reject);
    });
  }

  let passed = 0;
  let total = 0;

  async function test(name, fn) {
    total++;
    try {
      await fn();
      console.log(`  ✅ [PASS] ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ❌ [FAIL] ${name}: ${err.message}`);
    }
  }

  try {
    // 1. Health check
    await test('GET /api/health trả về status 200 và ok=true', async () => {
      const res = await request('GET', '/api/health');
      if (res.status !== 200 || !res.data.ok) throw new Error(`Status ${res.status}`);
    });

    // 2. Login admin
    let adminToken = '';
    await test('POST /api/auth/login (admin) trả về JWT token', async () => {
      const res = await request('POST', '/api/auth/login', { username: 'admin', password: 'admin123' });
      if (res.status !== 200 || !res.data.token) throw new Error(`Đăng nhập thất bại: ${JSON.stringify(res.data)}`);
      adminToken = res.data.token;
    });

    // 3. Auth me
    await test('GET /api/auth/me trả về thông tin admin', async () => {
      const res = await request('GET', '/api/auth/me', null, adminToken);
      if (res.status !== 200 || res.data.user.role !== 'admin') throw new Error(`Dữ liệu không khớp: ${JSON.stringify(res.data)}`);
    });

    // 4. Dashboard
    await test('GET /api/dashboard trả về các chỉ số thống kê', async () => {
      const res = await request('GET', '/api/dashboard', null, adminToken);
      if (res.status !== 200 || typeof res.data.students !== 'number') throw new Error(`Lỗi dashboard: ${JSON.stringify(res.data)}`);
    });

    // 5. Students list
    await test('GET /api/students trả về danh sách sinh viên', async () => {
      const res = await request('GET', '/api/students', null, adminToken);
      if (res.status !== 200 || !Array.isArray(res.data)) throw new Error(`Lỗi students: ${JSON.stringify(res.data)}`);
    });

    // 6. Assignments
    await test('GET /api/assignments trả về danh sách phân công giảng dạy', async () => {
      const res = await request('GET', '/api/assignments');
      if (res.status !== 200 || !Array.isArray(res.data)) throw new Error(`Lỗi assignments: ${JSON.stringify(res.data)}`);
    });

    // 7. Security: Role authorization check
    let studentToken = '';
    // Tạo tạm tài khoản sinh viên thử nghiệm rồi dọn dẹp sau khi kiểm tra
    db.prepare(`
      INSERT OR REPLACE INTO users(username, password_hash, role, full_name, student_code)
      VALUES ('TEST_SV', ?, 'student', 'Sinh viên Test', 'TEST_SV')
    `).run(bcrypt.hashSync('123456', 10));

    try {
      await test('POST /api/auth/login (Sinh viên)', async () => {
        const res = await request('POST', '/api/auth/login', { username: 'TEST_SV', password: '123456' });
        if (res.status !== 200 || !res.data.token) throw new Error(`Đăng nhập SV thất bại`);
        studentToken = res.data.token;
      });

      await test('Bảo mật: Sinh viên không được phép tạo sinh viên mới (HTTP 403)', async () => {
        const res = await request('POST', '/api/students', { student_code: 'TEST999', full_name: 'Test' }, studentToken);
        if (res.status !== 403) throw new Error(`Kỳ vọng 403 nhưng nhận được ${res.status}`);
      });
    } finally {
      db.prepare("DELETE FROM users WHERE username = 'TEST_SV'").run();
    }

    console.log(`\n==================================================`);
    console.log(`🏁 Kết quả kiểm thử: ${passed}/${total} bài test ĐẠT YÊU CẦU`);
    console.log(`==================================================\n`);

  } finally {
    if (internalServer) {
      await new Promise(resolve => internalServer.close(resolve));
    }
  }

  if (passed !== total) process.exit(1);
}

runTests().catch(err => {
  console.error('Lỗi khi chạy bài test:', err);
  process.exit(1);
});
