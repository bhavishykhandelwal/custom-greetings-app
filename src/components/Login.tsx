import { useState } from "react";
import { loginWithEmail, loginWithGoogle } from "../lib/auth";
import { useAuthStore } from "../store/authStore";

export default function Login() {
  const { login } = useAuthStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailLogin = async () => {
    try {
      setLoading(true);
      await loginWithEmail(email, password);
      login();
    } catch {
      alert("Invalid email/password (use test@test.com / 1234)");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      await loginWithGoogle();
      login();
    } catch {
      alert("Google login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = () => {
    login();
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md w-80 space-y-4">
        <h2 className="text-lg font-semibold text-center">
          Login to Continue
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleEmailLogin}
          className="w-full bg-black text-white py-2 rounded"
        >
          {loading ? "Loading..." : "Login with Email"}
        </button>

        <button
          onClick={handleGoogleLogin}
          className="w-full border py-2 rounded"
        >
          Continue with Google
        </button>

        <button
          onClick={handleGuest}
          className="w-full text-sm text-gray-500"
        >
          Continue as Guest
        </button>
      </div>
    </div>
  );
}