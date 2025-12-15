USE reviewdb;

-- Users
INSERT INTO users (username, email, password, role, picture) VALUES 
('Sara Theriault', 'sarab117@iastate.edu', 'password123', 'user', '/uploads/1765646645509-sara-profile.jpeg'),
('Griffin Volquartsen', 'griffinv@iastate.edu', 'password123', 'user', NULL),
('Admin', 'admin@test.com', 'admin123', 'admin', NULL);

-- Professionals
INSERT INTO professionals (name, category, location, avgRating, picture) VALUES 
('Dr. Kim Moore', 'Doctor', 'Ames, IA', 4.8, NULL),
('Prof. John Smith', 'Professor', 'Des Moines, IA', 4.2, NULL),
('Dr. Lisa Chen', 'Therapist', 'Ames, IA', 4.9, NULL);

-- Reviews
INSERT INTO reviews (profId, userId, rating, comment) VALUES 
(1, 1, 5, 'Great doctor! Very thorough and caring.'),
(2, 1, 4, 'Explains concepts well, but lectures can be long.'),
(1, 2, 4, 'Good experience overall.');

-- Saved Professionals
INSERT INTO saved_professionals (userId, profId) VALUES 
(1, 1),
(1, 3),
(2, 2);