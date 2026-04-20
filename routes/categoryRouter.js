const express = require("express");
const router = express.Router();
const pool = require("../db/pool");

// show single category + items
router.get("/:id", async (req, res) => {
  const categoryId = req.params.id;

  const category = await pool.query(
    "SELECT * FROM categories WHERE id = $1",
    [categoryId]
  );

  const items = await pool.query(
    "SELECT * FROM items WHERE category_id = $1",
    [categoryId]
  );

  res.render("category", {
    category: category.rows[0],
    items: items.rows,
  });
});

router.post("/:id/delete", async (req, res) => {
  const id = req.params.id;
  const { adminPassword } = req.body;

  const ADMIN_PASSWORD = "fun123";

  if (adminPassword !== ADMIN_PASSWORD) {
    return res.send("Wrong admin password");
  }

  const items = await pool.query(
    "SELECT * FROM items WHERE category_id = $1",
    [id]
  );

  if (items.rows.length > 0) {
    return res.send("Cannot delete category. It still has items.");
  }

  await pool.query("DELETE FROM categories WHERE id = $1", [id]);

  res.redirect("/");
});

module.exports = router;