const mysql = require('mysql2');

// Create the connection pool
const pool = mysql.createPool({
  host: 'localhost',       // Your MySQL host (usually 'localhost')
  user: 'root',            // Your MySQL username (default is often 'root')
  password: '1123Tank!',    // REPLACE THIS with your actual MySQL password
  database: 'review_guard_db', // Must match the name in your database.sql file
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});


module.exports = pool.promise();