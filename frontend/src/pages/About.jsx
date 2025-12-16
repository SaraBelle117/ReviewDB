//About.jsx
import { Info, Users, Shield, Star } from 'lucide-react';

export default function About() {
    return (
        <div className="p-6 flex flex-col gap-8 max-w-4xl mx-auto">
            {/* Hero Section */}
            <div className="text-center py-8">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">About ReviewDB</h1>
                <p className="text-xl text-gray-600">
                    Your trusted platform for finding and reviewing professionals
                </p>
            </div>

            {/* Mission Section */}
            <div className="rounded-xl bg-white shadow-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-emerald-100 rounded-lg">
                        <Info className="text-emerald-600" size={28} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">Our Mission</h2>
                </div>
                <p className="text-gray-700 leading-relaxed">
                    ReviewDB was created to bridge the gap between clients and professionals. 
                    We believe that transparency and genuine feedback are essential for building 
                    trust in professional services. Our platform empowers users to make informed 
                    decisions by providing authentic reviews and comprehensive professional profiles.
                </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 gap-6">
                {/* Feature 1 */}
                <div className="rounded-xl bg-white shadow-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 bg-blue-100 rounded-lg">
                            <Users className="text-blue-600" size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">Community Driven</h3>
                    </div>
                    <p className="text-gray-700">
                        Our platform thrives on real experiences from real people. Every review 
                        helps others make better choices and encourages professionals to maintain 
                        high standards.
                    </p>
                </div>

                {/* Feature 2 */}
                <div className="rounded-xl bg-white shadow-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 bg-purple-100 rounded-lg">
                            <Shield className="text-purple-600" size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">Verified Reviews</h3>
                    </div>
                    <p className="text-gray-700">
                        We ensure authenticity by requiring user accounts for all reviews. 
                        This helps maintain the integrity of our platform and protects against 
                        fraudulent feedback.
                    </p>
                </div>

                {/* Feature 3 */}
                <div className="rounded-xl bg-white shadow-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 bg-yellow-100 rounded-lg">
                            <Star className="text-yellow-600" size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">AI-Powered Insights</h3>
                    </div>
                    <p className="text-gray-700">
                        Our advanced AI analyzes reviews to provide quick sentiment summaries, 
                        helping you understand the overall consensus about a professional at a glance.
                    </p>
                </div>

                {/* Feature 4 */}
                <div className="rounded-xl bg-white shadow-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 bg-green-100 rounded-lg">
                            <Info className="text-green-600" size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">Easy to Use</h3>
                    </div>
                    <p className="text-gray-700">
                        Browse by category, search by name, and filter by ratings. Finding the 
                        right professional for your needs has never been easier.
                    </p>
                </div>
            </div>

            {/* How It Works Section */}
            <div className="rounded-xl bg-emerald-50 shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">How It Works</h2>
                <div className="space-y-4">
                    <div className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center font-bold">
                            1
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-800 mb-1">Browse Professionals</h3>
                            <p className="text-gray-700">
                                Search by category or name to find professionals in your area of interest.
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center font-bold">
                            2
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-800 mb-1">Read Reviews</h3>
                            <p className="text-gray-700">
                                Check ratings, read detailed reviews, and view AI-generated sentiment summaries.
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center font-bold">
                            3
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-800 mb-1">Share Your Experience</h3>
                            <p className="text-gray-700">
                                After working with a professional, leave a review to help others in the community.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
