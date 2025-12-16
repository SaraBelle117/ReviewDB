// ConfirmationPage.jsx by Sara Theriault
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export default function ConfirmationPage() {
    const location = useLocation();
    const navigate = useNavigate();
    
    const { message, returnPath } = location.state || {
        message: 'Action completed successfully!',
        returnPath: '/'
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center p-6">
            <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8 text-center">
                {/* Success Icon */}
                <div className="flex justify-center mb-6">
                    <div className="bg-emerald-100 p-4 rounded-full">
                        <CheckCircle className="text-emerald-600" size={64} />
                    </div>
                </div>

                {/* Success Message */}
                <h1 className="text-2xl font-bold text-gray-800 mb-3">Success!</h1>
                <p className="text-gray-600 mb-8">{message}</p>

                {/* Return Button */}
                <button
                    onClick={() => navigate(returnPath)}
                    className="w-full bg-emerald-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-emerald-700 transition">
                    Return to Dashboard
                </button>
            </div>
        </div>
    );
}