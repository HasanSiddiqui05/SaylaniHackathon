import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import axios from "axios"

const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({ name: "", email: "", password: "" })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")

    try {
      if (isLogin) {
        // 🔹 Login request
        const res = await axios.post("http://localhost:3000/api/auth/login", {
          email: formData.email,
          password: formData.password,
        })
        setMessage(`✅ ${res.data.message}`)
        console.log("User:", res.data.user)
      } else {
        // 🔹 Signup request
        const res = await axios.post("http://localhost:3000/api/auth/register", {
          name: formData.name,
          email: formData.email,
          password: formData.password,
        })
        setMessage(`✅ ${res.data.message}`)
        console.log("User:", res.data.user)
        setIsLogin(true) // Switch to login after signup
      }
    } catch (err) {
      console.error("❌ Auth Error:", err)
      setMessage(err.response?.data?.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <AnimatePresence mode="wait">
        {isLogin ? (
          <motion.div
            key="login"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.4 }}
            className="bg-white p-8 rounded-2xl shadow-lg w-80 text-center"
          >
            <h2 className="text-2xl font-semibold mb-4">Login</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={loading}
                className="w-full bg-blue-500 text-white py-2 rounded-lg"
              >
                {loading ? "Logging in..." : "Login"}
              </motion.button>
            </form>

            {message && (
              <p className="mt-3 text-sm text-gray-700">{message}</p>
            )}

            <p className="mt-4 text-sm">
              Don’t have an account?{" "}
              <button
                onClick={() => setIsLogin(false)}
                className="text-blue-500 underline"
              >
                Sign up
              </button>
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="signup"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.4 }}
            className="bg-white p-8 rounded-2xl shadow-lg w-80 text-center"
          >
            <h2 className="text-2xl font-semibold mb-4">Sign Up</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={loading}
                className="w-full bg-green-500 text-white py-2 rounded-lg"
              >
                {loading ? "Creating..." : "Sign Up"}
              </motion.button>
            </form>

            {message && (
              <p className="mt-3 text-sm text-gray-700">{message}</p>
            )}

            <p className="mt-4 text-sm">
              Already have an account?{" "}
              <button
                onClick={() => setIsLogin(true)}
                className="text-green-500 underline"
              >
                Login
              </button>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default AuthForm
