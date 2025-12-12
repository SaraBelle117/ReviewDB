import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Star, MessageSquare, Edit2, Trash2, User, BrainCircuit } from 'lucide-react';
import BlobBackgroundWrapper from './BlobBackgroundWrapper';

export default function ProfessionalDetails() {
  const { id } = useParams();
  const [professional, setProfessional] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Check if user is logged in 
  const userRole = localStorage.getItem('userRole');

  useEffect(() => {
    // Fetch data from backend
    fetch(`http://localhost:5000/api/professionals/${id || 1}`) // Default to ID 1 if none provided
      .then(res => res.json())
      .then(data => {
        setProfessional(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="text-center p-10">Loading professional details...</div>;
  if (!professional) return <div className="text-center p-10 text-red-600">Professional not found.</div>;

  return (
    <BlobBackgroundWrapper>
    <div className="max-w-4xl mx-auto p-6 space-y-8 animate-fade-in">
      
      {/* Header Profile Section */}
      <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row gap-6 items-center md:items-start border border-gray-100">
        <img 
          src={professional.image} 
          alt={professional.name} 
          className="w-32 h-32 rounded-full object-cover border-4 border-[#A3EBB1]"
        />
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl font-bold text-[#116530]">{professional.name}</h1>
          <p className="text-xl text-[#21B6A8] font-medium">{professional.specialty}</p>
          <div className="flex items-center justify-center md:justify-start gap-2 mt-2">
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
            <span className="font-bold text-gray-700">{professional.rating}</span>
            <span className="text-gray-400">({professional.reviews.length} reviews)</span>
          </div>
        </div>
      </div>

      {/* AI Sentiment Summary Section */}
      <div className="bg-gradient-to-r from-[#116530] to-[#18A558] rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <BrainCircuit size={100} />
        </div>
        <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
          <BrainCircuit className="w-6 h-6" /> AI-Generated Sentiment Analysis
        </h2>
        <p className="text-[#A3EBB1] text-lg italic leading-relaxed">
          "{professional.sentimentSummary}"
        </p>
      </div>

      {/* Reviews Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center border-b pb-2 mb-4">
          <h3 className="text-2xl font-bold text-gray-800">Client Reviews</h3>
          {/* Only show "Write Review" if logged in */}
          {userRole && (
            <button className="bg-[#21B6A8] hover:bg-[#116530] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
              Write a Review
            </button>
          )}
        </div>

        {professional.reviews.map((review) => (
          <div key={review.id} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 mb-2">
                <div className="bg-gray-100 p-2 rounded-full">
                  <User size={16} className="text-gray-500" />
                </div>
                <span className="font-semibold text-gray-700">{review.user}</span>
              </div>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < review.rating ? "fill-current" : "text-gray-300"} />
                ))}
              </div>
            </div>
            <p className="text-gray-600 mt-2">{review.comment}</p>
            
            {/* Mock Edit/Delete Actions for Logged In Users */}
            {userRole && (
              <div className="flex gap-4 mt-4 text-sm text-gray-400">
                <button className="flex items-center gap-1 hover:text-[#21B6A8]"><Edit2 size={14} /> Edit</button>
                <button className="flex items-center gap-1 hover:text-red-500"><Trash2 size={14} /> Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
    </BlobBackgroundWrapper>
  );
}