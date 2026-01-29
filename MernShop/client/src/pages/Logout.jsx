import { useStore } from "../store/StoreContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function LogoutButton() {
  const { dispatch } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear context
    dispatch({ type: "LOGOUT" });
    dispatch({ type: "SET_CART", payload: [] });

    // Clear localStorage
    localStorage.removeItem("auth");
    localStorage.removeItem("cart");

    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-red-600 text-white px-4 py-2 rounded"
    >
      Logout
    </button>
  );
}

export default LogoutButton;
