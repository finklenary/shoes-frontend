import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faThumbsUp, faComment, faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import shoe from "../../assets/image/shoesRemoveBG.png";

// sample data
const reviews = [
    { id: 1, name: "Robert Karmazov", rating: 5, daysAgo: 4, likes: 5, comments: 0, text: "These shoes are awesome! Seriously top-notch quality, super comfy and worth every penny." },
    { id: 2, name: "John Doe", rating: 5, daysAgo: 7, likes: 8, comments: 0, text: "Comfortable and stylish, perfect for work or going out with friends.", photo: shoe },
    { id: 3, name: "Surbhi Bhut", rating: 5, daysAgo: 42, likes: 10, comments: 2, text: "Love the quality! Definitely one of my top purchases." },
    { id: 4, name: "Dara Sok", rating: 4, daysAgo: 50, likes: 3, comments: 1, text: "Great grip and design. A little tight on the first day." },
    { id: 5, name: "Lina Chan", rating: 3, daysAgo: 60, likes: 1, comments: 0, text: "Looks nice, but I expected softer cushioning." },
];

const bars = [
    { star: 5, percent: 70 },
    { star: 4, percent: 18 },
    { star: 3, percent: 7 },
    { star: 2, percent: 3 },
    { star: 1, percent: 2 },
];

const PER_PAGE = 3;

function Stars({ rating }: { rating: number }) {
    return (
        <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
                <FontAwesomeIcon key={n} icon={faStar} className={n <= rating ? "text-amber-400" : "text-gray-600"} />
            ))}
        </div>
    );
}

function Review() {
    const [rating, setRating] = useState(0); // 0 = all
    const [sort, setSort] = useState("latest");
    const [page, setPage] = useState(1);

    const filtered = reviews
        .filter((r) => rating === 0 || r.rating === rating)
        .sort((a, b) => (sort === "latest" ? a.daysAgo - b.daysAgo : b.likes - a.likes));

    const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
    const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
    const selectStyle = "rounded-md border border-gray-700 bg-gray-800 px-4 py-2 text-white";

    return (
        <section id="review" className="w-full bg-gray-900 px-6 md:px-12 lg:px-[100px] py-20 text-white">
            {/* summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
                <div className="flex flex-col gap-2">
                    {bars.map((b) => (
                        <div key={b.star} className="flex items-center gap-3">
                            <span className="w-10">{b.star} <FontAwesomeIcon icon={faStar} className="text-amber-400" /></span>
                            <div className="h-2 flex-1 rounded-full bg-gray-700">
                                <div className="h-2 rounded-full bg-purple-600" style={{ width: `${b.percent}%` }} />
                            </div>
                            <span className="w-10 text-sm text-gray-400">{b.percent}%</span>
                        </div>
                    ))}
                </div>
                <div className="text-center md:border-x border-gray-700">
                    <h3 className="text-2xl font-bold">Total Reviews</h3>
                    <p className="mt-4 text-2xl text-gray-400">5K+ Reviews</p>
                </div>
                <div className="flex flex-col items-center">
                    <h3 className="text-2xl font-bold">Average Rating</h3>
                    <div className="mt-4 flex items-center gap-3">
                        <span className="text-2xl text-gray-400">4.5</span>
                        <Stars rating={4} />
                    </div>
                </div>
            </div>

            {/* header and filters */}
            <div className="mt-16 flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-3xl font-bold">Customer Feedbacks</h2>
                <div className="flex gap-3">
                    <select value={rating} onChange={(e) => { setRating(Number(e.target.value)); setPage(1); }} className={selectStyle}>
                        <option value={0}>All Ratings</option>
                        {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} Stars</option>)}
                    </select>
                    <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }} className={selectStyle}>
                        <option value="latest">Latest</option>
                        <option value="liked">Most Liked</option>
                    </select>
                </div>
            </div>

            {/* cards */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                {visible.map((r) => (
                    <div key={r.id} className="rounded-2xl border border-gray-700 bg-gray-800 p-5">
                        <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-500 font-bold">
                                {r.name.split(" ").map((w) => w[0]).join("")}
                            </span>
                            <h4 className="font-bold">{r.name}</h4>
                        </div>
                        <div className="mt-3"><Stars rating={r.rating} /></div>
                        <p className="mt-3 text-gray-400">{r.text}</p>
                        <div className="mt-5 flex items-center justify-between border-t border-gray-700 pt-4 text-sm text-gray-400">
                            <span>{r.daysAgo} days ago</span>
                            <div className="flex gap-4">
                                <span><FontAwesomeIcon icon={faThumbsUp} /> {r.likes}</span>
                                <span><FontAwesomeIcon icon={faComment} /> {r.comments}</span>
                            </div>
                        </div>
                        {r.photo && <img src={r.photo} alt="Customer photo" className="mt-4 h-14 w-14 rounded-lg bg-gray-700 object-contain" />}
                    </div>
                ))}
            </div>

            {filtered.length === 0 && <p className="mt-8 text-gray-400">No reviews with this rating.</p>}

            {/* pagination */}
            <div className="mt-10 flex items-center justify-center gap-6">
                <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)} className="cursor-pointer disabled:opacity-30">
                    <FontAwesomeIcon icon={faChevronLeft} />
                </button>
                <span className="text-purple-400 font-bold">{page} / {totalPages}</span>
                <button type="button" aria-label="Next page" disabled={page === totalPages} onClick={() => setPage(page + 1)} className="cursor-pointer disabled:opacity-30">
                    <FontAwesomeIcon icon={faChevronRight} />
                </button>
            </div>
        </section>
    );
}

export default Review;