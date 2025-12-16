const db = require('../config/database');

const Room = {
  getById: async (id) => {
    const sql = `
      SELECT r.*, h.name as hotel_name, h.city 
      FROM room r 
      JOIN hotel h ON r.hotel_id = h.id 
      WHERE r.id = ?
    `;
    const [rows] = await db.execute(sql, [id]);
    return rows[0];
  }
};

module.exports = Room;