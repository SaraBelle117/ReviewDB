//Home.jsx by Sara Theriault

export default function Home (){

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
                    <button className="sara-category-button">
                        <h3>Professors</h3>
                    </button>
                    <button className="sara-category-button">
                        <h3>Doctors</h3>
                    </button>
                    <button className="sara-category-button">
                        <h3>Therapists</h3>
                    </button>
                    <button className="sara-category-button">
                        <h3>Psychiatrists</h3>
                    </button>
                
                </div>
            </div>

            <div className="p-8 w-full max-w-3xl text-center mx-auto">
                <h2 className="text-2xl">Top-Rated Professionals</h2>

                <div className="flex flex-col gap-4 mt-4">

                    <button className="sara-prof-button">
                        <div>
                            <p className="text-left text-white font-bold">Dr. Kim Moore</p>
                            <p className="text-left text-white">Doctor</p>
                        </div>
                        <div className="text-right">
                            <p className="text-white font-bold">4.8 Rating</p>
                            <p className="text-white">127 Reviews</p>
                        </div>
                    </button>

                    <button className="sara-prof-button">
                        <div>
                            <p className="text-left text-white font-bold">Dr. Janna McMaster</p>
                            <p className="text-left text-white">Psychiatrist</p>
                        </div>
                        <div className="text-right">
                            <p className="text-white font-bold">4.5 Rating</p>
                            <p className="text-white">108 Reviews</p>
                        </div>
                    </button>

                    <button className="sara-prof-button">
                        <div>
                            <p className="text-left text-white font-bold">Dr. Jacob Theriault </p>
                            <p className="text-left text-white">Therapist</p>
                        </div>
                        <div className="text-right">
                            <p className="text-white font-bold">4.4 Rating</p>
                            <p className="text-white">82 Reviews</p>
                        </div>
                    </button>

                </div>
            </div>

            <div className="p-8 w-full max-w-3xl text-center mx-auto">
                <h2 className="text-2xl">How it works</h2>
                <div className="rounded-xl bg-teal-700 w-full shadow-lg shadow-black/20">
                <div className="grid grid-cols-1 sm:grid-cols-3 mt-4">
                    <div className="p-6 rounded-xl">
                        <img src="/icons/search.png" alt="search" className="mx-auto mb-3 h-12"/>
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
