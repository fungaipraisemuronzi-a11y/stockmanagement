const express = require("express");
const router = express.Router();
const pool = require("../db/pool");

// show form
router.get("/new", async (req, res) => {
  const categories = await pool.query("SELECT * FROM categories");

  res.render("item_form", {
    categories: categories.rows,
  });
});

// create item
router.post("/new", async (req, res) => {
  const { name, description, price, quantity, category_id } = req.body;

  await pool.query(
    "INSERT INTO items (name, description, price, quantity, category_id) VALUES ($1,$2,$3,$4,$5)",
    [name, description, price, quantity, category_id]
  );

  res.redirect("/");
});

// show edit form
router.get("/:id/edit", async (req, res) => {
  const id = req.params.id;

  const result = await pool.query(
    "SELECT * FROM items WHERE id = $1",
    [id]
  );

  res.render("item_edit", { item: result.rows[0] });
});

// update item
router.post("/:id/edit", async (req, res) => {
  const id = req.params.id;
  const { name, description, price, quantity } = req.body;

  await pool.query(
    "UPDATE items SET name=$1, description=$2, price=$3, quantity=$4 WHERE id=$5",
    [name, description, price, quantity, id]
  );

  res.redirect("/");
});

// delete item
router.post("/:id/delete", async (req, res) => {
  const id = req.params.id;
  const { adminPassword } = req.body;

  const ADMIN_PASSWORD = "admin123";

  if (adminPassword !== ADMIN_PASSWORD) {
    return res.send("Wrong admin password");
  }

  await pool.query("DELETE FROM items WHERE id = $1", [id]);

  res.redirect("/");
});

module.exports = router;