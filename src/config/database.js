const path = require('path');
const fs = require('fs');
const env = require('./env');

const resolved = path.resolve(env.DB_FILE);
fs.mkdirSync(path.dirname(resolved), { recursive: true });

let db;

try {
  // Ưu tiên sử dụng module SQLite có sẵn của Node.js (Node 22+)
  const { DatabaseSync } = require('node:sqlite');
  db = new DatabaseSync(resolved);

  // Thêm các hàm tiện ích tương thích
  db.pragma = function (statement) {
    try {
      db.exec(`PRAGMA ${statement};`);
    } catch (e) {
      // Bỏ qua lỗi pragma nếu không hỗ trợ
    }
  };

  db.transaction = function (fn) {
    return function (...args) {
      db.exec('BEGIN');
      try {
        const result = fn(...args);
        db.exec('COMMIT');
        return result;
      } catch (err) {
        db.exec('ROLLBACK');
        throw err;
      }
    };
  };
} catch (nativeErr) {
  // Dự phòng sử dụng better-sqlite3 nếu môi trường cũ
  try {
    const BetterSqlite3 = require('better-sqlite3');
    db = new BetterSqlite3(resolved);
  } catch (betterErr) {
    console.error('❌ Không thể khởi tạo SQLite driver:', nativeErr.message);
    throw nativeErr;
  }
}

// Thiết lập tối ưu hiệu năng và toàn vẹn dữ liệu
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
db.pragma('busy_timeout = 10000');
db.pragma('synchronous = NORMAL');

// Khởi tạo các bảng dữ liệu nếu chưa tồn tại
db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('admin','teacher','student')),
  full_name TEXT NOT NULL,
  student_code TEXT,
  teacher_code TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_code TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  class_name TEXT DEFAULT '',
  email TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  status TEXT DEFAULT 'Đang học',
  faculty TEXT DEFAULT '',
  major TEXT DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS teachers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  teacher_code TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  email TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  department TEXT DEFAULT '',
  degree TEXT DEFAULT '',
  faculty TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS courses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_code TEXT NOT NULL UNIQUE,
  course_name TEXT NOT NULL,
  credits INTEGER NOT NULL DEFAULT 3,
  semester TEXT DEFAULT '',
  teacher_id INTEGER,
  major TEXT DEFAULT '',
  course_type TEXT DEFAULT 'Chuyên ngành',
  faculty TEXT DEFAULT '',
  prerequisite TEXT DEFAULT '',
  FOREIGN KEY(teacher_id) REFERENCES teachers(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS registrations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL,
  course_id INTEGER NOT NULL,
  registered_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(student_id, course_id),
  FOREIGN KEY(student_id) REFERENCES students(id) ON DELETE CASCADE,
  FOREIGN KEY(course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS grades (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL,
  course_id INTEGER NOT NULL,
  score REAL CHECK(score >= 0 AND score <= 10),
  letter_grade TEXT DEFAULT '',
  academic_year TEXT DEFAULT '',
  semester TEXT DEFAULT '',
  UNIQUE(student_id, course_id, academic_year, semester),
  FOREIGN KEY(student_id) REFERENCES students(id) ON DELETE CASCADE,
  FOREIGN KEY(course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS schedules (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL,
  teacher_id INTEGER,
  day_of_week INTEGER NOT NULL CHECK(day_of_week BETWEEN 1 AND 7),
  start_time TEXT NOT NULL,
  end_time TEXT NOT NULL,
  room TEXT DEFAULT '',
  semester TEXT DEFAULT '',
  FOREIGN KEY(course_id) REFERENCES courses(id) ON DELETE CASCADE,
  FOREIGN KEY(teacher_id) REFERENCES teachers(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS teaching_assignments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  teacher_id INTEGER,
  course_id INTEGER,
  semester TEXT DEFAULT 'HK1',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(teacher_id) REFERENCES teachers(id) ON DELETE SET NULL,
  FOREIGN KEY(course_id) REFERENCES courses(id) ON DELETE CASCADE
);
`);

// Tự động nâng cấp bảng (migrations) cho các cơ sở dữ liệu đã tồn tại
try { db.exec("ALTER TABLE students ADD COLUMN faculty TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN major TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN dob TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN gender TEXT DEFAULT 'Nam';"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN citizen_id TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN specialization TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN cohort TEXT DEFAULT 'K24';"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN entry_year INTEGER DEFAULT 2024;"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN graduation_year INTEGER DEFAULT 2028;"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN training_type TEXT DEFAULT 'Chính quy';"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN permanent_address TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN current_address TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN father_name TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN father_phone TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN mother_name TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN mother_phone TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN emergency_name TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN emergency_phone TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN emergency_relation TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE students ADD COLUMN photo TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE teachers ADD COLUMN degree TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE teachers ADD COLUMN faculty TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE teachers ADD COLUMN photo TEXT DEFAULT '';"); } catch (e) {}

// Bổ sung các cột chi tiết cho grades (chuyên cần, giữa kỳ, cuối kỳ, điểm tổng)
try { db.exec("ALTER TABLE grades ADD COLUMN attendance REAL DEFAULT 10;"); } catch (e) {}
try { db.exec("ALTER TABLE grades ADD COLUMN midterm REAL DEFAULT 0;"); } catch (e) {}
try { db.exec("ALTER TABLE grades ADD COLUMN final_score REAL DEFAULT 0;"); } catch (e) {}
try { db.exec("ALTER TABLE grades ADD COLUMN total_score REAL DEFAULT 0;"); } catch (e) {}

// Bổ sung các cột thông tin học phí & học kỳ cho registrations
try { db.exec("ALTER TABLE registrations ADD COLUMN status TEXT DEFAULT 'Đã thanh toán';"); } catch (e) {}
try { db.exec("ALTER TABLE registrations ADD COLUMN paid_date TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE registrations ADD COLUMN receipt_code TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE registrations ADD COLUMN semester TEXT DEFAULT 'Học kỳ 1';"); } catch (e) {}
try { db.exec("ALTER TABLE registrations ADD COLUMN school_year TEXT DEFAULT '2026-2027';"); } catch (e) {}

// Bổ sung cột ghi chú dời lịch / dạy bù cho schedules
try { db.exec("ALTER TABLE schedules ADD COLUMN note TEXT DEFAULT '';"); } catch (e) {}

// Bổ sung các cột ngành đào tạo & phân loại môn học cho courses
try { db.exec("ALTER TABLE courses ADD COLUMN major TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE courses ADD COLUMN course_type TEXT DEFAULT 'Chuyên ngành';"); } catch (e) {}
try { db.exec("ALTER TABLE courses ADD COLUMN faculty TEXT DEFAULT '';"); } catch (e) {}
try { db.exec("ALTER TABLE courses ADD COLUMN prerequisite TEXT DEFAULT '';"); } catch (e) {}

module.exports = db;
