import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice.js";
import { Link } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);
  const [banners, setBanners] = useState([]);
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const dispatch = useDispatch();

  // ⭐ Fetch banners
  const fetchBanners = async () => {
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/banner`
      );
      setBanners(data.banners || []);
    } catch (err) {
      console.error("Error fetching banners:", err);
    }
  };

  // ⭐ Fetch products
  const fetchProducts = async () => {
    try {
      const query = new URLSearchParams({
        category,
        minPrice,
        maxPrice,
      });

      const { data } = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/product?${query.toString()}`
      );

      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [category, minPrice, maxPrice]);

  useEffect(() => {
    fetchBanners();
  }, []);

  return (
    <div className="min-h-screen w-full fixed inset-0 overflow-auto bg-gradient-to-br from-purple-600 via-pink-400 to-yellow-300 m-0 p-0">
      <div className="px-6 pb-6 pt-0">

        {/* ⭐ Banner Slider */}
        {banners.length > 0 && (
          <div className="w-full h-64 rounded-xl overflow-hidden mb-8 shadow-xl">
            <div className="w-full h-full flex animate-slide">
              {banners.map((b, index) => (
                <img
                  key={index}
                  src={b.image}
                  alt="Banner"
                  className="w-full h-full object-cover"
                />
              ))}
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-6 bg-white/20 backdrop-blur-xl p-4 rounded-xl shadow-md border border-white/40">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border p-2 rounded-lg"
          >
            <option value="">All Categories</option>
            <option value="women's suit">Women's Suit</option>
            <option value="men's suit">Men's Suit</option>
            <option value="men's shirt">Men's Shirt</option>
            <option value="women's dress">Women's Dress</option>
          </select>

          <input
            type="number"
            placeholder="Min Price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="border p-2 rounded-lg w-28"
          />

          <input
            type="number"
            placeholder="Max Price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="border p-2 rounded-lg w-28"
          />
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((p) => (
            <div
              key={p._id}
              className="group bg-white border rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <Link to={`/product/${p._id}`}>
                <div className="w-full h-56 bg-gray-100 rounded-t-2xl flex items-center justify-center overflow-hidden">
                  {p.images?.length > 0 ? (
                    <img
                      src={p.images[0]}
                      alt={p.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="text-gray-400">No Image</div>
                  )}
                </div>

                <div className="p-4 flex-1">
                  <h2 className="text-lg font-bold text-gray-800 mb-1">
                    {p.title}
                  </h2>

                  <p className="text-gray-600 text-sm line-clamp-2">
                    {p.description}
                  </p>

                  <p className="text-gray-600 text-sm mt-2">{p.stock} in stock</p>

                  <p className="text-xl font-semibold text-purple-600 mt-2">
                    ₹{p.price}
                  </p>
                </div>
              </Link>

              <button
                onClick={() =>
                  dispatch(
                    addToCart({
                      productId: p._id,
                      title: p.title,
                      price: p.price,
                      quantity: 1,
                      image: p.images?.[0] || "",
                    })
                  )
                }
                className="w-full bg-purple-600 text-white py-3 rounded-b-2xl hover:bg-purple-700 transition"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <p className="text-center text-white mt-10 text-lg drop-shadow-lg">
            No products found.
          </p>
        )}
      </div>
    </div>
  );
}

export default Home;
