const path = require('path');
const fs = require('fs');
const db = require('../src/config/database');

const sqlFile = process.argv[2] 
    ? path.resolve(process.argv[2]) 
    : path.join(__dirname, '../database/app.sql');

if (!fs.existsSync(sqlFile)) {
    console.error(`❌ Không tìm thấy file SQL tại: ${sqlFile}`);
    process.exit(1);
}

console.log(`⏳ Đang nạp dữ liệu từ file SQL: ${sqlFile}...`);
const sqlContent = fs.readFileSync(sqlFile, 'utf8');

try {
    db.exec(sqlContent);
    console.log(`✅ Đã nạp thành công dữ liệu từ file SQL vào Database!`);
    
    // Thống kê nhanh
    const tables = ['users', 'students', 'teachers', 'courses', 'registrations', 'grades', 'schedules', 'teaching_assignments'];
    console.log(`📊 Thống kê các bảng:`);
    tables.forEach(t => {
        try {
            const count = db.prepare(`SELECT count(*) as c FROM "${t}"`).get();
            console.log(`   - ${t}: ${count.c} bản ghi`);
        } catch (e) {}
    });
} catch (err) {
    console.error(`❌ Lỗi khi thực thi file SQL:`, err.message);
    process.exit(1);
}
