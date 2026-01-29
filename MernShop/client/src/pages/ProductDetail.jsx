import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice.js";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/product/${id}`
        );
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchProduct();
  }, [id]);

  if (!product)
    return (
      <div className="text-center text-white mt-10 text-lg">
        Loading product...
      </div>
    );

  return (
    <div
      className="min-h-screen fixed inset-0 w-full overflow-auto
      bg-gradient-to-br from-purple-600 via-pink-400 to-yellow-300
      p-0 m-0 pt-[90px]"
    >
      <div className="max-w-5xl mx-auto p-6">
        <div className="bg-white/20 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/30">

          {/* LAYOUT */}
          <div className="flex flex-col md:flex-row gap-10">

            {/* IMAGES */}
            <div className="flex flex-wrap gap-3 justify-center md:w-1/2">
              {product.images && product.images.length > 0 ? (
                product.images.map((url, index) => (
                  <img
                    key={index}
                    src={url}
                    alt={`${product.title}-${index}`}
                    className="w-40 h-40 object-cover rounded-xl shadow-md hover:scale-105 transition-transform"
                  />
                ))
              ) : (
                <div className="text-white text-lg">No Images Available</div>
              )}
            </div>

            {/* PRODUCT INFO */}
            <div className="md:w-1/2">
              <h1 className="text-4xl font-extrabold text-white drop-shadow mb-4">
                {product.title}
              </h1>

              <p className="text-white/90 text-lg mb-4 leading-relaxed">
                {product.description}
              </p>

              <p className="text-white/90 text-lg"><b>Category:</b> {product.category}</p>
              <p className="text-white/90 text-lg"><b>Stock:</b> {product.stock}</p>

              <p className="text-4xl font-extrabold text-yellow-300 drop-shadow mt-4 mb-6">
                ₹{product.price}
              </p>

              <button
                onClick={() =>
                  dispatch(
                    addToCart({
                      productId: product._id,
                      title: product.title,
                      price: product.price,
                      quantity: 1,
                      image: product.images?.[0] || "",
                    })
                  )
                }
                className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-3 rounded-xl text-lg shadow-lg transition"
              >
                🛒 Add to Cart
              </button>
            </div>
          </div>

          {/* DESCRIPTION SECTION */}
          <div className="mt-10 bg-white/10 p-6 rounded-2xl border border-white/20">
            <h2 className="text-2xl font-bold text-white mb-3">
              📘 Product Description
            </h2>

            <p className="text-white/90 leading-relaxed text-lg">
              {product.description || "No description available."}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
