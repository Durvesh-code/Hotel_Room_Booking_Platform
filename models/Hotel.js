const db = require('../config/database');

const Hotel = {
  getAll: async () => {
    const sql = `SELECT * FROM hotel`;
    const [rows] = await db.execute(sql);
    return rows;
  },

  getById: async (id) => {
    const sql = `SELECT * FROM hotel WHERE id = ?`;
    const [rows] = await db.execute(sql, [id]);
    return rows[0];
  },

  getRoomsByHotelId: async (hotelId) => {
    const sql = `SELECT * FROM room WHERE hotel_id = ?`;
    const [rows] = await db.execute(sql, [hotelId]);
    return rows;
  },
  search: async (term) => {
    const sql = `SELECT * FROM hotel WHERE name LIKE ? OR city LIKE ?`;
    const wildcard = `%${term}%`;
    const [rows] = await db.execute(sql, [wildcard, wildcard]);
    return rows;
  },
};

module.exports = Hotel;