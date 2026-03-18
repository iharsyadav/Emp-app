import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-900">
      
      <div className="w-full max-w-md bg-zinc-800 rounded-2xl shadow-lg p-8">

        <h2 className="text-3xl font-bold text-center text-emerald-500 mb-6">
          Employee Login
        </h2>

        <form className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm text-zinc-300 mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-lg bg-zinc-700 text-white outline-none focus:ring-2 focus:ring-amber-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-zinc-300 mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 rounded-lg bg-zinc-700 text-white outline-none focus:ring-2 focus:ring-amber-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between text-sm text-zinc-400">
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#" className="text-amber-400 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Button */}
          <button
            className="w-full bg-emerald-500 text-black font-semibold py-2 rounded-lg hover:bg-amber-300 transition"
          >
            Login
          </button>

        </form>

      </div>

    </div>
  );
};

export default Login;