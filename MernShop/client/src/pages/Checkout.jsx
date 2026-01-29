import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { setPaymentMethod, clearCart } from "../store/cartSlice";

function Checkout() {
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart.items);
  const savedPaymentMethod = useSelector((state) => state.cart.paymentMethod);

  const [paymentMethod, setPayment] = useState(savedPaymentMethod || "");
  const [successMsg, setSuccessMsg] = useState("");

  const [coupons, setCoupons] = useState([]);
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);

  // Fetch coupons
  const fetchCoupons = async () => {
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/coupons`
      );
      setCoupons(data.coupons || []);
    } catch (err) {
      console.error("Coupon fetch error:", err);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const cartTotal = (cart ?? []).reduce(
    (sum, item) => sum + item.price * (item.quantity ?? 1),
    0
  );

  const discountedTotal = discountPercent
    ? cartTotal - cartTotal * (discountPercent / 100)
    : cartTotal;

  const applyCoupon = () => {
    const match = coupons.find(
      (c) => c.code.toLowerCase() === couponCode.toLowerCase()
    );

    if (!match) {
      toast.error("Invalid coupon code");
      setDiscountPercent(0);
      return;
    }

    setDiscountPercent(match.discount);
    toast.success(`Coupon Applied! ${match.discount}% OFF`);
  };

  const placeOrder = async () => {
    if (cart.length === 0) return toast.error("Your cart is empty!");
    if (!paymentMethod) return toast.error("Please select a payment method");

    try {
      const orderData = {
        items: cart.map((item) => ({
          productId: item.productId || item._id,
          qty: item.quantity ?? 1,
        })),
        shippingAddress: "Default Address",
        paymentMethod,
        totalPrice: discountedTotal,
        discount: discountPercent,
      };

      await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/order`,
        orderData,
        { withCredentials: true }
      );

      setSuccessMsg("🎉 Order placed successfully!");
      dispatch(clearCart());
    } catch (error) {
      toast.error("Order failed!");
      console.error(error);
    }
  };

  return (
    <div
      className="min-h-screen fixed inset-0 w-full overflow-auto
      bg-gradient-to-br from-purple-600 via-pink-400 to-yellow-300
      p-0 m-0 pt-[90px]"
    >
      <div className="max-w-3xl mx-auto px-6 py-10">

        <div className="bg-white/20 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/40">
          <h1 className="text-4xl font-bold text-white text-center mb-6 drop-shadow">
            Checkout
          </h1>

          {/* SUCCESS MESSAGE */}
          {successMsg && (
            <p className="bg-green-600/40 text-white p-3 rounded text-center font-semibold mb-4">
              {successMsg}
            </p>
          )}

          {/* CART ITEMS */}
          <div className="mb-6">
            {cart.length === 0 ? (
              <p className="text-white text-lg">Your cart is empty.</p>
            ) : (
              cart.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center border-b border-white/40 py-3 text-white"
                >
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-white/80 text-sm">
                      Price: ₹{item.price} × {item.quantity}
                    </p>
                  </div>
                  <p className="font-bold">₹{item.price * item.quantity}</p>
                </div>
              ))
            )}
          </div>

          {/* COUPON SECTION */}
          <div className="mb-6">
            <h2 className="text-xl text-white font-semibold mb-2">
              Apply Coupon
            </h2>

            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Enter coupon"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="p-2 rounded w-full border border-white/40 bg-white/30 text-white placeholder-white/70"
              />
              <button
                onClick={applyCoupon}
                className="bg-purple-700 hover:bg-purple-800 text-white px-4 py-2 rounded-lg"
              >
                Apply
              </button>
            </div>

            {discountPercent > 0 && (
              <p className="mt-2 text-green-200 font-semibold">
                Discount Applied: {discountPercent}%
              </p>
            )}
          </div>

          {/* PAYMENT METHODS */}
          <div className="mb-6">
            <h2 className="text-xl text-white font-semibold mb-3">
              Payment Method
            </h2>

            {["cod", "upi", "card", "netbanking"].map((method) => (
              <label
                key={method}
                className="flex items-center gap-3 p-3 border border-white/40 rounded-lg mb-2
                bg-white/10 backdrop-blur cursor-pointer text-white"
              >
                <input
                  type="radio"
                  name="payment"
                  value={method}
                  checked={paymentMethod === method}
                  onChange={() => setPayment(method)}
                />
                {method.toUpperCase()}
              </label>
            ))}
          </div>

          {/* PRICE SUMMARY */}
          <div className="border-t border-white/40 pt-4">
            <h2 className="text-xl text-white font-bold">Total:</h2>
            <p className="text-2xl font-bold text-yellow-200">
              ₹{discountedTotal.toFixed(2)}
            </p>
          </div>

          {/* PLACE ORDER BUTTON */}
          <button
            onClick={placeOrder}
            className="w-full bg-purple-700 hover:bg-purple-800 text-white py-3 rounded-xl mt-6 text-lg shadow-lg"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
