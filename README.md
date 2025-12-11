# ReviewDB – Final Project

## Table of Contents

- [Introduction](#introduction)
- [Project Description](#project-description)
- [File Structure](#file-structure)
- [Code & Logic](#code--logic)
- [Screenshots](#screenshots)
- [Setup](#setup)
- [Contributions](#contributions)
- [API Setup](#api-setup)

---

## Introduction

**ReviewDB** is a full-stack web application that allows users to browse and review trusted professionals such as doctors, professors, therapists, and more. The platform aims to help users make informed decisions when selecting service providers by offering a centralized, user-friendly interface to read and submit reviews.

This project was developed as the Final Project for **SE/COM S 3190 – Construction of User Interfaces (Fall 2025)** at Iowa State University.

**Target Users:**
- General users looking for trustworthy professionals in various categories
- Professionals who want visibility and feedback
- Administrators managing platform content and user activity

---

## Project Description

ReviewDB provides the following core functionalities:

**User Features:**
- Browse professionals by category (Doctor, Professor, Therapist, etc.)
- Search professionals by name, location, and minimum rating
- View detailed professional profiles with aggregated reviews
- Submit and manage personal reviews
- User authentication (signup/login)

**Admin Features:**
- Manage professionals and user accounts
- Monitor reviews and platform activity
- AI-powered auto-tag generation for reviews (identifies tags like "good listener," "long wait times," etc.)

**AI Integration:**
- **AI Review Summarization** – Generates concise summaries of professional reviews (Griffin)
- **Auto-Tag Generator** – AI reads reviews and auto-generates descriptive tags (Sara)

**CRUD Operations:**
- **Professionals:** Create, Read, Update, Delete
- **Reviews:** Create, Read, Update, Delete
- **Users:** Create, Read, Update, Delete

---

## File Structure

TODO

---

## Code & Logic

### Frontend-Backend Communication

The React frontend communicates with the Express backend through RESTful API calls using `fetch()`. Data is retrieved on component mount using React's `useEffect` hook and stored in component state with `useState`.

**Example: Fetching professionals on the Browse page**
```jsx
useEffect(() => {
  fetch('http://localhost:3001/api/professionals')
    .then(res => res.json())
    .then(data => setProfessionals(data))
    .catch(err => setError('Failed to load professionals'));
}, []);
```

### Backend API Structure

The Express server handles all CRUD operations and connects to the database.

**Example: GET endpoint for professionals**
```javascript
app.get('/api/professionals', async (req, res) => {
  try {
    const professionals = await Professional.find();
    res.json(professionals);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});
```

### State Management

React hooks manage application state throughout the app:
- `useState` for local component data (search queries, filter selections, form inputs)
- `useEffect` for API calls and side effects
- Props for passing data between parent and child components

---


## Setup

### Prerequisites
- Node.js (v18+)
- npm
- MySQL

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-gitlab-repo-url>
   cd reviewdb
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd ../backend
   npm install
   ```

4. **Configure environment variables**
   
   Create a `.env` file in the `backend/` directory:
   ```
   PORT=3001
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=reviewdb
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

5. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   # or: node server.js
   ```

6. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```

7. **Access the application**
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:3001`

---

## Contributions

| Team Member | Features (Frontend + Backend) |
|-------------|-------------------------------|
| **Sara Theriault** | Home/Landing Page, Browse/Search Page (with filtering), User Dashboard, Admin Dashboard, Auto-Tag Generator AI Feature |
| **Griffin Volquartsen** | Login/Signup Page, Professional Details Page, Reviews Page, AI Review Summarization Feature |

---

## API Setup

### Google Gemini API (for AI Features)

Both AI features (Review Summarization and Auto-Tag Generator) use the Google Gemini API.

1. **Sign up** at [Google AI Studio](https://aistudio.google.com/)
2. **Create an API key** from the API Keys section
3. **Note:** The Gemini 2.0 Flash model is free to use with generous rate limits
4. **Add the key** to your `.env` file:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

### Database Setup (MySQL)

1. **Install MySQL** if you haven't already
2. **Create the database:**
   ```sql
   CREATE DATABASE reviewdb;
   ```
3. **Add your credentials** to the `.env` file:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=reviewdb
   ```
4. **Run any migration/seed scripts** (if applicable) to set up tables

---

## Course Information

**Course:** SE/COM S 3190 – Construction of User Interfaces  
**Semester:** Fall 2025  
**Institution:** Iowa State University

**Team Members:**
- Sara Theriault – sarab117@iastate.edu
- Griffin Volquartsen – griffinv@iastate.edu