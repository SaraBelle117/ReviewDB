USE reviewdb;
DROP TABLE IF EXISTS saved_professionals;
DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS professional_requests;
DROP TABLE IF EXISTS professionals;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    picture VARCHAR(255) DEFAULT NULL,
    bio TEXT,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

INSERT INTO categories (name) VALUES 
('Professor'), ('Doctor'), ('Therapist'), ('Tutor'), ('Technician');

CREATE TABLE professionals(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    location VARCHAR(100), 
    avgRating DECIMAL(2, 1) DEFAULT 0.0,
    picture VARCHAR(255) DEFAULT NULL,
    sentimentSummary TEXT
);

CREATE TABLE reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    profId INT NOT NULL,
    userId INT NOT NULL,
    rating INT NOT NULL,
    comment TEXT,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (profId) REFERENCES professionals(id),
    FOREIGN KEY (userId) REFERENCES users(id)
);

CREATE TABLE saved_professionals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    userId INT NOT NULL,
    profId INT NOT NULL,
    FOREIGN KEY (userId) REFERENCES users(id),
    FOREIGN KEY (profId) REFERENCES professionals(id)
);

CREATE TABLE professional_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    location VARCHAR(100),
    reason TEXT,
    requestedBy INT,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (requestedBy) REFERENCES users(id) ON DELETE SET NULL
);