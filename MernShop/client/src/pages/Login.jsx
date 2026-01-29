import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { setUser } from "../store/userSlice";
import { addToCart, clearCart } from "../store/cartSlice";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error("Please enter both email and password");
      return;
    }

    try {
      // Clear previous user/cart
      localStorage.removeItem("auth");
      localStorage.removeItem("cart");
      dispatch(clearCart());

      // Login request
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/auth/login`,
        { email, password },
        { withCredentials: true }
      );

      const userData = res.data.user;

      dispatch(setUser(userData));
      localStorage.setItem("auth", JSON.stringify(userData));

      // Fetch user cart
      const cartRes = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart/${userData.id}`,
        { withCredentials: true }
      );

      dispatch(clearCart());
      cartRes.data.items.forEach((item) => dispatch(addToCart(item)));
      localStorage.setItem("cart", JSON.stringify(cartRes.data.items));

      // Navigate based on role
      userData.role === "admin" ? navigate("/admin") : navigate("/");

      toast.success("Login successful!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="fixed inset-0 w-screen h-screen bg-gradient-to-br from-purple-600 via-pink-400 to-yellow-300 flex items-center justify-center m-0 p-0">

      <div className="w-full max-w-md bg-white/20 backdrop-blur-xl px-8 py-8 rounded-2xl shadow-2xl border border-white/30">
        
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          Login
        </h2>

        <div className="space-y-3">
          <input
            type="email"
            className="w-full p-3 rounded-lg bg-white/90 border border-purple-300 text-black"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="w-full p-3 rounded-lg bg-white/90 border border-purple-300 text-black"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          onClick={handleLogin}
          className="w-full mt-6 p-3 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-semibold shadow-lg transition"
        >
          Login
        </button>

        <p className="mt-4 text-center text-white">
          Don't have an account?{" "}
          <Link to="/register" className="font-semibold underline">
            Register
          </Link>
        </p>
      </div>

    </div>
  );
}

export default Login;
