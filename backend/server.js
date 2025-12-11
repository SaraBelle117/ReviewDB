const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/users', (req, res) => {
    const mockUsers = [
        {id: 1, name: 'Sara', email: 'sara.belle.theriault@gmail.com'},
        {id: 2, name: 'Alan', email: 'alanmoore@gmail.com'}
    ];
    res.json(mockUsers);
});

app.post('/api/users', (req, res) => {
    const newUser = req.body;

    res.status(201).json({id: 3, ...newUser});
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

app.get('/api/professionals', (req, res) => {
    const mockProfessionals = [
        { id: 1, name: 'Dr. Kim Moore', category: 'Doctor', location: 'Ames, IA', avgRating: 4.8 },
        { id: 2, name: 'Prof. John Smith', category: 'Professor', location: 'Des Moines, IA', avgRating: 4.2 },
        { id: 3, name: 'Dr. Lisa Chen', category: 'Therapist', location: 'Ames, IA', avgRating: 4.9 },
        { id: 4, name: 'Mike Johnson', category: 'Tutor', location: 'Iowa City, IA', avgRating: 3.5 },
        { id: 5, name: 'Dr. Sarah Williams', category: 'Doctor', location: 'Ankeny, IA', avgRating: 4.0 },
        { id: 6, name: 'Sara Theriault', category: 'Technician', location: 'Ames, IA', avgRating: 5.0 }
    ];
    res.json(mockProfessionals);
});