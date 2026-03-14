-- HungerSense Database Schema
CREATE DATABASE IF NOT EXISTS hungersense;
USE hungersense;

DROP TABLE IF EXISTS donations;
DROP TABLE IF EXISTS crises;
DROP TABLE IF EXISTS users;

-- Users table for implicit identity
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_id VARCHAR(255) UNIQUE NOT NULL,
    display_name VARCHAR(100) DEFAULT 'Community Member',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crises Reports
CREATE TABLE IF NOT EXISTS crises (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_id VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    urgency INT NOT NULL,
    location VARCHAR(255),
    coordinates VARCHAR(255),
    description TEXT,
    photo_url TEXT,
    display_name VARCHAR(100),
    is_anonymous BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (device_id) REFERENCES users(device_id)
);

-- Donations & Requests
CREATE TABLE IF NOT EXISTS donations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_id VARCHAR(255) NOT NULL,
    item_name VARCHAR(255) NOT NULL,
    qty_label VARCHAR(50),
    qty_value INT DEFAULT 1,
    city VARCHAR(100),
    type ENUM('donation', 'request') NOT NULL,
    tag VARCHAR(50),
    expiry_mins INT DEFAULT 60,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (device_id) REFERENCES users(device_id)
);
