const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

const pool = mysql.createPool(dbConfig);
 
// Test database connection 
async function initializeDatabase() {
  try {
    console.log('Connected to MySQL database successfully');

    
    try {
      const [hotels] = await pool.execute('SELECT COUNT(*) as count FROM hotel');
      const [rooms] = await pool.execute('SELECT COUNT(*) as count FROM room');
      const [users] = await pool.execute('SELECT COUNT(*) as count FROM user');
      const [bookings] = await pool.execute('SELECT COUNT(*) as count FROM booking');

      console.log(`Database status: ${hotels[0].count} hotels, ${rooms[0].count} rooms, ${users[0].count} users, ${bookings[0].count} bookings`);
    } catch (error) {
      console.log('Error checking existing data:', error.message);
    }

  } catch (error) {
    console.error('Error connecting to database:', error);
  }
}

// Initialize database when the app starts
initializeDatabase();

module.exports = pool;