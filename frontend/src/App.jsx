import {Routes, Route} from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Browser from "./pages/Browser";
import UserDashboard from "./pages/UserDashboard";

function App(){
    return(
        <div>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/search" element={<Browser />}/>
                <Route path="/user" element={<UserDashboard />}/>
                <Route path="/user/:id" element={<UserDashboard />}/>
            </Routes>
        </div>
    );
}

export default App;