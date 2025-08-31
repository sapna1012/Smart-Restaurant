CREATE DATABASE SmartRestaurant;
USE SmartRestaurant;
CREATE TABLE Customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    phone VARCHAR(15),
    preferences TEXT
);
CREATE TABLE Orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT,
    dish_name VARCHAR(255),
    status ENUM('Pending', 'Cooking', 'Ready', 'Served') DEFAULT 'Pending',
    order_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES Customers(id)
);
SET FOREIGN_KEY_CHECKS =0;
