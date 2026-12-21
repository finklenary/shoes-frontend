import { useState } from "react";
import shoe from "../../assets/image/shoesRemoveBG.png";

const products = [
    { id: 1, name: "Violet Pulse", category: "Basketball", price: 180, image: shoe },
    { id: 2, name: "Shadow Runner", category: "Running", price: 140, image: shoe },
    { id: 3, name: "Night Court", category: "Basketball", price: 165, image: shoe },
    { id: 4, name: "City Walk", category: "Casual", price: 95, image: shoe },
    { id: 5, name: "Carbon Sprint", category: "Running", price: 200, image: shoe },
    { id: 6, name: "Daily Suede", category: "Casual", price: 110, image: shoe },
    { id: 7, name: "Daily Suede", category: "Casual", price: 110, image: shoe },
    { id: 8, name: "Daily Suede", category: "Casual", price: 110, image: shoe },
];

const categories = ["All", "Running", "Basketball", "Casual"];

function Product() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const filtered = products.filter(
        (p) =>
            (category === "All" || p.category === category) &&
            p.name.toLowerCase().includes(search.trim().toLowerCase())
    );

    return (
        <section id="product" className="w-full min-h-screen bg-gray-900 px-6 md:px-12 lg:px-[100px] py-20">
            {/* header */}
            <div className="flex flex-wrap items-center justify-between gap-6">
                <h2 className="text-4xl font-bold text-white">Our Products</h2>
                <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search shoes..."
                    className="h-12 w-full max-w-sm rounded-md border border-gray-600 bg-gray-800 px-4 text-white outline-none focus:border-purple-500"
                />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
                {categories.map((c) => (
                    <button
                        key={c}
                        type="button"
                        onClick={() => setCategory(c)}
                        className={`cursor-pointer rounded-full px-5 py-2 text-white ${
                            category === c ? "bg-purple-700" : "bg-gray-800 hover:bg-gray-700"
                        }`}
                    >
                        {c}
                    </button>
                ))}
            </div>

            {/* product list */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {filtered.map((p) => (
                    <div key={p.id} className="rounded-2xl border border-gray-700 bg-gray-800 p-5">
                        <img src={p.image} alt={p.name} className="h-48 w-full object-contain" />
                        <p className="mt-4 text-sm text-purple-400">{p.category}</p>
                        <h3 className="text-xl font-bold text-white">{p.name}</h3>
                        <div className="mt-4 flex items-center justify-between">
                            <span className="text-lg text-white">${p.price}</span>
                            <button type="button" className="cursor-pointer rounded-md bg-purple-700 px-4 py-2 text-white hover:bg-purple-600">
                                Add to cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {filtered.length === 0 && <p className="mt-10 text-gray-400">No products found.</p>}
        </section>
    );
}

export default Product;