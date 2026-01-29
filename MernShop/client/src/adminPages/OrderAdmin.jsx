import { useEffect, useState } from "react";
import axios from "axios";

function OrderAdmin() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/order`,
        { withCredentials: true }
      );
      setOrders(res.data);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div
      className="min-h-screen fixed inset-0 w-full overflow-auto
      bg-gradient-to-br from-purple-600 via-pink-400 to-yellow-300
      p-0 m-0 pt-[90px]"
    >
      {/* CONTENT WRAPPER */}
      <div className="w-full max-w-5xl mx-auto px-6 py-10">

        <h2 className="text-4xl font-bold text-white text-center mb-8 drop-shadow">
          📦 Customer Orders
        </h2>

        {/* GLASS TABLE CONTAINER */}
        <div className="bg-white/20 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-white/40 overflow-x-auto">

          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-white/30 text-white text-lg font-semibold">
                <th className="p-3 border border-white/40">Order ID</th>
                <th className="p-3 border border-white/40">Items</th>
                <th className="p-3 border border-white/40">Total (₹)</th>
                <th className="p-3 border border-white/40">Customer Email</th>
              </tr>
            </thead>

            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="p-6 text-center text-white text-lg"
                  >
                    No orders found.
                  </td>
                </tr>
              ) : (
                orders.map((o, index) => (
                  <tr
                    key={o._id}
                    className={`${
                      index % 2 === 0 ? "bg-white/10" : "bg-white/20"
                    } backdrop-blur-sm border-t border-white/30`}
                  >
                    <td className="p-3 border border-white/20 text-white font-medium">
                      {o._id}
                    </td>

                    <td className="p-3 border border-white/20 text-white">
                      {o.items
                        .map(
                          (i) =>
                            `${i.product?.title || "Unknown Product"} (x${
                              i.qty ?? 0
                            })`
                        )
                        .join(", ")}
                    </td>

                    <td className="p-3 border border-white/20 text-yellow-200 font-bold">
                      ₹{o.total}
                    </td>

                    <td className="p-3 border border-white/20 text-white">
                      {o.user?.email || "No Email"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default OrderAdmin;
