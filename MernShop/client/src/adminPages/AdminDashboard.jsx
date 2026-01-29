import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function AdminDashboard() {
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [lowStock, setLowStock] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/dashboard`,
          { withCredentials: true }
        );

        setTotalProducts(res.data.totalProducts);
        setTotalOrders(res.data.totalOrders);
        setTotalCustomers(res.data.totalCustomers);
        setLowStock(res.data.lowStockProducts);
      } catch (error) {
        console.error("Admin Dashboard Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-pink-400 to-yellow-300">
        <p className="text-white text-xl font-semibold">
          Loading Admin Dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full fixed inset-0 overflow-auto bg-gradient-to-br from-purple-600 via-pink-400 to-yellow-300">
      <div className="px-6 py-8">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-white mb-6 drop-shadow-lg">
          Admin Dashboard
        </h1>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">

          <div className="bg-white/80 rounded-xl p-6 shadow-xl">
            <p className="text-gray-500">Total Products</p>
            <h2 className="text-3xl font-bold">{totalProducts}</h2>
          </div>

          <div className="bg-white/80 rounded-xl p-6 shadow-xl">
            <p className="text-gray-500">Total Orders</p>
            <h2 className="text-3xl font-bold">{totalOrders}</h2>
          </div>

          <div className="bg-white/80 rounded-xl p-6 shadow-xl">
            <p className="text-gray-500">Total Customers</p>
            <h2 className="text-3xl font-bold">{totalCustomers}</h2>
          </div>

          <div className="bg-white/80 rounded-xl p-6 shadow-xl">
            <p className="text-gray-500">Low Stock Items</p>
            <h2 className="text-3xl font-bold text-red-600">
              {lowStock.length}
            </h2>
          </div>

        </div>

        {/* Low Stock Alerts */}
        {lowStock.length > 0 && (
          <div className="bg-white/80 p-6 rounded-xl mb-8 shadow-xl">
            <h2 className="text-xl font-semibold mb-4 text-red-600">
              Low Stock Alerts
            </h2>

            <ul className="list-disc ml-5">
              {lowStock.map((item) => (
                <li key={item._id} className="text-gray-700">
                  {item.title} – Only {item.stock} left!
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Quick Actions */}
        <div className="bg-white/80 rounded-xl p-6 shadow-xl">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/admin/product"
              className="bg-purple-600 text-white px-4 py-2 rounded-xl hover:bg-purple-700 shadow"
            >
              Manage Products
            </Link>

            <Link
              to="/admin/order"
              className="bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 shadow"
            >
              View Orders
            </Link>

            <Link
              to="/admin/customer"
              className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 shadow"
            >
              Manage Customers
            </Link>

            <Link
              to="/admin/coupons"
              className="bg-yellow-500 text-white px-4 py-2 rounded-xl hover:bg-yellow-600 shadow"
            >
              Discount Coupons
            </Link>

            <Link
              to="/admin/banner"
              className="bg-pink-600 text-white px-4 py-2 rounded-xl hover:bg-pink-700 shadow"
            >
              Homepage Banners
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
