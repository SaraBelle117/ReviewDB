// UserDashboard.jsx by Sara Theriault
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';
import { useCategories } from '../context/CategoriesContext';
import Avatar from '../components/Avatar';

function RatingStars({rating}){
    const rounded = Math.round(rating);
    return(
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
                <Star 
                    key={i}
                    size={16}
                    className={i <= rounded ? "text-yellow-400 fill-current" : "text-gray-300"} 
                />
            ))}
        </div>
    );
}

export default function UserDashboard() {
    const navigate = useNavigate();
    const { categories: allCategories = [], loading: categoriesLoading } = useCategories();
    const {id} = useParams();
    const loggedInUserId = localStorage.getItem('userId');

    const isOwnProfile = !id || id === loggedInUserId;
    const userId = id || loggedInUserId;

    const [user, setUser] = useState(null);
    const [savedProfessionals, setSavedProfessionals] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [myRequests, setMyRequests] = useState([]);

    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState('');
    const [editBio, setEditBio] = useState('');
    const [editPicture, setEditPicture] = useState('');

    const avgRatingGiven = reviews.length > 0 
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) 
    : 0;

    const [showRequestModal, setShowRequestModal] = useState(false);
    const [newRequest, setNewRequest] = useState({
        name: '',
        category: '',
        location: '',
        reason: ''
    });


    useEffect(() => {
        // Fetch user info
        fetch(`http://localhost:5001/api/users/${userId}`)
            .then(res => res.json())
            .then(data => {
              setUser(data);
              setEditName(data.username);
              setEditBio(data.bio || '');
              setEditPicture(data.picture || '');

              localStorage.setItem('userName', data.username);
              if (data.picture) {
                localStorage.setItem('userPicture', data.picture);
              } else {
                localStorage.removeItem('userPicture');
              }
          });
        
        // Fetch saved professionals
        fetch(`http://localhost:5001/api/users/${userId}/saved`)
            .then(res => res.json())
            .then(data => setSavedProfessionals(data));

        // Fetch reviews
        fetch(`http://localhost:5001/api/users/${userId}/reviews`)
            .then(res => res.json())
            .then(data => setReviews(data));

        // Fetch requested professionals 
        fetch(`http://localhost:5001/api/users/${userId}/requests`)
            .then(res => res.json())
            .then(data => setMyRequests(data));
    }, [id, userId]);

    const handleSave = async () => {
        const res = await fetch(`http://localhost:5001/api/users/${userId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: editName, bio: editBio, picture: editPicture })
        });
        if (res.ok) {
          setUser({ ...user, username: editName, bio: editBio, picture: editPicture });
          localStorage.setItem('userName', editName);
          localStorage.setItem('userPicture', editPicture);
          setIsEditing(false);
        }
    };

    const handleImageChange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      
      const formData = new FormData();
      formData.append('image', file);
      
      const res = await fetch('http://localhost:5001/api/upload', {
        method: 'POST',
        body: formData
      });
      
      if (res.ok) {
        const data = await res.json();
        setEditPicture(data.url);
      }
    };

const handleSubmitRequest = async () => {
    try {
        const res = await fetch('http://localhost:5001/api/professional-requests', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                ...newRequest,
                requestedBy: userId
            })
        });
        
        if (res.ok) {
            setShowRequestModal(false);
            
            // Navigate to confirmation page
            navigate('/confirmation', { 
                state: { 
                    message: `Your request for ${newRequest.name} has been submitted successfully! An admin will review it soon.`,
                    returnPath: '/user'
                }
            });
            
            // Reset form
            setNewRequest({ name: '', category: '', location: '', reason: '' });
        }
    } catch (err) {
        console.error('Failed to submit request:', err);
    }
};

    if(!user){
        return <div className="p-6 text-center">Loading profile...</div>
    }

    return (
        <div className="flex min-h-screen bg-transparent">
              {/* LEFT SIDEBAR */}
              <aside className="w-80 bg-white/40 backdrop-blur-md border-r p-6 flex flex-col items-center">
                <div className={`relative ${isEditing ? 'cursor-pointer group' : ''}`} onClick={() => isEditing && document.getElementById('profilePicInput').click()}>
                  <Avatar 
                    name={user.username} 
                    picture={isEditing && editPicture ? editPicture : user.picture} 
                    size="lg" 
                    className={isEditing ? 'group-hover:opacity-70 transition' : ''} 
                  />
                  {isEditing && (<>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                      <span className="text-sm bg-black/50 text-white px-2 py-1 rounded">Change</span>
                    </div>
                    <input type="file" id="profilePicInput" className="hidden" accept="image/*" onChange={handleImageChange}/>
                  </>)}
                </div>
        <h2 className="text-2xl font-bold mt-4">{user.username}</h2>

        <p className="text-gray-500 text-sm mt-1">
          User since {new Date(user.createdAt).toLocaleDateString()}
        </p>

        <p className="text-gray-500 text-sm">{reviews.length} professionals reviewed</p>
        <p className="text-gray-500 text-sm flex items-center gap-1">Avg rating given: {avgRatingGiven} <Star size={14} className="text-gray-500 fill-current" /></p>

        {isOwnProfile && (
          <div className="mt-6 w-full space-y-4">
            <div className="text-sm text-gray-600 space-y-3 w-full">
              <div>
                <label className="font-bold block mb-1">Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl bg-white text-gray-800"/>
                ) : (
                  <p>{user.username}</p>
                )}
              </div>
              
              <div>
              <label className="font-bold block mb-1">Email</label>
              <p>{user.email}</p>
              </div>
              
              <div>
                <label className="font-bold block mb-1">Bio</label>
                {isEditing ? (
                  <textarea
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    placeholder="Tell us about yourself..."
                    className="w-full px-3 py-2 border rounded-xl bg-white text-gray-800 text-sm"
                    rows={3}
                  />
                ) : (
                  <p className="text-gray-500 italic">{user.bio || 'No bio yet'}</p>
                )}
              </div>
            </div>

            {!isEditing ? (
              <button 
                onClick={() => setIsEditing(true)}
                className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">
                Edit Profile
              </button>
            ) : (
              <>
                <button 
                  onClick={handleSave}
                  className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
                >
                  Save Changes
                </button>
                <button 
                  onClick={() => setIsEditing(false)}
                  className="w-full bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500 transition"
                >
                  Cancel
                </button>
              </>
            )}

            <button
              className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
              onClick={() => {
                localStorage.clear();
                window.location.href = "/auth";
              }}
            >
              Logout
            </button>
          </div>
        )}
      </aside>

      {/* RIGHT CONTENT */}
      <main className="flex-1 p-8 space-y-10">
        {/* SAVED PROFESSIONALS */}
        <section id="saved">
          <h3 className="text-2xl font-bold mb-4">My saved professionals</h3>

          {savedProfessionals.length === 0 ? (
            <p className="text-gray-500">You haven't saved anyone yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedProfessionals.map((pro) => (
                <Link
                  to={`/professional/${pro.id}`}
                  key={pro.id}
                  className="bg-white p-4 rounded-xl shadow hover:shadow-md transition"
                >
                  <div className="flex items-center gap-4">
                    <Avatar name={pro.name} picture={pro.picture} size="md" type="professional" className="object-cover" />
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
        <div className="max-h-[400px] scrollbar-subtle overflow-y-auto space-y-2">
          <section id="reviews">
            <h3 className="text-2xl font-bold mb-4">My reviews</h3>

            {reviews.length === 0 ? (
              <p className="text-gray-500">You haven't written any reviews yet.</p>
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

                    <div className="flex items-center gap-2 mt-1">
                    <RatingStars rating={review.rating} />
                    <span className="text-gray-700 font-semibold">({review.rating})</span>
                    </div>
                    <p className="text-gray-600 mt-2">{review.comment}</p>

                    <p className="text-xs text-gray-400 mt-2">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
        {/* MY REQUESTS */}
        <section id="requests">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold">My requests</h3>
                <button
                    onClick={() => setShowRequestModal(true)}
                    className="bg-emerald-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-600 transition">
                    + Request Professional
                </button>
            </div>

            {myRequests.length === 0 ? (
                <p className="text-gray-500">You haven't requested any professionals yet.</p>
            ) : (
                <div className="space-y-4">
                    {myRequests.map((request) => (
                        <div
                            key={request.id}
                            className="bg-white p-5 rounded-xl shadow border border-gray-100">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="font-semibold">{request.name}</p>
                                    <p className="text-sm text-gray-500">{request.category} • {request.location}</p>
                                    {request.reason && (
                                        <p className="text-sm text-gray-600 mt-2 italic">"{request.reason}"</p>
                                    )}
                                </div>
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                    request.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                    request.status === 'approved' ? 'bg-green-100 text-green-700' :
                                    'bg-red-100 text-red-700'
                                }`}>
                                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                                </span>
                            </div>
                            <p className="text-xs text-gray-400 mt-2">
                                Requested {new Date(request.createdAt).toLocaleDateString()}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </section>
      </main>
      {/* REQUEST PROFESSIONAL MODAL */}
      {showRequestModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
                  <div className="flex justify-between items-center mb-4">
                      <h2 className="text-xl font-bold">Request a Professional</h2>
                      <button 
                          onClick={() => setShowRequestModal(false)}
                          className="text-gray-400 hover:text-gray-600 text-2xl">
                          ×
                      </button>
                  </div>
                  <div className="space-y-4">
                      <div>
                          <label className="block text-sm font-medium mb-1">Name</label>
                          <input
                              type="text"
                              value={newRequest.name}
                              onChange={(e) => setNewRequest({...newRequest, name: e.target.value})}
                              className="w-full bg-white px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                              placeholder="Dr. Jane Smith" />
                      </div>
                      <div>
                          <label className="block text-sm font-medium mb-1">Category</label>
                          <select
                              value={newRequest.category}
                              onChange={(e) => setNewRequest({...newRequest, category: e.target.value})}
                              className="w-full px-3 py-2 border bg-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
                               {!categoriesLoading && allCategories.map(c => (
                              <option key={c.id} value={c.name}>{c.name}</option>
                              ))}
                          </select>
                      </div>
                      <div>
                          <label className="block text-sm font-medium mb-1">Location</label>
                          <input
                              type="text"
                              value={newRequest.location}
                              onChange={(e) => setNewRequest({...newRequest, location: e.target.value})}
                              className="w-full bg-white px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                              placeholder="City, State" />
                      </div>
                      <div>
                          <label className="block text-sm font-medium mb-1">Reason (optional)</label>
                          <textarea
                              value={newRequest.reason}
                              onChange={(e) => setNewRequest({...newRequest, reason: e.target.value})}
                              className="w-full bg-white px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                              placeholder="Why do you want this professional added?"
                              rows={3} />
                      </div>
                  </div>
                  <div className="flex gap-3 mt-6">
                      <button
                          onClick={() => setShowRequestModal(false)}
                          className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50 transition">
                          Cancel
                      </button>
                      <button
                          onClick={handleSubmitRequest}
                          className="flex-1 bg-emerald-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-600 transition">
                          Submit Request
                      </button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
}