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
    console.log("✅ MySQL Connected...");
});

// Fetch menu items

app.get("/menu", (req, res) => {
    const menu = [
        { id: 1, name: "Salmon", price: 800},
        { id: 2, name: "Burger", price: 950 },
        { id: 3, name: "GarlicRibs", price: 890 },
        { id: 4, name: "FiredPaneer", price: 1500 },
        { id: 5, name: "Steak", price: 9990 },
        { id: 6, name: "Corn", price: 1100 },
        { id: 7, name: "BahubaliTahli", price: 9990 },
        { id: 8, name: "Idli", price: 300 }
   
    ];
    res.json(menu);
});



// Place an order
app.post("/order", (req, res) => {
    const { customer_id, dish_name } = req.body;
    const sql = "INSERT INTO Orders (customer_id, dish_name) VALUES (?, ?)";
    db.query(sql, [customer_id, dish_name], (err, result) => {
        if (err) throw err;
        res.json({ message: "✅ Order placed!", orderId: result.insertId });
    });
});

// Fetch customer orders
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


//Start server
app.listen(5000, () => {
    console.log("🚀 Server running on http://localhost:5000");
});


