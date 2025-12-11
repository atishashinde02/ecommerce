const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Middleware to check if user is logged in
function isAuthenticated(req, res, next) {
  if (!req.session.user) return res.status(401).json({ error: "Not logged in" });
  next();
}

// Get cart items
router.get("/", isAuthenticated, (req, res) => {
  const userId = req.session.user.id;

  db.query("SELECT * FROM cart WHERE user_id = ?", [userId], (err, results) => {
    if (err) {
      console.error("Fetch cart error:", err);
      return res.status(500).json({ error: "Failed to fetch cart" });
    }
    res.json(results);
  });
});

// Add item to cart
router.post("/add", isAuthenticated, (req, res) => {
  const userId = req.session.user.id;
  const { product_id, quantity } = req.body;

  if (!product_id || !quantity) {
    return res.status(400).json({ error: "Product ID and quantity are required" });
  }

  db.query(
    "INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)",
    [userId, product_id, quantity],
    (err) => {
      if (err) {
        console.error("Add to cart error:", err);
        return res.status(500).json({ error: "Failed to add to cart" });
      }
      res.json({ message: "Item added to cart" });
    }
  );
});

module.exports = router;
