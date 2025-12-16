import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Avatar from '../components/Avatar';
import { Star, MessageSquare, Edit2, Trash2, User, BrainCircuit, X, Bookmark } from 'lucide-react';

export default function ProfessionalDetails() {
  const { id } = useParams();
  const [professional, setProfessional] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  
  // Check if user is logged in 
  const userRole = localStorage.getItem('userRole');
  const userId = localStorage.getItem('userId');

  const fetchProfessional = () => {
    fetch(`http://localhost:5001/api/professionals/${id || 1}`)
      .then(res => res.json())
      .then(data => {
        console.log('Professional data:', data);
        console.log('Sentiment summary:', data.sentimentSummary);
        console.log('Reviews count:', data.reviews?.length);
        setProfessional(data);
        setLoading(false);
        
        // Generate AI summary if there are reviews but no meaningful summary
        const hasReviews = data.reviews && data.reviews.length > 0;
        const noSummary = !data.sentimentSummary || data.sentimentSummary === 'null' || data.sentimentSummary.trim() === '';
        
        console.log('Has reviews:', hasReviews, 'No summary:', noSummary);
        
        if (hasReviews && noSummary) {
          console.log('Triggering AI summary generation...');
          generateAISummary();
        }
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  };

  const generateAISummary = async () => {
    try {
      console.log('Calling generate-summary API...');
      const response = await fetch(`http://localhost:5001/api/professionals/${id}/generate-summary`);
      const data = await response.json();
      console.log('AI Summary response:', data);
      if (data.summary) {
        setProfessional(prev => ({ ...prev, sentimentSummary: data.summary }));
      }
    } catch (err) {
      console.error('Error generating AI summary:', err);
    }
  };

  useEffect(() => {
    fetchProfessional();

    if(userId) {
      fetch(`http://localhost:5001/api/users/${userId}/saved`)
            .then(res => res.json())
            .then(data => {
                setIsSaved(data.some(p => p.id === parseInt(id)));
            })
            .catch(err => console.error('Error checking saved:', err));

    }
  }, [userId, id]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!userId) {
      alert('You must be logged in to write a review');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        user_id: parseInt(userId),
        professional_id: parseInt(id),
        rating,
        comment
      };
      console.log('Submitting review:', payload);
      
      const response = await fetch('http://localhost:5001/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      console.log('Response:', data);

      if (response.ok) {
        // Reset form and close modal
        setComment('');
        setRating(5);
        setShowReviewForm(false);
        // Refresh professional data to show new review
        fetchProfessional();
        // Generate new AI summary with updated reviews
        setTimeout(() => generateAISummary(), 1000);
      } else {
        alert('Failed to submit review: ' + (data.error || 'Unknown error'));
      }
    } catch (err) {
      console.error('Error submitting review:', err);
      alert('Error submitting review: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleSave = async () => {
    if(!userId) {
      alert('You must be logged in to save professionals.');
      return;
    }
    try {
        if (isSaved) {
            await fetch(`http://localhost:5001/api/users/${userId}/saved/${id}`, {
                method: 'DELETE'
            });
            setIsSaved(false);
        } else {
            await fetch(`http://localhost:5001/api/users/${userId}/saved`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ profId: parseInt(id) })
            });
            setIsSaved(true);
        }
    } catch (err) {
        console.error('Error toggling save:', err);
    }
  };

  const handleEditReview = (review) => {
    setEditingReviewId(review.id);
    setRating(review.rating);
    setComment(review.comment);
    setShowReviewForm(true);
  };

  const handleUpdateReview = async (e) => {
    e.preventDefault();
    if (!userId) {
      alert('You must be logged in to edit a review');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`http://localhost:5001/api/reviews/${editingReviewId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: parseInt(userId),
          rating,
          comment
        })
      });

      const data = await response.json();

      if (response.ok) {
        setComment('');
        setRating(5);
        setShowReviewForm(false);
        // Generate new AI summary with updated reviews
        setTimeout(() => generateAISummary(), 1000);
        setEditingReviewId(null);
        fetchProfessional();
      } else {
        alert('Failed to update review: ' + (data.error || 'Unknown error'));
      }
    } catch (err) {
      console.error('Error updating review:', err);
      alert('Error updating review: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!userId) {
      alert('You must be logged in to delete a review');
      return;
    }

    if (!confirm('Are you sure you want to delete this review?')) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5001/api/reviews/${reviewId}?user_id=${userId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      });

        // Generate new AI summary after deletion
        setTimeout(() => generateAISummary(), 1000);
      const data = await response.json();

      if (response.ok) {
        fetchProfessional();
      } else {
        alert('Failed to delete review: ' + (data.error || 'Unknown error'));
      }
    } catch (err) {
      console.error('Error deleting review:', err);
      alert('Error deleting review: ' + err.message);
    }
  };

  if (loading) return <div className="text-center p-10">Loading professional details...</div>;
  if (!professional) return <div className="text-center p-10 text-red-600">Professional not found.</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 animate-fade-in">
      
      {/* Header Profile Section */}
      <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row gap-6 items-center md:items-start border border-gray-100">
        <Avatar name={professional.name} picture={professional.picture} size="lg" type="professional" />
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl font-bold text-[#116530]">{professional.name}</h1>
          <p className="text-xl text-[#21B6A8] font-medium">{professional.category}</p>
          <p className="text-gray-500">{professional.location}</p>
          <div className="flex items-center justify-center md:justify-start gap-2 mt-2">
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
            <span className="font-bold text-gray-700">{professional.avgRating}</span>
            <span className="text-gray-400">({(professional.reviews || []).length} reviews)</span>
          </div>
        </div>
        {userRole && (
          <button 
            onClick={handleToggleSave}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Bookmark className={`w-6 h-6 text-[#21B6A8] ${isSaved ? 'fill-current' : ''}`} />
          </button>
        )}
      </div>

      {/* AI Sentiment Summary Section */}
      <div className="bg-gradient-to-r from-[#116530] to-[#18A558] rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <BrainCircuit size={100} />
        </div>
        <div className="flex justify-between items-start mb-3">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <BrainCircuit className="w-6 h-6" /> AI-Generated Sentiment Analysis
          </h2>
          <button
            onClick={(e) => {
              e.preventDefault();
              console.log('Regenerate button clicked');
              generateAISummary();
            }}
            className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded text-sm transition-colors cursor-pointer z-10 relative">
            Regenerate
          </button>
        </div>
        <p className="text-[#A3EBB1] text-lg italic leading-relaxed">
          "{professional.sentimentSummary || 'Loading AI summary...'}"
        </p>
      </div>

      {/* Reviews Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center border-b pb-2 mb-4">
          <h3 className="text-2xl font-bold text-gray-800">Client Reviews</h3>
          {/* Only show "Write Review" if logged in */}
          {userRole && (
            <button 
              onClick={() => setShowReviewForm(true)}
              className="bg-[#21B6A8] hover:bg-[#116530] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
              Write a Review
            </button>
          )}
        </div>

        {(professional.reviews || []).map((review) => (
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
            
            {/* Edit/Delete Actions for Logged In Users - only show if user owns the review */}
            {userRole && review.userId === parseInt(userId) && (
              <div className="flex gap-4 mt-4 text-sm text-gray-400">
                <button 
                  onClick={() => handleEditReview(review)}
                  className="flex items-center gap-1 hover:text-[#21B6A8]"><Edit2 size={14} /> Edit</button>
                <button 
                  onClick={() => handleDeleteReview(review.id)}
                  className="flex items-center gap-1 hover:text-red-500"><Trash2 size={14} /> Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Review Form Modal */}
      {showReviewForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">{editingReviewId ? 'Edit Review' : 'Write a Review'}</h3>
              <button 
                onClick={() => setShowReviewForm(false)}
                className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={editingReviewId ? handleUpdateReview : handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="focus:outline-none">
                      <Star 
                        size={32}
                        className={star <= rating ? "text-yellow-400 fill-current" : "text-gray-300"}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Review</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                  rows={4}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#21B6A8] focus:border-transparent bg-white text-gray-900"
                  placeholder="Share your experience..."
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowReviewForm(false);
                    setEditingReviewId(null);
                    setComment('');
                    setRating(5);
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 px-4 py-2 bg-[#21B6A8] hover:bg-[#116530] text-white rounded-lg font-semibold transition-colors disabled:opacity-50">
                  {submitting ? (editingReviewId ? 'Updating...' : 'Submitting...') : (editingReviewId ? 'Update Review' : 'Submit Review')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
