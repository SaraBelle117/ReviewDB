//Home.jsx by Sara Theriault
import {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';

export default function Home (){
    const ALL_CATEGORIES = ['Professor', 'Doctor', 'Therapist', 'Tutor', 'Technician', 'Massage Therapist', 'Chiropractor'];
    const [topProfessionals, setTopProfessionals] = useState([]);
    const [categories, setCategories] = useState(['Professors', 'Doctors', 'Therapists', 'Psychiatrists']);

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
                const displayCategories = [...uniqueCategories];
                for(const cat of ALL_CATEGORIES){
                    if(displayCategories.length >= 4) break;
                    if(!displayCategories.includes(cat)){
                        displayCategories.push(cat);
                    }
                }
                setCategories(displayCategories);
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
                    {categories.map((category) => (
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
                            <div>
                                <p className="text-left text-white font-bold">{pro.name}</p>
                                <p className="text-left text-white">{pro.category}</p>
                            </div>
                            <div>
                                <p className="text-white font-bold">{pro.avgRating} Rating</p>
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
