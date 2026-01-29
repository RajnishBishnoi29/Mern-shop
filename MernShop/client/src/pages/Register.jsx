import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [address, setAddress] = useState("");
  const [shopName, setShopName] = useState("");
  const [shopAddress, setShopAddress] = useState("");
  const [bankDetails, setBankDetails] = useState({
    accountHolder: "",
    accountNumber: "",
    ifsc: "",
    bankName: "",
    upiId: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!name || !email || !password) {
      alert("⚠️ Please fill all required fields.");
      return;
    }

    if (role === "user" && !address) {
      alert("⚠️ Please enter your address.");
      return;
    }

    if (
      role === "admin" &&
      (!shopName ||
        !shopAddress ||
        !bankDetails.accountHolder ||
        !bankDetails.accountNumber ||
        !bankDetails.ifsc ||
        !bankDetails.bankName)
    ) {
      alert("⚠️ Please fill all required admin details.");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        name,
        email,
        password,
        role,
      };

      if (role === "user") {
        payload.address = address;
      } else if (role === "admin") {
        payload.shopName = shopName;
        payload.shopAddress = shopAddress;
        payload.bankDetails = bankDetails;
      }

      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/auth/register`, payload);

      alert("✅ Registration successful!");
      navigate("/login");
    } catch (e) {
      console.error(e);
      alert("❌ Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 via-pink-400 to-yellow-300 p-4">
      <div className="w-full max-w-md bg-white/30 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-white/40">
        <h2 className="text-3xl font-bold text-center text-white mb-6">Create Account</h2>

        {/* Inputs */}
        <div className="space-y-3">
          <input
            type="text"
            className="w-full p-3 rounded-lg bg-white/80 border-2 border-purple-300 text-black placeholder-gray-700"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            className="w-full p-3 rounded-lg bg-white/80 border-2 border-purple-300 text-black placeholder-gray-700"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="w-full p-3 rounded-lg bg-white/80 border-2 border-purple-300 text-black placeholder-gray-700"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Conditional Fields */}
        {role === "user" && (
          <textarea
            className="w-full mt-4 p-3 rounded-lg bg-white/80 border-2 border-purple-300 text-black placeholder-gray-700"
            placeholder="Your Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        )}

        {role === "admin" && (
          <div className="mt-4 space-y-3">
            <input
              type="text"
              className="w-full p-3 rounded-lg bg-white/80 border-2 border-purple-300 text-black placeholder-gray-700"
              placeholder="Shop Name"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
            />

            <input
              type="text"
              className="w-full p-3 rounded-lg bg-white/80 border-2 border-purple-300 text-black placeholder-gray-700"
              placeholder="Shop Address"
              value={shopAddress}
              onChange={(e) => setShopAddress(e.target.value)}
            />

            <h3 className="text-white font-semibold mt-4">Bank Details</h3>

            <input
              type="text"
              placeholder="Account Holder Name"
              className="w-full p-3 rounded-lg bg-white/80 border-2 border-purple-300"
              value={bankDetails.accountHolder}
              onChange={(e) =>
                setBankDetails({ ...bankDetails, accountHolder: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Account Number"
              className="w-full p-3 rounded-lg bg-white/80 border-2 border-purple-300"
              value={bankDetails.accountNumber}
              onChange={(e) =>
                setBankDetails({ ...bankDetails, accountNumber: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="IFSC Code"
              className="w-full p-3 rounded-lg bg-white/80 border-2 border-purple-300"
              value={bankDetails.ifsc}
              onChange={(e) =>
                setBankDetails({ ...bankDetails, ifsc: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Bank Name"
              className="w-full p-3 rounded-lg bg-white/80 border-2 border-purple-300"
              value={bankDetails.bankName}
              onChange={(e) =>
                setBankDetails({ ...bankDetails, bankName: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="UPI ID (optional)"
              className="w-full p-3 rounded-lg bg-white/80 border-2 border-purple-300"
              value={bankDetails.upiId}
              onChange={(e) =>
                setBankDetails({ ...bankDetails, upiId: e.target.value })
              }
            />
          </div>
        )}

        {/* Role Selection → moved to bottom */}
        <div className="mt-6 bg-white/40 p-3 rounded-xl border border-white/30">
          <p className="font-semibold text-white mb-1">Register as:</p>

          <div className="flex justify-between">
            <label className="text-white font-medium">
              <input
                type="radio"
                name="role"
                value="user"
                checked={role === "user"}
                onChange={(e) => setRole(e.target.value)}
                className="mr-2"
              />
              User
            </label>

            <label className="text-white font-medium">
              <input
                type="radio"
                name="role"
                value="admin"
                checked={role === "admin"}
                onChange={(e) => setRole(e.target.value)}
                className="mr-2"
              />
              Admin
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleRegister}
          disabled={loading}
          className={`w-full mt-6 p-3 rounded-xl text-white font-semibold shadow-lg transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-purple-700 hover:bg-purple-800"
          }`}
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </div>
    </div>
  );
}

export default Register;
