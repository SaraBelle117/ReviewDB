import { Link } from "react-router-dom";

export default function Navbar({onNavigate}){
    return(
        <nav className="bg-green-950 text-white px-4 py-3 flex gap-6 justify-center">
            <Link to="/" className="hover:text-green-950">Home</Link>
        </nav>

    );
}