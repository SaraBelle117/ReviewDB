// UserDashboard.jsx by Sara Theriault
import React, {useState, useEffect} from 'react';
import {useParams, Link} from 'react-router-dom';

export default function UserDashboard() {
    const {id} = useParams();
    const loggedInUserId = localStorage.getItem('userId');

    const isOwnProfile = !id || id === loggedInUserId;
    const userId = id || loggedInUserId;

    const [user, setUser] = useState(null);
    const [savedProfessionals, setSavedProfessionals] = useState([]);
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        // Fetch user info
        fetch(`http://localhost:5000/api/users/${userId}`)
            .then(res => res.json())
            .then(data => setUser(data));
        
        // Fetch saved professionals
        fetch(`http://localhost:5000/api/users/${userId}/saved`)
            .then(res => res.json())
            .then(data => setSavedProfessionals(data));

        // Fetch reviews
        fetch(`http://localhost:5000/api/users/${userId}/reviews`)
            .then(res => res.json())
            .then(data => setReviews(data));
    }, [id, userId]);

    if(!user){
        return <div className="p-6 text-center">Loading profile...</div>
    }

    return (
<div className="flex min-h-screen bg-gray-100">
      {/* LEFT SIDEBAR */}
      <aside className="w-72 bg-white border-r p-6 flex flex-col items-center">
        <img
          src={user.picture || "/icons/default-avatar.png"}
          alt="profile"
          className="w-32 h-32 rounded-full object-cover"
        />

        <h2 className="text-2xl font-bold mt-4">@{user.name}</h2>

        <p className="text-gray-500 text-sm mt-1">
          User since {new Date(user.createdAt).toLocaleDateString()}
        </p>

        <p className="text-gray-500 text-sm">{reviews.length} professionals reviewed</p>

        {isOwnProfile && (
          <nav className="mt-6 w-full flex flex-col gap-3 text-left">
            <a href="#saved" className="text-green-700 hover:underline">
              Saved Professionals
            </a>
            <a href="#reviews" className="text-green-700 hover:underline">
              My Reviews
            </a>

            <button
              className="mt-4 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
              onClick={() => {
                localStorage.clear();
                window.location.href = "/auth";
              }}
            >
              Logout
            </button>
          </nav>
        )}
      </aside>

      {/* RIGHT CONTENT */}
      <main className="flex-1 p-8 space-y-10">
        {/* SAVED PROFESSIONALS */}
        <section id="saved">
          <h3 className="text-2xl font-bold mb-4">My Saved Professionals</h3>

          {savedProfessionals.length === 0 ? (
            <p className="text-gray-500">You haven’t saved anyone yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedProfessionals.map((pro) => (
                <Link
                  to={`/professional/${pro.id}`}
                  key={pro.id}
                  className="bg-white p-4 rounded-xl shadow hover:shadow-md transition"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={pro.picture || "/icons/default-avatar.png"}
                      alt={pro.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />

                    <div>
                      <p className="text-lg font-semibold">{pro.name}</p>
                      <p className="text-gray-600 text-sm">{pro.category}</p>
                      <p className="text-gray-600 text-sm">
                        Avg Rating: {pro.avgRating || "N/A"}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* MY REVIEWS */}
        <section id="reviews">
          <h3 className="text-2xl font-bold mb-4">My Reviews</h3>

          {reviews.length === 0 ? (
            <p className="text-gray-500">You haven’t written any reviews yet.</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white p-5 rounded-xl shadow border border-gray-100"
                >
                  <p className="text-sm text-gray-500">
                    Review for{" "}
                    <Link
                      to={`/professional/${review.profId}`}
                      className="text-green-700 hover:underline font-medium"
                    >
                      {review.profName}
                    </Link>
                  </p>

                  <p className="text-gray-700 font-semibold mt-1">
                    Rating: {review.rating}
                  </p>

                  <p className="text-gray-600 mt-2">{review.comment}</p>

                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(review.date).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
