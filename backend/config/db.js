const mysql = require("mysql2");

// Create a connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "cs2302119", // your MySQL password
  database: "product_app"
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed!");
    console.error("Error code:", err.code);
    console.error("Error message:", err.message);
    return;
  }
  console.log("✅ MySQL Connected Successfully!");
});

module.exports = db;
