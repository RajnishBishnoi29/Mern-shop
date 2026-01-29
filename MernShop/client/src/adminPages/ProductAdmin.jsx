import { useState, useEffect } from "react";
import axios from "axios";
import { IKContext, IKUpload } from "imagekitio-react";

function ProductAdmin() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");
  const [images, setImages] = useState([]);

  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);

  const publicKey = import.meta.env.VITE_IMAGEKIT_PUBLIC_KEY;
  const urlEndpoint = import.meta.env.VITE_IMAGEKIT_URL_ENDPOINT;
  const authEndpoint = `${import.meta.env.VITE_BACKEND_URL}/api/imagekit/auth`;

  // Fetch products created by this admin
  const fetchMyProducts = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/product/my`,
        { withCredentials: true }
      );
      setProducts(res.data);
    } catch (err) {
      console.error("❌ Failed to fetch products:", err.response?.data);
    }
  };

  useEffect(() => {
    fetchMyProducts();
  }, []);

  const onUploadSuccess = (res) => {
    setImages((prev) => [...prev, res.url]);
  };

  const onUploadError = (err) => {
    alert("Image upload failed.");
    console.error(err);
  };

  const handleAddImageUrls = () => {
    const input = document.getElementById("imageUrlInput");
    const urls = input.value
      .split(",")
      .map((u) => u.trim())
      .filter((u) => u);

    if (urls.length === 0) return alert("Enter image URLs!");

    setImages((prev) => [...prev, ...urls]);
    input.value = "";
  };

  // SAVE / UPDATE PRODUCT
  const handleSave = async () => {
    try {
      const newProduct = { title, description, price, stock, category, images };

      if (editId) {
        await axios.put(
          `${import.meta.env.VITE_BACKEND_URL}/api/product/${editId}`,
          newProduct,
          { withCredentials: true }
        );
        alert("Product updated!");
      } else {
        await axios.post(
          `${import.meta.env.VITE_BACKEND_URL}/api/product`,
          newProduct,
          { withCredentials: true }
        );
        alert("Product added!");
      }

      await fetchMyProducts(); // 🟢 IMPORTANT FIX — Reload AFTER update/save

      // Reset form AFTER reload
      setTitle("");
      setDescription("");
      setPrice("");
      setStock("");
      setCategory("");
      setImages([]);
      setEditId(null);
    } catch (err) {
      console.error("❌ Save product error:", err.response?.data);
      alert("Failed to save product");
    }
  };

  // 🟢 EDIT PRODUCT — FIXED FORM RESET BUG
  const handleEdit = (p) => {
    setEditId(p._id);
    setTitle(p.title);
    setDescription(p.description);
    setPrice(p.price);
    setStock(p.stock);
    setCategory(p.category);
    setImages(p.images);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;

    try {
      await axios.delete(
        `${import.meta.env.VITE_BACKEND_URL}/api/product/${id}`,
        { withCredentials: true }
      );
      alert("Product deleted!");
      await fetchMyProducts();
    } catch (err) {
      console.error("❌ Delete error:", err.response?.data);
    }
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div
      className="min-h-screen fixed inset-0 w-full overflow-auto 
      bg-gradient-to-br from-purple-600 via-pink-400 to-yellow-300 
      p-0 m-0 pt-[90px]"
    >
      <div className="w-full max-w-4xl mx-auto px-6 py-10">
        <div className="bg-white/20 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/40">

          <h2 className="text-3xl font-bold text-white text-center mb-6 drop-shadow">
            {editId ? "✏️ Update Product" : "🛍️ Add New Product"}
          </h2>

          {/* FORM */}
          <div className="mb-3">
            <label className="text-white font-semibold">Title</label>
            <input
              type="text"
              className="border p-3 rounded w-full mt-1"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="text-white font-semibold">Description</label>
            <textarea
              className="border p-3 rounded w-full mt-1"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-3">
            <div>
              <label className="text-white font-semibold">Price</label>
              <input
                type="number"
                className="border p-3 rounded w-full mt-1"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>

            <div>
              <label className="text-white font-semibold">Stock</label>
              <input
                type="number"
                className="border p-3 rounded w-full mt-1"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="text-white font-semibold">Category</label>
            <input
              type="text"
              className="border p-3 rounded w-full mt-1"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>

          {/* IMAGE UPLOAD */}
          <h3 className="text-xl text-white font-semibold mt-4 mb-2">
            📸 Product Images
          </h3>

          <IKContext
            publicKey={publicKey}
            urlEndpoint={urlEndpoint}
            authenticationEndpoint={authEndpoint}
          >
            <IKUpload
              fileName="product.jpg"
              onSuccess={onUploadSuccess}
              onError={onUploadError}
            />
          </IKContext>

          <div className="flex gap-2 mt-3">
            <input
              id="imageUrlInput"
              placeholder="https://img1.jpg, https://img2.png"
              className="border flex-1 p-3 rounded"
            />
            <button
              onClick={handleAddImageUrls}
              className="bg-green-600 text-white px-5 py-3 rounded-lg"
            >
              Add
            </button>
          </div>

          {images.length > 0 && (
            <div className="grid grid-cols-3 gap-3 mt-4">
              {images.map((img, i) => (
                <div key={i} className="relative group">
                  <img
                    src={img}
                    className="w-full h-28 object-cover rounded-lg shadow"
                  />
                  <button
                    onClick={() => removeImage(i)}
                    className="absolute top-1 right-1 bg-red-600 text-white px-2 py-1 rounded-full hidden group-hover:block"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          <button
            onClick={handleSave}
            className="w-full bg-purple-700 hover:bg-purple-800 text-white py-3 rounded-xl mt-6 text-lg"
          >
            {editId ? "Update Product" : "Save Product"}
          </button>
        </div>

        {/* PRODUCT LIST */}
        <h2 className="text-3xl font-bold text-white mt-12 mb-4 drop-shadow">
          📦 My Products
        </h2>

        {products.length === 0 ? (
          <p className="text-white text-lg">No products added yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {products.map((p) => (
              <div
                key={p._id}
                className="bg-white/20 backdrop-blur-xl p-4 rounded-xl border border-white/30 shadow-md flex justify-between items-center"
              >
                <div>
                  <h3 className="text-xl text-white font-semibold">
                    {p.title}
                  </h3>
                  <p className="text-white/80">₹{p.price}</p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleEdit(p)}
                    className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(p._id)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductAdmin;
