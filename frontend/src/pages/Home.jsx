//Home.jsx by Sara Theriault
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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
                    size={20}
                    className={i <= rounded ? "text-yellow-400 fill-current" : "text-gray-300"} 
                />
            ))}
        </div>
    );
}

export default function Home (){
    const { categories: allCategories, loading: categoriesLoading } = useCategories();
    const [displayCategories, setDisplayCategories] = useState([]);
    const [topProfessionals, setTopProfessionals] = useState([]);

    useEffect(() => {
        // Fetch professionals get top rated
        fetch('http://localhost:5001/api/professionals')
            .then(res => res.json())
            .then(data => {
                // Sort by avgRating descending, take top 3
                const sorted = data.sort((a, b) => b.avgRating - a.avgRating).slice(0, 3);
                setTopProfessionals(sorted);

                //get Unique categories from data
                const uniqueCategories = [...new Set(data.map(p => p.category))];
                
                // Pad with extra categories if we have fewer than 4
                const padded = [...uniqueCategories];
                for(const cat of allCategories){
                    if(padded.length >= 4) break;
                    const catName = typeof cat === 'object' ? cat.name : cat;
                    if(!padded.includes(catName)){
                        padded.push(catName);
                    }
                }
                setDisplayCategories(padded);
                const evenCount = padded.length % 2 === 0 ? padded.length : padded.length - 1;
                setDisplayCategories(padded.slice(0, evenCount));
            })
            .catch(err => console.error('Error fetching professionals: ', err));
    }, []);

    return(
        <div className="sara-home">
            <div className="p-6 flex flex-col justify-center gap-8">
                <div className="p-8 rounded-xl bg-teal-700 w-full shadow-lg shadow-black/20">
                    <h1 className="text-center text-white mb-4">ReviewDB: Find trusted professionals.</h1>
                    <p className="text-center text-emerald-400 text-lg">
                    Read verified reviews and ratings for professionals across multiple fields to make informed decisions.
                    </p>
                </div>
            </div>

            <div className="p-8 w-full max-w-3xl text-center mx-auto">
                <h2 className="text-2xl">Top Categories</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                    {displayCategories.map((category) => (
                        <Link
                            key={category}
                            to={`/search?category=${category}`}
                            className="sara-category-button">
                            <h3>{category}</h3>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="p-8 w-full max-w-3xl text-center mx-auto">
                <h2 className="text-2xl">Top-Rated Professionals</h2>

                <div className="flex flex-col gap-4 mt-4">
                    {topProfessionals.map((pro) => (
                        <Link
                            key={pro.id}
                            to={`/professional/${pro.id}`}
                            className="sara-prof-button">
                                <div className="flex items-center gap-4">
                                    <Avatar name={pro.name} picture={pro.picture} size="md" type="professional" />
                            <div>
                                <p className="text-left text-white font-bold">{pro.name}</p>
                                <p className="text-left text-white">{pro.category}</p>
                            </div>
                                </div>
                            <div className="mt-2">
                                <div className="flex items-center gap-2">
                                    <RatingStars rating={pro.avgRating} />
                                    <span className="text-sm text-white">({pro.avgRating})</span>
                                </div>
                                <p className="text-white">{pro.location}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="p-8 w-full max-w-3xl text-center mx-auto">
                <h2 className="text-2xl">How it works</h2>
                <div className="rounded-xl bg-teal-700 w-full shadow-lg shadow-black/20">
                <div className="grid grid-cols-1 sm:grid-cols-3 mt-4">
                    <div className="p-6 rounded-xl">
                        <img src="/icons/white-search.png" alt="search" className="mx-auto mb-3 h-12"/>
                        <p className="text-white font-bold text-lg">Search</p>
                        <p className="text-white">Find professionals in your field of interest</p>
                    </div>

                    <div className="p-6 rounded-xl">
                        <img src="/icons/compare.png" alt="compare" className="mx-auto mb-3 h-12"/>
                        <p className="text-white font-bold text-lg">Compare</p>
                        <p className="text-white">Read reviews & compare ratings</p>
                    </div>

                    <div className="p-6 rounded-xl">
                        <img src="/icons/review.png" alt="review" className="mx-auto mb-3 h-12"/>
                        <p className="text-white font-bold text-lg">Review</p>
                        <p className="text-white">Share your exeperience to help others</p>
                    </div>
                </div>
                </div>
            </div>
        </div>
    );
}
