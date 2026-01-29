import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function LogoutButton() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    // ✅ Clear user and cart data from Redux store
    dispatch({ type: "LOGOUT" });
    dispatch({ type: "SET_CART", payload: [] });

    // ✅ Remove data from localStorage
    localStorage.removeItem("auth");
    localStorage.removeItem("cart");

    // ✅ Show success message
    toast.success("Logged out successfully");

    // ✅ Redirect to login page
    navigate("/login");
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
    >
      Logout
    </button>
  );
}

export default LogoutButton;
