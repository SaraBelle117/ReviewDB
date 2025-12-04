const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors()); // Allows port 5173 to interact port 5000
app.use(express.json()); // Parses JSON bodies

// --- MOCK DATA ---

const professionals = [
  {
    id: 1,
    name: "Dr. Sarah Jenkins",
    specialty: "Dermatologist",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300",
    sentimentSummary: "Patients consistently praise Dr. Jenkins for her thorough examinations and empathetic bedside manner. While wait times can be slightly long, the consensus is that her expertise is worth the wait.",
    reviews: [
      { id: 101, user: "Alice M.", rating: 5, comment: "Saved my skin! Literally." },
      { id: 102, user: "Bob D.", rating: 4, comment: "Great doctor, but parking is a nightmare." }
    ]
  },
  {
    id: 2,
    name: "James Wilson, CPA",
    specialty: "Tax Consultant",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300&h=300",
    sentimentSummary: "Clients value James for his deep knowledge of tax law and ability to explain complex concepts. Some users noted slower response times during peak tax season.",
    reviews: [
      { id: 201, user: "Charlie", rating: 5, comment: "Got me a huge refund." }
    ]
  }
];

// --- ROUTES ---


app.post('/auth/login', (req, res) => {
  const { email, password } = req.body;

  // MOCK LOGIC: If email contains "admin", they are an admin. Otherwise, user.
  if (email.includes('admin')) {
    res.json({ 
      success: true, 
      role: 'admin', 
      user: { name: 'Admin User', email },
      token: 'mock-jwt-token-admin-123'
    });
  } else {
    res.json({ 
      success: true, 
      role: 'user', 
      user: { name: 'Regular User', email },
      token: 'mock-jwt-token-user-456'
    });
  }
});

//Get Professional Details by ID
app.get('/api/professionals/:id', (req, res) => {
  const proId = parseInt(req.params.id);
  const professional = professionals.find(p => p.id === proId);

  if (professional) {
    res.json(professional);
  } else {
    res.status(404).json({ message: "Professional not found" });
  }
});

// Start Server
app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`);
});