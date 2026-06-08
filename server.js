// const express = require("express");
// const cors = require("cors");
// const pool = require("./db");

// const app = express();

// app.use(cors());
// app.use(express.json());

// // ---------------- USERS ----------------
// app.get("/users", async (req, res) => {
//   const result = await pool.query("SELECT * FROM Users");
//   res.json(result.rows);
// });

// // CREATE USER
// app.post("/users", async (req, res) => {
//   const { username, email, password_hash } = req.body;

//   const result = await pool.query(
//     "INSERT INTO Users (username, email, password_hash) VALUES ($1,$2,$3) RETURNING *",
//     [username, email, password_hash]
//   );

//   res.json(result.rows[0]);
// });

// // ---------------- MENU ----------------
// app.get("/menu", async (req, res) => {
//   const result = await pool.query("SELECT * FROM MenuItems");
//   res.json(result.rows);
// });

// // ---------------- ORDERS ----------------
// app.get("/orders", async (req, res) => {
//   const result = await pool.query("SELECT * FROM Orders");
//   res.json(result.rows);
// });

// // CREATE ORDER
// app.post("/orders", async (req, res) => {
//   const { user_id, total_amount } = req.body;

//   const result = await pool.query(
//     "INSERT INTO Orders (user_id, total_amount) VALUES ($1,$2) RETURNING *",
//     [user_id, total_amount]
//   );

//   res.json(result.rows[0]);
// });

// // ---------------- ORDER ITEMS ----------------
// app.get("/order-items", async (req, res) => {
//   const result = await pool.query("SELECT * FROM OrderItems");
//   res.json(result.rows);
// });

// // ---------------- START SERVER ----------------
// const PORT = 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });


const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/users");
const orderRoutes = require("./routes/orders");
const menuRoutes = require("./routes/menu");

const app = express();

app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
    res.send("Food Ordering API Running...");
});

// Routes
app.use("/users", userRoutes);
app.use("/orders", orderRoutes);
app.use("/menu", menuRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});