import { useEffect, useState } from "react";
import axios from "axios";

function AdminCoupons() {
  const [coupons, setCoupons] = useState([]);
  const [form, setForm] = useState({ code: "", discount: "" });
  const [editCoupon, setEditCoupon] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const fetchCoupons = async () => {
    const { data } = await axios.get(
      `${import.meta.env.VITE_BACKEND_URL}/api/coupons?page=${page}&search=${search}`
    );

    setCoupons(data.coupons);
    setPages(data.pages);
  };

  useEffect(() => {
    fetchCoupons();
  }, [page, search]);

  // ⭐ Create Coupon
  const addCoupon = async () => {
    await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/coupons`, form);
    setForm({ code: "", discount: "" });
    fetchCoupons();
  };

  // ⭐ Delete
  const deleteCoupon = async (id) => {
    if (!confirm("Delete coupon?")) return;
    await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/api/coupons/${id}`);
    fetchCoupons();
  };

  // ⭐ Update
  const saveCoupon = async () => {
    await axios.put(
      `${import.meta.env.VITE_BACKEND_URL}/api/coupons/${editCoupon._id}`,
      editCoupon
    );
    setEditCoupon(null);
    fetchCoupons();
  };

  return (
    <div className="min-h-screen fixed inset-0 bg-gradient-to-br from-purple-600 via-pink-400 to-yellow-300 overflow-auto">
      <div className="px-6 py-10">

        <h1 className="text-4xl text-white font-bold mb-6">Coupons</h1>

        {/* Add Coupon */}
        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <h2 className="text-xl mb-4">Add Coupon</h2>

          <div className="flex gap-4">
            <input
              className="border p-2 rounded w-40"
              placeholder="Code"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
            />
            <input
              className="border p-2 rounded w-40"
              placeholder="Discount %"
              type="number"
              value={form.discount}
              onChange={(e) => setForm({ ...form, discount: e.target.value })}
            />

            <button
              onClick={addCoupon}
              className="bg-purple-600 text-white px-4 py-2 rounded"
            >
              Add
            </button>
          </div>
        </div>

        {/* Search */}
        <input
          type="text"
          className="p-3 border rounded w-full mb-6"
          placeholder="Search coupon..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Coupon List */}
        <div className="bg-white p-6 rounded-xl shadow">
          <table className="w-full table-auto">
            <thead>
              <tr className="border-b text-gray-600">
                <th className="p-2">Code</th>
                <th className="p-2">Discount</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>

            <tbody>
              {coupons.map((c) => (
                <tr key={c._id} className="border-b">
                  <td className="p-2">{c.code}</td>
                  <td className="p-2">{c.discount}%</td>
                  <td className="p-2 flex gap-3">
                    <button
                      onClick={() => setEditCoupon(c)}
                      className="px-3 py-1 bg-blue-500 text-white rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteCoupon(c._id)}
                      className="px-3 py-1 bg-red-500 text-white rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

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

        {/* ⭐ Edit Modal */}
        {editCoupon && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-xl w-96">
              <h2 className="text-xl font-bold mb-4">Edit Coupon</h2>

              <input
                className="w-full p-2 border rounded mb-2"
                value={editCoupon.code}
                onChange={(e) =>
                  setEditCoupon({ ...editCoupon, code: e.target.value })
                }
              />

              <input
                className="w-full p-2 border rounded mb-4"
                type="number"
                value={editCoupon.discount}
                onChange={(e) =>
                  setEditCoupon({ ...editCoupon, discount: e.target.value })
                }
              />

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setEditCoupon(null)}
                  className="bg-gray-400 text-white px-4 py-2 rounded"
                >
                  Cancel
                </button>

                <button
                  onClick={saveCoupon}
                  className="bg-green-600 text-white px-4 py-2 rounded"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default AdminCoupons;
