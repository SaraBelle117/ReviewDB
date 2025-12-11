USE reviewdb;
DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS professionals;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user'
);

CREATE TABLE professionals(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    location VARCHAR(100), 
    avgRating DECIMAL(2, 1) DEFAULT 0.0,
    sentimentSummary TEXT
);

CREATE TABLE reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    profId INT NOT NULL,
    userId INT NOT NULL,
    rating INT NOT NULL,
    comment TEXT,
    FOREIGN KEY (profId) REFERENCES professionals(id),
    FOREIGN KEY (userId) REFERENCES users(id)
);