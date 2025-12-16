import { Routes, Route, Navigate} from "react-router-dom";
import { CategoriesProvider } from "./context/CategoriesContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Browser from "./pages/Browser";
import UserDashboard from "./pages/UserDashboard";
import AuthCard from "./components/AuthCard";
import ProfessionalDetails from "./components/ProfessionalDetails";
import AdminDashboard from "./pages/AdminDashboard";
import DeleteProfessionalConfirmation from "./pages/DeleteProfessionalConfirmation";
import ConfirmationPage from "./pages/ConfirmationPage";
import About from "./pages/About";

export default function App() {
  return (
    <CategoriesProvider>
      <div className="min-h-screen bg-[#f0fdf4] flex flex-col relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-[#A3EBB1] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob pointer-events-none"></div>
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-[#21B6A8] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 pointer-events-none"></div>

        <Navbar />
        <main className="flex-grow p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Browser />} />
            <Route path="/professional/:id" element={<ProfessionalDetails />} />
            <Route path="/user" element={<UserDashboard />} />
            <Route path="/user/:id" element={<UserDashboard />} />
            <Route path="/auth" element={
              <div className="flex-grow flex items-center justify-center p-4">
                <AuthCard />
              </div>
            } />
            <Route path="/admin" element={localStorage.getItem('userRole') === 'admin' ? <AdminDashboard /> : <Navigate to="/" replace />} />
            <Route path="/admin/delete-professional/:id" element={<DeleteProfessionalConfirmation />} />
            <Route path="/confirmation" element={<ConfirmationPage />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </CategoriesProvider>
  );
}