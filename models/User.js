const db = require('../config/database');
const bcrypt = require('bcryptjs');

const User = {
  create: async (userData) => {
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const sql = `INSERT INTO user (username, password, email, first_name, last_name) 
                 VALUES (?, ?, ?, ?, ?)`;
    const [result] = await db.execute(sql, [
      userData.username,
      hashedPassword,
      userData.email,
      userData.first_name,
      userData.last_name
    ]);
    return result;
  },

  findByUsername: async (username) => {
    const sql = `SELECT * FROM user WHERE username = ?`;
    const [rows] = await db.execute(sql, [username]);
    return rows[0];
  },

  findByEmail: async (email) => {
    const sql = `SELECT * FROM user WHERE email = ?`;
    const [rows] = await db.execute(sql, [email]);
    return rows[0];
  },

  findById: async (id) => {
    const sql = `SELECT id, username, email, first_name, last_name FROM user WHERE id = ?`;
    const [rows] = await db.execute(sql, [id]);
    return rows[0];
  }
};

module.exports = User;