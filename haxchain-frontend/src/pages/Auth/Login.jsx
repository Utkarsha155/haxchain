import React, { useState } from "react"
import { loginUser } from "../../api/auth.api"
import { useAuth } from "../../context/AuthContext"
import { useNavigate } from "react-router-dom"
import main5 from "../../assets/main5.jpg"
import { Toaster, toast } from "react-hot-toast"

const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await loginUser({ email, password })
      login(res.data.user, res.data.token)
      toast.success("Login successful")
      setTimeout(() => navigate("/dashboard"), 800)
    } catch (err) {
      const msg = err.response?.data?.message || "Invalid credentials"
      setError(msg)
      toast.error(msg)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center relative" style={{ backgroundImage: `url(${main5})` }}>
      <Toaster position="top-right" />
      <div className="absolute inset-0 bg-black/75"></div>

      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10 px-6 sm:px-8">

        <div className="hidden md:flex flex-col justify-center text-white">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Welcome Back to <br /> HAXCHAIN
          </h1>
          <p className="text-cyber-muted mb-6 max-w-md">
            Login to access your secure digital evidence vault, audit trails, and case management dashboard.
          </p>
          <ul className="space-y-3 text-sm text-cyber-muted">
            <li>✔ Secure evidence access</li>
            <li>✔ Verified audit history</li>
            <li>✔ Role-based permissions</li>
            <li>✔ Court-grade integrity</li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto bg-cyber-card/90 border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-10 backdrop-blur shadow-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-white">Login</h2>

          {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email Address" className="w-full mb-4 px-4 py-3 bg-transparent border border-white/10 rounded-lg sm:rounded-xl outline-none text-white focus:border-cyber-primary transition" />

          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="w-full mb-6 px-4 py-3 bg-transparent border border-white/10 rounded-lg sm:rounded-xl outline-none text-white focus:border-cyber-primary transition" />

          <button className="w-full py-3 rounded-lg sm:rounded-full bg-cyber-primary text-cyber-bg font-semibold hover:shadow-[0_0_25px_rgba(14,165,233,0.6)] transition-all duration-300">
            Login
          </button>

          <p className="text-sm text-cyber-muted mt-6 text-center">
            Don’t have an account?{" "}
            <span onClick={() => navigate("/signup")} className="text-cyber-primary cursor-pointer hover:underline">
              Sign up
            </span>
          </p>
        </form>

      </div>
    </div>
  )
}

export default Login
