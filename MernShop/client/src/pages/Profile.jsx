import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState("");

  // Fetch logged-in user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/auth/me`,
          { withCredentials: true }
        );
        if (res.data) {
          setUser(res.data);
          setFormData(res.data);
        }
      } catch (err) {
        console.error("Error fetching user:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  // Handle general fields
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Handle admin banking fields
  const handleBankChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      bankDetails: {
        ...prev.bankDetails,
        [e.target.name]: e.target.value,
      },
    }));
  };

  // Update profile
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/auth/update-profile`,
        formData,
        { withCredentials: true }
      );
      setSuccess("✅ Profile updated successfully!");
    } catch (err) {
      console.error("Update error:", err);
      setSuccess("❌ Failed to update profile");
    }
  };

  if (loading)
    return (
      <p className="text-center text-white mt-10 text-lg">Loading profile...</p>
    );
  if (!user)
    return (
      <p className="text-center text-white mt-10 text-lg">
        Please login first.
      </p>
    );

  return (
    <div
      className="min-h-screen fixed inset-0 w-full overflow-auto
      bg-gradient-to-br from-purple-600 via-pink-400 to-yellow-300
      p-0 m-0 pt-[90px]"
    >
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-white/20 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/40">

          <h2 className="text-3xl font-bold text-white text-center mb-6 drop-shadow">
            My Profile
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name */}
            <div>
              <label className="text-white font-semibold">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name || ""}
                onChange={handleChange}
                className="border p-3 rounded w-full mt-1 text-black"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-white font-semibold">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email || ""}
                onChange={handleChange}
                className="border p-3 rounded w-full mt-1 text-black"
              />
            </div>

            {/* USER FIELDS */}
            {user.role === "user" && (
              <div>
                <label className="text-white font-semibold">Address</label>
                <textarea
                  name="address"
                  value={formData.address || ""}
                  onChange={handleChange}
                  className="border p-3 rounded w-full mt-1 text-black"
                  rows="2"
                />
              </div>
            )}

            {/* ADMIN FIELDS */}
            {user.role === "admin" && (
              <>
                <div>
                  <label className="text-white font-semibold">Shop Name</label>
                  <input
                    type="text"
                    name="shopName"
                    value={formData.shopName || ""}
                    onChange={handleChange}
                    className="border p-3 rounded w-full mt-1 text-black"
                  />
                </div>

                <div>
                  <label className="text-white font-semibold">Shop Address</label>
                  <input
                    type="text"
                    name="shopAddress"
                    value={formData.shopAddress || ""}
                    onChange={handleChange}
                    className="border p-3 rounded w-full mt-1 text-black"
                  />
                </div>

                <h3 className="text-xl font-bold text-white mt-4 drop-shadow">
                  Banking Details
                </h3>

                <input
                  type="text"
                  name="accountHolder"
                  placeholder="Account Holder"
                  value={formData.bankDetails?.accountHolder || ""}
                  onChange={handleBankChange}
                  className="border p-3 rounded w-full text-black mt-1"
                />

                <input
                  type="text"
                  name="accountNumber"
                  placeholder="Account Number"
                  value={formData.bankDetails?.accountNumber || ""}
                  onChange={handleBankChange}
                  className="border p-3 rounded w-full text-black"
                />

                <input
                  type="text"
                  name="ifsc"
                  placeholder="IFSC Code"
                  value={formData.bankDetails?.ifsc || ""}
                  onChange={handleBankChange}
                  className="border p-3 rounded w-full text-black"
                />

                <input
                  type="text"
                  name="bankName"
                  placeholder="Bank Name"
                  value={formData.bankDetails?.bankName || ""}
                  onChange={handleBankChange}
                  className="border p-3 rounded w-full text-black"
                />

                <input
                  type="text"
                  name="upiId"
                  placeholder="UPI ID"
                  value={formData.bankDetails?.upiId || ""}
                  onChange={handleBankChange}
                  className="border p-3 rounded w-full text-black"
                />
              </>
            )}

            <button
              type="submit"
              className="w-full bg-purple-700 hover:bg-purple-800 text-white py-3 rounded-xl text-lg shadow-lg transition"
            >
              Update Profile
            </button>
          </form>

          {success && (
            <p className="text-center text-white mt-4 font-semibold drop-shadow">
              {success}
            </p>
          )}

        </div>
      </div>
    </div>
  );
}

export default Profile;
