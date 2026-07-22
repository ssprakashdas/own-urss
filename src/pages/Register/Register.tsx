import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { registerUser } from "../../services/authService";
import { createUserProfile } from "../../services/userService";

export default function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"owner" | "driver">("owner");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    try {
      setLoading(true);

      const userCredential = await registerUser(email, password);

      await createUserProfile(
        userCredential.user.uid,
        fullName,
        email,
        role
      );

      alert("Account created successfully!");

      if (role === "owner") {
        navigate("/owner");
      } else {
        navigate("/driver");
      }
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">

        <h1 className="mb-6 text-center text-3xl font-bold text-blue-700">
          Register
        </h1>

        <input
          className="mb-4 w-full rounded-lg border p-3"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          className="mb-4 w-full rounded-lg border p-3"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="mb-4 w-full rounded-lg border p-3"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="mb-6">
          <p className="mb-2 font-semibold">Register As</p>

          <label className="mr-6">
            <input
              type="radio"
              value="owner"
              checked={role === "owner"}
              onChange={() => setRole("owner")}
            />{" "}
            Owner
          </label>

          <label>
            <input
              type="radio"
              value="driver"
              checked={role === "driver"}
              onChange={() => setRole("driver")}
            />{" "}
            Driver
          </label>
        </div>

        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full rounded-lg bg-green-600 py-3 text-white hover:bg-green-700 disabled:opacity-60"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

      </div>
    </div>
  );
}