import React, { useState } from "react"
import { signupUser } from "../../api/auth.api"
import { useNavigate } from "react-router-dom"
import main5 from "../../assets/main5.jpg"
import { Toaster, toast } from "react-hot-toast"

const Signup = () => {
  const [form, setForm] = useState({ full_name: "", email: "", phone: "", address: "", organization: "", password: "" })
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await signupUser(form)
      toast.success("Account created successfully")
      setTimeout(() => navigate("/login"), 1200)
    } catch (err) {
      const msg = err.response?.data?.message || "Signup failed"
      setError(msg)
      toast.error(msg)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center relative" style={{ backgroundImage: `url(${main5})` }}>
      <Toaster position="top-right" />
      <div className="absolute inset-0 bg-black/75"></div>

      <div className="relative z-10 w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-10 px-6 sm:px-8">

        <div className="hidden md:flex flex-col justify-center text-white">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Secure Digital Evidence <br /> Starts Here
          </h1>
          <p className="text-cyber-muted mb-6 max-w-md">
            Create your HAXCHAIN account to securely manage, audit, and preserve digital evidence with cryptographic integrity.
          </p>
          <ul className="space-y-3 text-sm text-cyber-muted">
            <li>✔ Tamper-proof evidence storage</li>
            <li>✔ Immutable audit trails</li>
            <li>✔ Court-ready verification</li>
            <li>✔ Trusted by security teams</li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto bg-cyber-card/90 border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-10 backdrop-blur shadow-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-white">Create Account</h2>

          {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

          <input name="full_name" onChange={handleChange} placeholder="Full Name" className="w-full mb-3 px-4 py-3 bg-transparent border border-white/10 rounded-lg sm:rounded-xl outline-none text-white focus:border-cyber-primary transition" />
          <input name="email" onChange={handleChange} placeholder="Email Address" className="w-full mb-3 px-4 py-3 bg-transparent border border-white/10 rounded-lg sm:rounded-xl outline-none text-white focus:border-cyber-primary transition" />
          <input name="phone" onChange={handleChange} placeholder="Phone Number" className="w-full mb-3 px-4 py-3 bg-transparent border border-white/10 rounded-lg sm:rounded-xl outline-none text-white focus:border-cyber-primary transition" />
          <input name="address" onChange={handleChange} placeholder="Address" className="w-full mb-3 px-4 py-3 bg-transparent border border-white/10 rounded-lg sm:rounded-xl outline-none text-white focus:border-cyber-primary transition" />
          <input name="organization" onChange={handleChange} placeholder="Organization" className="w-full mb-3 px-4 py-3 bg-transparent border border-white/10 rounded-lg sm:rounded-xl outline-none text-white focus:border-cyber-primary transition" />
          <input name="password" type="password" onChange={handleChange} placeholder="Password" className="w-full mb-6 px-4 py-3 bg-transparent border border-white/10 rounded-lg sm:rounded-xl outline-none text-white focus:border-cyber-primary transition" />

          <button className="w-full py-3 rounded-lg sm:rounded-full bg-cyber-primary text-cyber-bg font-semibold hover:shadow-[0_0_25px_rgba(14,165,233,0.6)] transition-all duration-300">
            Create Account
          </button>

          <p className="text-sm text-cyber-muted mt-6 text-center">
            Already have an account?{" "}
            <span onClick={() => navigate("/login")} className="text-cyber-primary cursor-pointer hover:underline">
              Login
            </span>
          </p>
        </form>

      </div>
    </div>
  )
}

export default Signup
