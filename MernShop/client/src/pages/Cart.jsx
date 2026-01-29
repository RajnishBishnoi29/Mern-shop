import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  updateQuantity,
  clearCart,
} from "../store/cartSlice";
import { useNavigate } from "react-router-dom";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart.items);

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  const handleQuantityChange = (productId, qty) => {
    if (qty < 1) return;
    dispatch(updateQuantity({ id: productId, quantity: qty }));
  };

  return (
    <div
      className="min-h-screen fixed inset-0 w-full overflow-auto
      bg-gradient-to-br from-purple-600 via-pink-400 to-yellow-300
      p-0 m-0 pt-[90px]"
    >
      {/* CONTENT WRAPPER */}
      <div className="max-w-4xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold text-white text-center mb-8 drop-shadow">
          🛒 Your Cart
        </h1>

        {cart.length === 0 ? (
          <p className="text-white text-center text-xl drop-shadow">
            Your cart is empty.
          </p>
        ) : (
          <div className="space-y-6">

            {cart.map((item) => (
              <div
                key={item.productId}
                className="bg-white/20 backdrop-blur-xl p-5 rounded-2xl shadow-xl border border-white/40 flex justify-between items-center"
              >
                <div>
                  <h2 className="text-xl font-bold text-white drop-shadow">
                    {item.title}
                  </h2>
                  <p className="text-white/90">₹{item.price}</p>

                  {/* Quantity Section */}
                  <div className="flex items-center mt-3">
                    <button
                      className="px-3 py-1 bg-white/30 border border-white/40 rounded-lg text-white text-lg hover:bg-white/40"
                      onClick={() =>
                        handleQuantityChange(item.productId, (item.quantity || 1) - 1)
                      }
                    >
                      -
                    </button>

                    <span className="px-4 text-white text-lg">
                      {item.quantity || 1}
                    </span>

                    <button
                      className="px-3 py-1 bg-white/30 border border-white/40 rounded-lg text-white text-lg hover:bg-white/40"
                      onClick={() =>
                        handleQuantityChange(item.productId, (item.quantity || 1) + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Remove */}
                <button
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl shadow"
                  onClick={() => dispatch(removeFromCart(item.productId))}
                >
                  Remove
                </button>
              </div>
            ))}

            {/* TOTAL PRICE */}
            <div className="bg-white/20 backdrop-blur-xl p-5 rounded-2xl shadow-xl border border-white/40 flex justify-between items-center text-white text-2xl font-bold mt-6">
              <span>Total Price:</span>
              <span className="text-yellow-200">₹{total}</span>
            </div>

            {/* ACTION BUTTONS */}
            <div className="mt-6 flex gap-4 justify-center">
              <button
                onClick={() => navigate("/checkout")}
                className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-3 rounded-xl text-lg shadow-lg"
              >
                Proceed to Checkout
              </button>

              <button
                onClick={() => dispatch(clearCart())}
                className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-xl text-lg shadow-lg"
              >
                Clear Cart
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
