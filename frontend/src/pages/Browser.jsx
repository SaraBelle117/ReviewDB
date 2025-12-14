//Browser.jsx by Sara Theriault
import { useState, useEffect } from "react";
import { Link, useLocation } from 'react-router-dom';
import { Star } from 'lucide-react';
import { useCategories } from '../context/CategoriesContext';
import searchIcon from "/icons/search.png";
import filterIcon from "/icons/filter.png";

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

function SearchHeader({search, onSearchChange, onFiltersClick}){
    return(
        <div className="flex items-center gap-5 rounded-2xl shadow-lg shadow-black/20 px-4 py-3 bg-emerald-500">
            <div className="relative flex-1">
                <img 
                    src={searchIcon}
                    alt="search"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 opacity-70" />
                
                <input 
                    type="text"
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by name..."
                    className="w-full rounded-xl bg-white pl-10 pr-3 py-2"/>
            </div>
            <button 
                type="button"
                onClick={onFiltersClick}
                className="sara-search-button flex items-center gap-2 px-3 py-2">
                    <img 
                        src={filterIcon}
                        alt="filters"
                        className="w-4 h-4" />
                    <span>Filters</span> 
                </button>
        </div>
    );
}

function ProfessionalCard({professional}) {
    return (
        <Link
            to={`/professional/${professional.id}`}
            className="rounded-xl bg-white shadow-lg p-4 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-2">
                <img 
                    src={professional.picture || "/icons/default-prof-avatar.png"} 
                    alt={professional.name}
                    className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                    <h3 className="sara-professional-name">{professional.name}</h3>
                    <p className="text-sm text-gray-600">{professional.category}</p>
                </div>
            </div>
            <p className="text-sm text-gray-500">{professional.location}</p>
            <div className="mt-2 flex items-center gap-2">
                <RatingStars rating={professional.avgRating} />
                <span className="text-sm text-gray-600">({professional.avgRating})</span>
            </div>
            {professional.sentimentSummary && (
                <p className="mt-3 text-sm text-gray-500 italic line-clamp-2">
                    "{professional.sentimentSummary}"
                </p>
            )}
        </Link>
    );
}

export default function Browser () {
    const locationHook = useLocation();
    const { categories: allCategories = [], loading: categoriesLoading } = useCategories();
    const [search, setSearch] = useState("");
    const [showFilters, setShowFilters] = useState(false);
    const [minRating, setMinRating] = useState(0);
    const [location, setLocation] = useState("");
    const [category, setCategory] = useState("All Categories");

    const [professionals, setProfessionals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Parse category from URL
        const params = new URLSearchParams(locationHook.search);
        const categoryFromQuery = params.get('category');
        if (categoryFromQuery) {
            setCategory(categoryFromQuery);
        }
        // Fetch professional details
        fetch('http://localhost:5001/api/professionals')
            .then((res) => {
                if(!res.ok) throw new Error('Failed to fetch');
                return res.json();
            })
            .then((data) => {
                setProfessionals(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, [locationHook.search]);

    const filteredProfessionals = professionals.filter((p) => {
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = category === 'All Categories' || p.category === category;
        const matchesLocation = location === "" || p.location.toLowerCase().includes(location.toLowerCase());
        const matchesRating = p.avgRating >= minRating;
        
        return matchesSearch && matchesCategory && matchesLocation && matchesRating;
    });

    const handleClearFilters = () => {
        setCategory("All Categories");
        setLocation("");
        setMinRating(0);
    }

    return(
        <div className="p-6">
            <SearchHeader
                search={search}
                onSearchChange={setSearch}
                onFiltersClick={() => setShowFilters((prev) => !prev)}
                />

                <hr className="mt-4 border-teal-900/70" />

                {showFilters && (
                    <>
                    <div className="mt-4 rounded-xl bg-teal-700 px-4 py-4 shadow-lg shadow-black/20">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                            {/* Category filter */}
                            <div>
                                <p className="text-sm text-white font-semibold mb-1">Category</p>
                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full rounded-xl bg-white pl-3 pr-3 py-2">
                                        {!categoriesLoading && allCategories.length > 0 ? (
                                            allCategories.map((c) => (
                                            <option key={c.id} value={c.name}>{c.name}</option>
                                        ))
                                        ) : (<option disabled>Loading categories... </option>
                                        )}
                                </select>
                            </div>
                            {/* Location filter */}
                            <div>
                            <p className="text-sm font-semibold mb-1 text-white">Location</p>
                            <input  
                                type="text"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                placeholder="Enter city or state..."
                                className="w-full rounded-xl bg-white pl-3 pr-3 py-2 text-gray-900" />
                            </div>
                            {/* Minimum Rating filter */}
                            <div>
                                <p className="flex text-sm font-semibold mb-1 text-white">
                                    Minimum Rating: {minRating.toFixed(1)} 
                                </p>
                                <RatingStars rating={minRating} />
                            <input
                                type="range"
                                min="0"
                                max="5"
                                step="0.5"
                                value={minRating}
                                onChange={(e) => setMinRating(parseFloat(e.target.value))}
                                className="w-full accent-emerald-300" />
                                </div>
                        </div>
                    </div>

                    <div className="mt-2 flex justify-end">
                    <button
                        type="button"
                        onClick={handleClearFilters}
                        className="text-sm text-white hover:text-emerald-200">
                        Clear filters
                        </button>
                    </div>

                    <hr className="mt-4 border-teal-900/70 " />
                    </>
                )}

                {/* Results section */}
                <div className="mt-6">
                    {loading && <p className="text-gray-600">Loading professionals...</p>}    
                    {error && <p className="text-red-500">Error: {error}</p>}

                    {!loading && !error && (
                        <>
                        <p className="text-med p-2 text-emerald-600">
                            Showing {filteredProfessionals.length} result{filteredProfessionals.length !== 1 ? 's' : ''}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filteredProfessionals.map((p) => (
                                <ProfessionalCard key={p.id} professional={p} />
                            ))}
                        </div>
                        {filteredProfessionals.length === 0 && (
                            <p className="text-emerald-300 text-med text-center py-8">No professionals match your filters.</p>
                        )}
                        </>
                )}
        </div>
    </div>

    );
}
