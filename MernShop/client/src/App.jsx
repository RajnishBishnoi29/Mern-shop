import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { setUser } from "./store/userSlice";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Checkout from "./pages/Checkout";
import Order from "./pages/Order";
import ProductDetail from "./pages/ProductDetail";
import Profile from "./pages/Profile";

import NavBar from "./components/Navbar";

import AdminDashboard from "./adminPages/AdminDashboard";
import ProductAdmin from "./adminPages/ProductAdmin";
import OrderAdmin from "./adminPages/OrderAdmin";
import AdminBanner from "./adminPages/AdminBanner";
import AdminCoupons from "./adminPages/AdminCoupons";
import AdminCustomers from "./adminPages/AdminCustomers";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// 🔒 Protect Admin routes
function PrivateAdminRoute({ children }) {
  const user = useSelector((state) => state.user.user);
  if (!user || user.role !== "admin") {
    return <Navigate to="/login" replace />;
  }
  return children;
}

// 🔒 Protect Logged-in User routes
function PrivateUserRoute({ children }) {
  const user = useSelector((state) => state.user.user);
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();

  useEffect(() => {
    const storedUser = localStorage.getItem("auth");
    if (storedUser) {
      dispatch(setUser(JSON.parse(storedUser)));
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">   {/* FIXED: removed bg-gray-50 */}
      <ToastContainer />
      <NavBar user={user} />

      <main className="flex-grow">  {/* FIXED: removed p-6 */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order" element={<Order />} />
          <Route path="/product/:id" element={<ProductDetail />} />

          <Route
            path="/profile"
            element={
              <PrivateUserRoute>
                <Profile />
              </PrivateUserRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <PrivateAdminRoute>
                <AdminDashboard />
              </PrivateAdminRoute>
            }
          />

          <Route
            path="/admin/product"
            element={
              <PrivateAdminRoute>
                <ProductAdmin />
              </PrivateAdminRoute>
            }
          />

          <Route
            path="/admin/order"
            element={
              <PrivateAdminRoute>
                <OrderAdmin />
              </PrivateAdminRoute>
            }
          />
          <Route
           path="/admin/customer"
           element={
            <PrivateAdminRoute>
              <AdminCustomers />
            </PrivateAdminRoute>
          }
       />

        <Route
        path="/admin/coupons"
        element={
         <PrivateAdminRoute>
          <AdminCoupons />
         </PrivateAdminRoute>
     }
      />

    <Route
  path="/admin/banner"
  element={
    <PrivateAdminRoute>
      <AdminBanner />
    </PrivateAdminRoute>
  }
/>
        </Routes>
          

      </main>
    </div>
  );
}


export default App;
