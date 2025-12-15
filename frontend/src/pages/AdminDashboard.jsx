// AdminDashboard.jsx by Sara Theriault
import {useState, useEffect} from 'react';
import {X, Check, XCircle} from 'lucide-react';
import {Link} from 'react-router-dom';
import { useCategories } from '../context/CategoriesContext';
import Avatar from '../components/Avatar';


export default function AdminDashboard(){
    const { categories: allCategories = [], loading: categoriesLoading } = useCategories();
    const [professionals, setProfessionals] = useState([]);
    const [users, setUsers] = useState([]);
    const [requests, setRequests] = useState([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [selectedProfessional, setSelectedProfessional] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);
    const [isEditingProfessional, setIsEditingProfessional] = useState(false);

    const [editName, setEditName] = useState('');
    const [editCategory, setEditCategory] = useState('');
    const [editLocation, setEditLocation] = useState('');
    const [editPicture, setEditPicture] = useState('');

    const [profSearch, setProfSearch] = useState('');
    const [userSearch, setUserSearch] = useState('');
    const [newProfessional, setNewProfessional] = useState({
        name: '',
        category: '',
        location: ''
    });

    const fetchProfessionals = async () => {
        try {
            const res = await fetch('http://localhost:5001/api/professionals');
            const data = await res.json();
            setProfessionals(data);
        } catch (err){
            console.error('Failed to fetch professionals', err);
        }
    };

    const fetchUsers = async () => {
        try {
            const res = await fetch('http://localhost:5001/api/users');
            const data = await res.json();
            setUsers(data);
        } catch (err){
            console.error('Failed to fetch users', err);
        }
    };

    const fetchRequests = async () => {
        try {
            const res = await fetch('http://localhost:5001/api/professional-requests');
            const data = await res.json();
            setRequests(data);
        } catch (err){
            console.error('Failed to fetch requests', err);
        }
    };

    useEffect(() => {
        fetchProfessionals();
        fetchUsers();
        fetchRequests();
    }, []);

    const handleSelectProfessional = (pro) => {
        setSelectedUser(null); // Close user sidebar
        setSelectedProfessional(pro);
        setIsEditingProfessional(false);
        setEditName(pro.name);
        setEditCategory(pro.category);
        setEditLocation(pro.location || '');
        setEditPicture(pro.picture || '');
    };

    const handleSelectUser = (user) => {
        setSelectedProfessional(null); // Close professional sidebar
        setIsEditingProfessional(false);
        setSelectedUser(user);
    };

    const handleApproveRequest = async (request) => {
        try {
            const res = await fetch('http://localhost:5001/api/professionals', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: request.name,
                    category: request.category,
                    location: request.location
                })
            });
            
            if (res.ok) {
                await fetch(`http://localhost:5001/api/professional-requests/${request.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ status: 'approved' })
                });
                fetchRequests();
                fetchProfessionals();
            }
        } catch (err) {
            console.error('Failed to approve request:', err);
        }
    };

    const handleRejectRequest = async (requestId) => {
        try {
            await fetch(`http://localhost:5001/api/professional-requests/${requestId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: 'rejected' })
            });
            fetchRequests();
        } catch (err) {
            console.error('Failed to reject request:', err);
        }
    };
    
    const handleAddProfessional = async () => {
        try {
            const res = await fetch('http://localhost:5001/api/professionals', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newProfessional)
            });
            
            if (res.ok) {
                setShowAddModal(false);
                setNewProfessional({ name: '', category: '', location: '' });
                fetchProfessionals();
            }
        } catch (err) {
            console.error('Failed to add professional:', err);
        }
    };

    const handleDeleteProfessional = async (id) => {
        if (!confirm('Are you sure? This will also delete all reviews for this professional.')) return;
        
        try {
            const res = await fetch(`http://localhost:5001/api/professionals/${id}`, {
                method: 'DELETE'
            });
            if (res.ok) {
                setSelectedProfessional(null);
                fetchProfessionals();
            }
        } catch (err) {
            console.error('Failed to delete professional:', err);
        }
    };

    const handleSaveProfessional = async () => {
        try {
            const res = await fetch(`http://localhost:5001/api/professionals/${selectedProfessional.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: editName,
                    category: editCategory,
                    location: editLocation,
                    picture: editPicture
                })
            });
            if (res.ok) {
                setSelectedProfessional({
                    ...selectedProfessional,
                    name: editName,
                    category: editCategory,
                    location: editLocation,
                    picture: editPicture
                });
                setIsEditingProfessional(false);
                fetchProfessionals();
            }
        } catch (err) {
            console.error('Failed to edit professional:', err);
        }
    };

    const handleProfessionalImageChange = async (e) => {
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

    const handleDeleteUser = async (id) => {
        if (!confirm('Are you sure? Their reviews will be deleted.')) return;
        
        try {
            const res = await fetch(`http://localhost:5001/api/users/${id}`, {
                method: 'DELETE'
            });
            if (res.ok) {
                setSelectedUser(null);
                fetchUsers();
            }
        } catch (err) {
            console.error('Failed to delete user:', err);
        }
    };

    const filteredProfessionals = professionals.filter(p => 
        p.name.toLowerCase().includes(profSearch.toLowerCase())
    );
    
    const filteredUsers = users.filter(u => 
        u.username.toLowerCase().includes(userSearch.toLowerCase())
    );

    const pendingRequests = requests.filter(r => r.status === 'pending');

    return(
        <div className="flex min-h-screen bg-transparent">
            {/* MAIN CONTENT */}
            <main className="flex-1 p-6 space-y-8">
                <h1 className="text-2xl font-bold">Admin Dashboard</h1>

                {/* PROFESSIONAL REQUESTS SECTION */}
                <section>
                    <h2 className="text-xl font-bold mb-4">Professional Requests</h2>
                    {pendingRequests.length === 0 ? (
                        <p className="text-gray-500">No pending requests.</p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {pendingRequests.map((request) => (
                                <div key={request.id} className="bg-white p-4 rounded-xl shadow">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-semibold">{request.name}</p>
                                            <p className="text-sm text-gray-500">{request.category} • {request.location}</p>
                                            {request.reason && (
                                                <p className="text-sm text-gray-600 mt-2 italic">"{request.reason}"</p>
                                            )}
                                            <p className="text-xs text-gray-400 mt-2">
                                                Requested {new Date(request.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleApproveRequest(request)}
                                                className="p-2 bg-emerald-100 text-emerald-600 rounded-lg hover:bg-emerald-200 transition">
                                                <Check size={20} />
                                            </button>
                                            <button
                                                onClick={() => handleRejectRequest(request.id)}
                                                className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition">
                                                <XCircle size={20} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* PROFESSIONALS SECTION */}
                <section>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold">Professionals</h2>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="bg-emerald-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-60 font-bold transition">
                            + Add Professional
                        </button>
                    </div>
                    
                    <div className="relative mb-4">
                        <img src="/icons/search.png" alt="search" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 opacity-70" />
                        <input
                            type="text"
                            value={profSearch}
                            onChange={(e) => setProfSearch(e.target.value)}
                            placeholder="Search professionals..."
                            className="w-full pl-10 pr-3 py-2 bg-white border rounded-xl" />
                    </div>

                    {/* Scrollable wrapper*/}
                    <div className="max-h-[400px] scrollbar-subtle overflow-y-auto space-y-2">
                        {filteredProfessionals.length === 0 ? (
                            <p className="text-gray-500">No professionals found.</p>
                        ) : (
                            <div className="space-y-2">
                                {filteredProfessionals.map((pro) => (
                                    <div 
                                        key={pro.id} 
                                        onClick={() => handleSelectProfessional(pro)}
                                        className="bg-white p-4 rounded-lg shadow flex justify-between items-center cursor-pointer hover:shadow-md transition">
                                        <div className="flex items-center gap-4">
                                            <div className="relative group">
                                                <Link to={`/professional/${pro.id}`} onClick={(e) => e.stopPropagation()}>
                                                    {pro.picture ? (
                                                        <img
                                                            src={pro.picture}
                                                            alt={pro.name}
                                                            className="w-12 h-12 rounded-full object-cover"
                                                        />
                                                        ) : (
                                                        <Avatar name={pro.name} picture={pro.picture} size="md" type="professional" />
                                                        )}
                                                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                                                        View Profile
                                                    </span>
                                                </Link>
                                            </div>
                                            <div>
                                                <p className="font-semibold">{pro.name}</p>
                                                <p className="text-sm text-gray-500">{pro.category} • {pro.location}</p>
                                            </div>
                                        </div>
                                        <p className="text-sm text-emerald-600">Manage →</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>

                {/* USERS SECTION */}
                <section>
                    <h2 className="text-xl font-bold mb-4">Users</h2>
                    
                    <div className="relative mb-4">
                        <img src="/icons/search.png" alt="search" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 opacity-70" />
                        <input
                            type="text"
                            value={userSearch}
                            onChange={(e) => setUserSearch(e.target.value)}
                            placeholder="Search users..."
                            className="w-full pl-10 pr-3 py-2 bg-white border rounded-xl" />
                    </div>

                    {/* Scrollable Wrapper */}
                        <div className="max-h-[400px] overflow-y-auto scrollbar-subtle space-y-2">
                        {filteredUsers.length === 0 ? (
                            <p className="text-gray-500">No users found.</p>
                        ) : (
                            <div className="space-y-2">
                                {filteredUsers.map((user) => (
                                    <div 
                                        key={user.id} 
                                        onClick={() => handleSelectUser(user)}
                                        className="bg-white p-4 rounded-lg shadow flex justify-between items-center cursor-pointer hover:shadow-md transition">
                                        <div className="flex items-center gap-4">
                                            <div className="relative group">
                                                <Link to={`/user/${user.id}`} onClick={(e) => e.stopPropagation()}>
                                                    <Avatar name={user.username} picture={user.picture} size="md" className="hover:opacity-80 transition"/>
                                                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                                                        View Profile
                                                    </span>
                                                </Link>
                                            </div>
                                            <div>
                                                <p className="font-semibold">{user.username}</p>
                                                <p className="text-sm text-gray-500">{user.email}</p>
                                            </div>
                                        </div>
                                        <p className="text-sm text-emerald-600">Manage →</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            </main>

            {/* PROFESSIONAL SIDEBAR */}
            {selectedProfessional && (
                <aside className="w-80 bg-white/90 backdrop-blur-md border-l p-6 flex flex-col items-center">
                    <button 
                        onClick={() => setSelectedProfessional(null)}
                        className="self-end text-gray-400 hover:text-gray-600 mb-4">
                        <X size={24} />
                    </button>
                    
                    <div className={`relative ${isEditingProfessional ? 'cursor-pointer group' : ''}`} 
                         onClick={() => isEditingProfessional && document.getElementById('profPicInput').click()}>
                        <Link to={`/professional/${selectedProfessional.id}`} className={isEditingProfessional ? 'pointer-events-none' : ''}>
                            <img
                                src={isEditingProfessional && editPicture ? editPicture : (selectedProfessional.picture || "/icons/default-prof-avatar.png")}
                                alt={selectedProfessional.name}
                                className={`w-32 h-32 rounded-full object-cover ${isEditingProfessional ? 'group-hover:opacity-70 transition' : 'hover:opacity-80 transition'}`} />
                            {!isEditingProfessional && (
                                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                    View Profile
                                </span>
                            )}
                        </Link>
                        {isEditingProfessional && (
                            <>
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                                    <span className="text-sm bg-black/50 text-white px-2 py-1 rounded">Change</span>
                                </div>
                                <input type="file" id="profPicInput" className="hidden" accept="image/*" onChange={handleProfessionalImageChange} />
                            </>
                        )}
                    </div>

                    <div className="mt-6 w-full space-y-4">
                        <div>
                            <label className="font-bold block mb-1 text-sm">Name</label>
                            {isEditingProfessional ? (
                                <input
                                    type="text"
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    className="w-full px-3 py-2 border rounded-xl bg-white text-gray-800" />
                            ) : (
                                <p className="text-gray-700">{selectedProfessional.name}</p>
                            )}
                        </div>

                        <div>
                            <label className="font-bold block mb-1 text-sm">Category</label>
                            {isEditingProfessional ? (
                                <select
                                    value={editCategory}
                                    onChange={(e) => setEditCategory(e.target.value)}
                                    className="w-full px-3 py-2 border rounded-xl bg-white text-gray-800">
                                    {!categoriesLoading && allCategories.map(c => (
                                    <option key={c.id} value={c.name}>{c.name}</option>
                                    ))}
                                </select>
                            ) : (
                                <p className="text-gray-700">{selectedProfessional.category}</p>
                            )}
                        </div>

                        <div>
                            <label className="font-bold block mb-1 text-sm">Location</label>
                            {isEditingProfessional ? (
                                <input
                                    type="text"
                                    value={editLocation}
                                    onChange={(e) => setEditLocation(e.target.value)}
                                    className="w-full px-3 py-2 border rounded-xl bg-white text-gray-800" />
                            ) : (
                                <p className="text-gray-700">{selectedProfessional.location || 'N/A'}</p>
                            )}
                        </div>

                        <div>
                            <label className="font-bold block mb-1 text-sm">Avg Rating</label>
                            <p className="text-gray-700">{selectedProfessional.avgRating || 'N/A'}</p>
                        </div>
                    </div>

                    <div className="mt-6 w-full space-y-3">
                        {!isEditingProfessional ? (
                            <button 
                                onClick={() => setIsEditingProfessional(true)}
                                className="w-full bg-emerald-500 text-white py-2 rounded-lg hover:bg-emerald-600 transition">
                                Edit Professional
                            </button>
                        ) : (
                            <>
                                <button 
                                    onClick={handleSaveProfessional}
                                    className="w-full bg-emerald-500 text-white py-2 rounded-lg hover:bg-emerald-600 transition">
                                    Save Changes
                                </button>
                                <button 
                                    onClick={() => {
                                        setIsEditingProfessional(false);
                                        setEditName(selectedProfessional.name);
                                        setEditCategory(selectedProfessional.category);
                                        setEditLocation(selectedProfessional.location || '');
                                        setEditPicture(selectedProfessional.picture || '');
                                    }}
                                    className="w-full bg-gray-400 font-bold text-white py-2 rounded-lg hover:bg-emerald-300 transition">
                                    Cancel
                                </button>
                            </>
                        )}
                        <button 
                            onClick={() => handleDeleteProfessional(selectedProfessional.id)}
                            className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition">
                            Delete Professional
                        </button>
                    </div>
                </aside>
            )}

            {/* USER SIDEBAR */}
            {selectedUser && (
                <aside className="w-80 bg-white/90 backdrop-blur-md border-l p-6 flex flex-col items-center">
                    <button 
                        onClick={() => setSelectedUser(null)}
                        className="self-end text-gray-400 hover:text-gray-600 mb-4">
                        <X size={24} />
                    </button>
                    
                    <div className="relative group">
                        <Link to={`/user/${selectedUser.id}`}>
                            <img
                                src={selectedUser.picture || "/icons/default-avatar.png"}
                                alt={selectedUser.username}
                                className="w-32 h-32 rounded-full object-cover hover:opacity-80 transition" />
                            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                View Profile
                            </span>
                        </Link>
                    </div>
                    <h2 className="text-2xl font-bold mt-4">{selectedUser.username}</h2>
                    <p className="text-gray-500">{selectedUser.email}</p>
                    <p className="text-gray-500 text-sm mt-2">
                        User since {new Date(selectedUser.createdAt).toLocaleDateString()}
                    </p>

                    <div className="mt-6 w-full space-y-3">
                        <button 
                            onClick={() => handleDeleteUser(selectedUser.id)}
                            className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition">
                            Delete User
                        </button>
                    </div>
                </aside>
            )}

            {/* ADD PROFESSIONAL MODAL */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold">Add New Professional</h2>
                            <button 
                                onClick={() => setShowAddModal(false)}
                                className="text-gray-400 hover:text-gray-600">
                                <X size={24} />
                            </button>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Name</label>
                                <input
                                    type="text"
                                    value={newProfessional.name}
                                    onChange={(e) => setNewProfessional({...newProfessional, name: e.target.value})}
                                    className="w-full bg-white px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                    placeholder="Dr. Jane Smith" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Category</label>
                                <select
                                    value={newProfessional.category}
                                    onChange={(e) => setNewProfessional({...newProfessional, category: e.target.value})}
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
                                    value={newProfessional.location}
                                    onChange={(e) => setNewProfessional({...newProfessional, location: e.target.value})}
                                    className="w-full bg-white px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                    placeholder="Ames, IA" />
                            </div>
                        </div>
                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={() => setShowAddModal(false)}
                                className="flex-1 px-4 py-2 font-bold hover:bg-emerald-600 border rounded-lg">
                                Cancel
                            </button>
                            <button
                                onClick={handleAddProfessional}
                                className="flex-1 bg-emerald-500 text-white font-bold px-4 py-2 rounded-lg hover:bg-emerald-600 transition">
                                Add Professional
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}