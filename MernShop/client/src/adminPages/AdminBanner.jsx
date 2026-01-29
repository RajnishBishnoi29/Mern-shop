import { useEffect, useState } from "react";
import axios from "axios";

function AdminBanner() {
  const [banners, setBanners] = useState([]);
  const [image, setImage] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const fetchBanners = async () => {
    const { data } = await axios.get(
      `${import.meta.env.VITE_BACKEND_URL}/api/banner?page=${page}`
    );

    setBanners(data.banners);
    setPages(data.pages);
  };

  useEffect(() => {
    fetchBanners();
  }, [page]);

  // ⭐ Add Banner
  const addBanner = async () => {
    await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/banner`, {
      image,
    });

    setImage("");
    fetchBanners();
  };

  // ⭐ Delete Banner
  const deleteBanner = async (id) => {
    if (!confirm("Delete banner?")) return;
    await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/api/banner/${id}`);
    fetchBanners();
  };

  return (
    <div className="min-h-screen fixed inset-0 bg-gradient-to-br from-purple-600 via-pink-400 to-yellow-300 overflow-auto">
      <div className="px-6 py-10">

        <h1 className="text-4xl text-white font-bold mb-6">Homepage Banners</h1>

        {/* Add banner */}
        <div className="bg-white/90 p-6 rounded-xl shadow mb-8">
          <h2 className="text-xl mb-4">Add Banner</h2>

          <div className="flex gap-4">
            <input
              className="border p-2 rounded w-96"
              placeholder="Banner image URL"
              value={image}
              onChange={(e) => setImage(e.target.value)}
            />

            <button
              onClick={addBanner}
              className="bg-purple-600 text-white px-4 py-2 rounded"
            >
              Upload
            </button>
          </div>
        </div>

        {/* Banner List */}
        <div className="bg-white/90 p-6 rounded-xl shadow">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {banners.map((b) => (
              <div key={b._id} className="bg-white p-2 rounded-xl shadow">
                <img
                  src={b.image}
                  className="w-full h-40 object-cover rounded-lg mb-3"
                />
                <button
                  onClick={() => deleteBanner(b._id)}
                  className="bg-red-600 text-white px-3 py-1 rounded w-full"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-between mt-4">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Previous
            </button>

            <button
              disabled={page >= pages}
              onClick={() => setPage(page + 1)}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminBanner;
