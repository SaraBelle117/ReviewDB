//Browser.jsx by Sara Theriault
import { useState } from "react";
import searchIcon from "/icons/search.png";
import emptyStarIcon from "/icons/empty-star.png";
import fullStarIcon from "/icons/full-star.png";
import filterIcon from "/icons/filter.png";

const CATEGORIES = [
    "All Categories",
    "Professor",
    "Doctor",
    "Therapist",
    "Tutor",
    "Technician"
];

function RatingStars({rating}){
    const rounded = Math.round(rating);

    return(
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
                <img
                    key={i}
                    src={i <= rounded ? fullStarIcon : emptyStarIcon}
                    alt={i <= rounded? "full star" : "empty star"}
                    className="w-5 h-5" />
            ))}
        </div>
    );
}

function SearchHeader({search, onSearchChange, onFiltersClick}){
    return(
        <div className="flex items-center gap-5 rounded-2xl shadow-sm px-4 py-3 bg-emerald-500">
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
                className="search-button flex items-center gap-2 px-3 py-2">
                    <img 
                        src={filterIcon}
                        alt="filters"
                        className="w-4 h-4" />
                    <span>Filters</span> 
                </button>
        </div>
    );
}

export default function Browser () {
    const [search, setSearch] = useState("");
    const [showFilters, setShowFilters] = useState(false);
    const [minRating, setMinRating] = useState(0);
    const [location, setLocation] = useState("");
    const [category, setCategory] = useState("All Categories");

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

                <hr className="mt-4 border-teal-900/70 " />

                {showFilters && (
                    <>
                    <div className="mt-4 rounded-xl bg-teal-900 px-4 py-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                            {/* Category filter */}
                            <div>
                                <p className="text-sm text-white font-semibold mb-1">Category</p>
                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full rounded-xl bg-white pl-3 pr-3 py-2">
                                        {CATEGORIES.map((c) => (
                                            <option key={c} value={c}>
                                                {c}
                                            </option>
                                        ))}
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
        </div>

    );
}