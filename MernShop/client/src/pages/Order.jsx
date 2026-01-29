import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { clearCart } from "../store/cartSlice";

function Order() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ✅ Access Redux state
  const cart = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.user.user);

  // ✅ address fields
  const [address, setAddress] = useState({
    fullName: "",
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  });

  // ✅ handle input change
  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  // ✅ place order
  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/order`,
        {
          items: cart,
          shippingAddress: address,
          paymentMethod: "cod",
          userId: user?._id, // ✅ include user if needed
        },
        {
          withCredentials: true,
        }
      );

      toast.success(res.data.message || "Order placed successfully!");

      // ✅ clear cart after order
      dispatch(clearCart());

      // ✅ redirect to orders or home
      navigate("/order");
    } catch (error) {
      console.error(error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Failed to place order");
    }
  };

  return (
    <div className="max-w-lg mx-auto p-4 border rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Place Your Order</h2>

      {/* ✅ Cart Summary */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold">Cart Items:</h3>
        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          <ul className="list-disc pl-5">
            {cart.map((item, i) => (
              <li key={i}>
                {item.name} - ₹{item.price} × {item.qty || 1}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* ✅ Address Form */}
      <div className="space-y-2">
        {["fullName", "street", "city", "state", "postalCode", "country"].map(
          (field) => (
            <input
              key={field}
              type="text"
              name={field}
              placeholder={field
                .replace(/([A-Z])/g, " $1")
                .replace(/^./, (str) => str.toUpperCase())}
              value={address[field]}
              onChange={handleChange}
              className="border w-full p-2 rounded"
            />
          )
        )}
      </div>

      <button
        onClick={handlePlaceOrder}
        className="bg-green-600 text-white px-4 py-2 rounded-full mt-4 w-full"
      >
        Place Order
      </button>
    </div>
  );
}

export default Order;
