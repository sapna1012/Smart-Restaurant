const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root123',
    database: 'SmartRestaurant'
});

db.connect(err => {
    if (err) {
        console.error('Error connecting to MySQL:', err.stack);
        return;
    }
    console.log('Connected to MySQL as ID', db.threadId);
});

// Create a new customer
app.post('/customers', (req, res) => {
    const { first_name, last_name, email, phone_number } = req.body;
    const sql = 'INSERT INTO Customers (first_name, last_name, email, phone_number) VALUES (?, ?, ?, ?)';
    db.query(sql, [first_name, last_name, email, phone_number], (err, result) => {
        if (err) {
            console.error('Error creating customer:', err.stack);
            res.status(500).json({ error: 'Failed to create customer' });
            return;
        }
        res.json({ message: 'Customer created successfully!', customerId: result.insertId });
    });
});

// Start server
//Start server
app.listen(5000, () => {
    console.log("🚀 Server running on http://localhost:5000");
});
