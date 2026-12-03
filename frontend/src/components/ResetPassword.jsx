
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState(location.state?.email || "");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/reset-password",
        { email, otp, newPassword }
      );

      alert(response.data.message || "Password reset successful!");
      navigate("/login");

    } catch (err) {
      setError(
        err.response?.data?.message || "Password reset failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#071510] px-4">
      <div className="w-full max-w-md rounded-2xl border border-green-900 bg-[#10251b] p-8 shadow-xl">

        <h1 className="text-3xl font-bold text-white text-center">
          Reset Password
        </h1>

        <p className="text-gray-400 text-center mt-3 mb-8">
          Enter your OTP and create a new password.
        </p>

        <form onSubmit={handleReset} className="space-y-5">
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-lg bg-[#071510] border border-green-900 p-3 text-white outline-none"
          />

          <input
            type="text"
            placeholder="6-digit OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
            maxLength={6}
            className="w-full rounded-lg bg-[#071510] border border-green-900 p-3 text-white outline-none"
          />

          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            className="w-full rounded-lg bg-[#071510] border border-green-900 p-3 text-white outline-none"
          />

          {error && (
            <p className="text-red-400 text-sm">{error}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-green-500 py-3 font-semibold text-black hover:bg-green-400 transition"
          >
            Reset Password
          </button>
        </form>

        <p className="text-gray-400 text-center mt-6">
          Back to{" "}
          <Link to="/login" className="text-green-400 hover:underline">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default ResetPassword;
