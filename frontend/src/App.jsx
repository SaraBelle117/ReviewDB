import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Browser from "./pages/Browser";
import UserDashboard from "./pages/UserDashboard";
import AuthCard from "./components/AuthCard";
import ProfessionalDetails from "./components/ProfessionalDetails";
import './components/sara-styles.css';
import './components/griffin-styles.css';

export default function App() {
  return (
    <div className="bg-[#242424] text-white min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Browser />} />
          <Route path="/user" element={<UserDashboard />} />
          <Route path="/user/:id" element={<UserDashboard />} />
          <Route path="/auth" element={<AuthCard />} />
          <Route path="/professional/:id" element={<ProfessionalDetails />} />
        </Routes>
      </main>
    </div>
  );
}
