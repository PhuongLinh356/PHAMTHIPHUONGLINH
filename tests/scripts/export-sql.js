const path = require('path');
const fs = require('fs');
const db = require('../src/config/database');

function escapeSqlValue(val) {
    if (val === null || val === undefined) return 'NULL';
    if (typeof val === 'number') return String(val);
    if (typeof val === 'boolean') return val ? '1' : '0';
    return `'${String(val).replace(/'/g, "''")}'`;
}

function generateSqlDump() {
    let sql = `-- ============================================================\n`;
    sql += `-- HỆ THỐNG PHÂN TÍCH DỮ LIỆU HỌC TẬP - CƠ SỞ DỮ LIỆU SQL\n`;
    sql += `-- Xuất từ SQLite Database (app.db)\n`;
    sql += `-- Thời gian tạo: ${new Date().toLocaleString('vi-VN')}\n`;
    sql += `-- ============================================================\n\n`;
    sql += `PRAGMA foreign_keys = OFF;\n`;
    sql += `BEGIN TRANSACTION;\n\n`;

    const tables = [
        'users',
        'teachers',
        'courses',
        'students',
        'registrations',
        'grades',
        'schedules',
        'teaching_assignments'
    ];

    for (const tableName of tables) {
        const tableInfo = db.prepare(`SELECT sql FROM sqlite_master WHERE type='table' AND name=?`).get(tableName);
        if (!tableInfo || !tableInfo.sql) continue;

        sql += `-- ------------------------------------------------------------\n`;
        sql += `-- Cấu trúc bảng \`${tableName}\`\n`;
        sql += `-- ------------------------------------------------------------\n`;
        sql += `DROP TABLE IF EXISTS \`${tableName}\`;\n`;
        sql += `${tableInfo.sql};\n\n`;

        const cols = db.prepare(`PRAGMA table_info("${tableName}")`).all();
        const colNames = cols.map(c => `\`${c.name}\``);
        const rawColNames = cols.map(c => c.name);

        const rows = db.prepare(`SELECT * FROM "${tableName}"`).all();
        sql += `-- Dữ liệu bảng \`${tableName}\` (${rows.length} bản ghi)\n`;
        if (rows.length === 0) {
            sql += `-- (Trống)\n\n`;
            continue;
        }

        for (const row of rows) {
            const values = rawColNames.map(col => escapeSqlValue(row[col])).join(', ');
            sql += `INSERT INTO \`${tableName}\` (${colNames.join(', ')}) VALUES (${values});\n`;
        }
        sql += `\n`;
    }

    sql += `COMMIT;\n`;
    sql += `PRAGMA foreign_keys = ON;\n`;
    return sql;
}

const dump = generateSqlDump();
const appSqlPath = path.join(__dirname, '../database/app.sql');
const databaseSqlPath = path.join(__dirname, '../database/database.sql');

fs.writeFileSync(appSqlPath, dump, 'utf8');
fs.writeFileSync(databaseSqlPath, dump, 'utf8');

console.log(`✅ Đã xuất CSDL thành công ra 2 file SQL:`);
console.log(`   - ${appSqlPath}`);
console.log(`   - ${databaseSqlPath}`);
console.log(`Dung lượng: ${(fs.statSync(appSqlPath).size / 1024).toFixed(2)} KB`);
