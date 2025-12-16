const db = require('../config/database');

const Booking = {
  create: async (bookingData) => {
    const sql = `INSERT INTO booking (check_in_date, check_out_date, guests, total_price, user_id, room_id) 
                 VALUES (?, ?, ?, ?, ?, ?)`;
    const [result] = await db.execute(sql, [
      bookingData.check_in_date,
      bookingData.check_out_date,
      bookingData.guests,
      bookingData.total_price,
      bookingData.user_id,
      bookingData.room_id
    ]);
    return result;
  },


  isRoomAvailable: async (roomId, checkInDate, checkOutDate) => {

    const sql = `
      SELECT COUNT(*) as count 
      FROM booking 
      WHERE room_id = ? 
      AND check_in_date < ? 
      AND ? < check_out_date
    `;
    
    const [rows] = await db.execute(sql, [roomId, checkOutDate, checkInDate]);
    
    return rows[0].count === 0;
  },

  getByUserId: async (userId) => {
    const sql = `
      SELECT b.*, r.name as room_name, h.name as hotel_name, h.city 
      FROM booking b 
      JOIN room r ON b.room_id = r.id 
      JOIN hotel h ON r.hotel_id = h.id 
      WHERE b.user_id = ? 
      ORDER BY b.id DESC
    `;
    const [rows] = await db.execute(sql, [userId]);
    return rows;
  }
};

module.exports = Booking;