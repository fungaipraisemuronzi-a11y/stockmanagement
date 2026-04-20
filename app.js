const express = require("express");
const app = express();
const path = require("path");
const pool = require("./db/pool");

const categoryRouter = require("./routes/categoryRouter");
const itemRouter = require("./routes/itemRouter");
const session = require("express-session");

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(session({
  secret: "inventory-secret",
  resave: false,
  saveUninitialized: true
}));

// view engine
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// HOME
app.get("/",requireLogin, async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM categories");
    res.render("index", { categories: result.rows });
  } catch (error) {
    console.error(error);
    res.send("Database error");
  }
});

// show login page
app.get("/login", (req, res) => {
  res.render("login");
});

// handle login
app.post("/login", (req, res) => {
  const { password } = req.body;

  if (password === "admin123") {
    req.session.loggedIn = true;
    return res.redirect("/");
  }

  res.send("Wrong password");
});

function requireLogin(req, res, next) {
  if (req.session.loggedIn) {
    next();
  } else {
    res.redirect("/login");
  }
}

// ADD CATEGORY FORM
app.get("/categories/new", (req, res) => {
  res.render("category_form");
});

// CREATE CATEGORY
app.post("/categories/new", async (req, res) => {
  const { name, description } = req.body;

  await pool.query(
    "INSERT INTO categories (name, description) VALUES ($1,$2)",
    [name, description]
  );

  res.redirect("/");
});

// routers
app.use("/categories", categoryRouter);
app.use("/items", itemRouter);

// server
app.listen(3001, () => {
  console.log("Server running on port 3001");
});