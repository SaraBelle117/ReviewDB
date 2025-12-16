// DeleteProfessionalConfirmation.jsx by Sara Theriault
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AlertTriangle, Star } from 'lucide-react';
import Avatar from '../components/Avatar';

export default function DeleteProfessionalConfirmation() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [professional, setProfessional] = useState(null);
    const [reviewCount, setReviewCount] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfessionalDetails = async () => {
            try {
                // Fetch professional details
                const profRes = await fetch(`http://localhost:5001/api/professionals/${id}`);
                const profData = await profRes.json();
                setProfessional(profData);

                // Count reviews (profData.reviews is already included from backend)
                setReviewCount(profData.reviews?.length || 0);
                
                setLoading(false);
            } catch (err) {
                console.error('Failed to fetch details:', err);
                setLoading(false);
            }
        };

        fetchProfessionalDetails();
    }, [id]); // Now the function is defined inside useEffect

    const handleConfirmDelete = async () => {
        try {
            const res = await fetch(`http://localhost:5001/api/professionals/${id}`, {
                method: 'DELETE'
            });
            
            if (res.ok) {
                navigate('/confirmation', { 
                    state: { 
                        message: `${professional.name} has been successfully deleted.`,
                        returnPath: '/admin'
                    }
                });
            }
        } catch (err) {
            console.error('Failed to delete professional:', err);
            alert('Failed to delete professional. Please try again.');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500">Loading...</p>
            </div>
        );
    }

    if (!professional) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-red-500">Professional not found.</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-6">
            <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full p-8">
                {/* Warning Header */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="bg-red-100 p-3 rounded-full">
                        <AlertTriangle className="text-red-600" size={32} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Delete Professional</h1>
                        <p className="text-gray-500">This action cannot be undone</p>
                    </div>
                </div>

                {/* Professional Details */}
                <div className="bg-gray-50 rounded-xl p-6 mb-6">
                    <div className="flex items-center gap-4 mb-4">
                        <Avatar 
                            name={professional.name} 
                            picture={professional.picture} 
                            size="lg" 
                            type="professional"
                        />
                        <div>
                            <h2 className="text-xl font-bold">{professional.name}</h2>
                            <p className="text-gray-600">{professional.category}</p>
                            <p className="text-gray-500 text-sm">{professional.location || 'Location not specified'}</p>
                            <p className="text-gray-500 text-sm flex items-center gap-1">
                                <Star size={14} className="fill-yellow-400 text-yellow-400" />
                                {professional.avgRating ? parseFloat(professional.avgRating).toFixed(1) : 'No rating'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Warning Message */}
                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
                    <p className="font-semibold text-red-800 mb-2">
                        Deleting this professional will also:
                    </p>
                    <ul className="list-disc list-inside text-red-700 space-y-1">
                        <li>Permanently delete <strong>{reviewCount}</strong> review{reviewCount !== 1 ? 's' : ''}</li>
                        <li>Remove from all users' saved lists</li>
                        <li>Delete all associated data</li>
                    </ul>
                </div>

                {/* Confirmation Text */}
                <p className="text-gray-700 mb-6">
                    Are you sure you want to delete <strong>{professional.name}</strong>? 
                    This will remove all traces of this professional from the database.
                </p>

                {/* Action Buttons */}
                <div className="flex gap-4">
                    <button
                        onClick={() => navigate('/admin')}
                        className="flex-1 bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-lg hover:bg-gray-300 transition">
                        Cancel
                    </button>
                    <button
                        onClick={handleConfirmDelete}
                        className="flex-1 bg-red-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-red-700 transition">
                        Delete Professional
                    </button>
                </div>
            </div>
        </div>
    );
}