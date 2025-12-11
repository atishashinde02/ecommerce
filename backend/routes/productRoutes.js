const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get all products
router.get("/", (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) {
      console.error("Fetch products error:", err); // log the error for debugging
      return res.status(500).json({ error: "Failed to fetch products" });
    }
    res.json(results);
  });
});

module.exports = router;
