import { useEffect, useState } from "react";
import axios from "axios";

function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [editUser, setEditUser] = useState(null);

  const fetchCustomers = async () => {
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/user?search=${search}&page=${page}`
      );
      setCustomers(data.users);
      setPages(data.pages);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, [search, page]);

  // ⭐ Delete User
  const deleteUser = async (id) => {
    if (!confirm("Delete user?")) return;

    await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/api/user/${id}`);
    fetchCustomers();
  };

  // ⭐ Update User
  const updateUser = async () => {
    await axios.put(
      `${import.meta.env.VITE_BACKEND_URL}/api/user/${editUser._id}`,
      editUser
    );
    setEditUser(null);
    fetchCustomers();
  };

  return (
    <div className="min-h-screen fixed inset-0 bg-gradient-to-br from-purple-600 via-pink-400 to-yellow-300 overflow-auto">
      <div className="px-6 py-10">

        <h1 className="text-4xl text-white font-bold mb-6">Customers</h1>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search customers..."
          className="p-3 rounded-lg w-full mb-6 border"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Table */}
        <div className="bg-white/90 rounded-xl p-6 shadow-xl">
          <table className="w-full table-auto">
            <thead>
              <tr className="border-b text-gray-600">
                <th className="p-2">Name</th>
                <th className="p-2">Email</th>
                <th className="p-2">Role</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>

            <tbody>
              {customers.map((u) => (
                <tr key={u._id} className="border-b">
                  <td className="p-2">{u.name}</td>
                  <td className="p-2">{u.email}</td>
                  <td className="p-2">{u.role}</td>
                  <td className="p-2 flex gap-3">
                    <button
                      onClick={() => setEditUser(u)}
                      className="px-3 py-1 bg-blue-500 text-white rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteUser(u._id)}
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
        {editUser && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
            <div className="bg-white p-6 rounded-xl shadow-xl w-96">

              <h2 className="text-xl font-bold mb-4">Edit User</h2>

              <input
                value={editUser.name}
                onChange={(e) =>
                  setEditUser({ ...editUser, name: e.target.value })
                }
                className="w-full p-2 border rounded mb-2"
              />
              <input
                value={editUser.email}
                onChange={(e) =>
                  setEditUser({ ...editUser, email: e.target.value })
                }
                className="w-full p-2 border rounded mb-2"
              />

              <select
                value={editUser.role}
                onChange={(e) =>
                  setEditUser({ ...editUser, role: e.target.value })
                }
                className="w-full p-2 border rounded mb-4"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setEditUser(null)}
                  className="px-3 py-1 bg-gray-400 text-white rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={updateUser}
                  className="px-3 py-1 bg-green-600 text-white rounded"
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

export default AdminCustomers;
