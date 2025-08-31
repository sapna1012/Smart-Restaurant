CREATE DATABASE SmartRestaurant;
USE SmartRestaurant;
CREATE TABLE Customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone_number VARCHAR(15)
);
Insert into Customers( id, first_name,last_name,email,phone_number) values(1,'Sapna','Singh','sapna@gmail.com',9988765432);
CREATE TABLE Orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT,
    dish_name VARCHAR(25),
    status ENUM('Pending', 'Cooking', 'Ready', 'Served') DEFAULT 'Pending',
    order_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES Customers(id)
);
Alter table orders modify dish_name varchar(230);

    
SET FOREIGN_KEY_CHECKS =0;