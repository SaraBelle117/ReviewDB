// UserDashboard.jsx by Sara Theriault
import React, {useState, useEffect} from 'react';
import {useParams, Link} from 'react-router-dom';

export default function UserDashboard() {
    const {id} = useParams();
    const loggedInUserId = localStorage.getItem('userId');
    const isOwnProfile = !id | id === loggedInUserId;

    const [user, setUser] = useState(null);
    const [savedProfessionals, setSavedProfessionals] = useState([]);
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        const userId = id || loggedInUserId;
        
        fetch(`http://localhost:5000/api/users/${userId}`)
            .then(res => res.json())
            .then(data => setUser(data));

        fetch(`http://localhost:5000/api/users/${userId}/saved`)
            .then(res => res.json())
            .then(data => setSavedProfessionals(data));
        
        fetch(`http://localhost:5000/api/users/${userId}/reviews`)
            .then(res => res.json())
            .then(data => setReviews(data));
    }, [id, loggedInUserId]); 

    return (
        <div className="flex">
            {/* Left Sidebar - Profile */}
            <div className="w-64 p-4 border-r">
                <img
                    src={user?.picture || 'icons/default-avatar.png'}
                    alt="profile"
                    className="w-40 h-40 rounded-full mx-auto"
                />
                <h2 className="text-xl font-bold mt-2">@{user?.name}</h2>
                <p className="text-gray-500">User since {user?.createdAt}</p>
                <p className="text-gray-500">{reviews.length} professionals reviwed</p>

                {isOwnProfile && (
                    <nav className="mt-4 flex flex-col gap-2">
                        <a href="#saved">Saved Professionals</a>
                        <a href="#reviews">My Reviews</a>
                        <button>Logout</button>
                    </nav>
                )}
            </div>
            {/* Right Content */}
            <div className="flex-1 p-4">
                <section id="saved">
                    <h3>My Saved Professionals</h3>
                    {/* Map saved professionals */}
                </section>

                <section id="reviews">
                    <h3>My Reviews</h3>
                    {/* Map reviews*/}
                </section>
            </div>
        </div>
    )
}