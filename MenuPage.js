const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root123",
    database: "SmartRestaurant"
});

db.connect(err => {
    if (err) throw err;
    console.log("MySQL Connected...");
});

// Fetch menu items (can be stored in a DB or JSON file)
app.get("/menu", (req, res) => {
    const menu = [
        { id: 1, name: "Pizza", price: 10 },
        { id: 2, name: "Burger", price: 5 },
        { id: 3, name: "Pasta", price: 7 }
    ];
    res.json(menu);
});

// Place an order
app.post("/order", (req, res) => {
    const { customer_id, dish_name } = req.body;
    const sql = "INSERT INTO Orders (customer_id, dish_name) VALUES (?, ?)";
    db.query(sql, [customer_id, dish_name], (err, result) => {
        if (err) throw err;
        res.json({ message: "Order placed successfully", orderId: result.insertId });
    });
});

// Get order status
app.get("/orders/:customer_id", (req, res) => {
    const { customer_id } = req.params;
    const sql = "SELECT * FROM Orders WHERE customer_id = ?";
    db.query(sql, [customer_id], (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});



// AI-powered dish recommendations (simple version based on order history)
app.get("/recommend/:customer_id", (req, res) => {
    const { customer_id } = req.params;
    const sql = "SELECT dish_name, COUNT(dish_name) as count FROM Orders WHERE customer_id = ? GROUP BY dish_name ORDER BY count DESC LIMIT 1";
    db.query(sql, [customer_id], (err, results) => {
        if (err) throw err;
        if (results.length > 0) {
            res.json({ recommendation: results[0].dish_name });
        } else {
            res.json({ recommendation: "Try our Special Dish!" });
        }
    });
});

// Update order status (for kitchen staff)
app.put("/update-order/:order_id", (req, res) => {
    const { order_id } = req.params;
    const { status } = req.body;
    const sql = "UPDATE Orders SET status = ? WHERE id = ?";
    db.query(sql, [status, order_id], (err, result) => {
        if (err) throw err;
        res.json({ message: "Order status updated" });
    });
});

app.listen(3000, () => {
    console.log("Server running on port 5000");
});

