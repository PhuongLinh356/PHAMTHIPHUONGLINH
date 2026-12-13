require('dotenv').config();

module.exports = {
  PORT: Number(process.env.PORT || 3002),
  JWT_SECRET: process.env.JWT_SECRET || 'dev_only_change_this_secret',
  DB_FILE: process.env.DB_FILE || './database/app.db',
  NODE_ENV: process.env.NODE_ENV || 'development'
};
