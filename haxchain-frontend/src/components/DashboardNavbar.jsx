import { NavLink, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { toast } from "react-hot-toast"

const DashboardNavbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate("/")
    setOpen(false)
    setConfirmOpen(false)
    toast.success("Logged out successfully")
  }

  const navItems = (
    <>
      <NavLink to="/dashboard" className="nav-link">Dashboard</NavLink>
      <NavLink to="/my-collaborations" className="nav-link">My Collaborations</NavLink>
      <NavLink to="/profile" className="nav-link">Profile</NavLink>
    </>
  )

  return (
    <>
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-cyber-bg/70 border-b border-white/10">
        <div className="flex justify-between items-center px-4 sm:px-6 lg:px-10 py-4">

          <div onClick={() => navigate("/dashboard")} className="flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 bg-cyber-primary rounded-lg flex items-center justify-center shadow-[0_0_18px_rgba(14,165,233,0.6)] group-hover:rotate-12 transition-transform duration-300">
              <span className="text-cyber-bg font-bold">H</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              HAX<span className="text-cyber-primary">CHAIN</span>
            </h3>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-6">{navItems}</div>
            <span className="text-sm text-cyber-muted">{user?.email}</span>
            <button
              onClick={() => setConfirmOpen(true)}
              className="px-4 py-2 border border-cyber-neon rounded-full hover:bg-cyber-primary hover:text-cyber-bg transition"
            >
              Logout
            </button>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="lg:hidden w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center hover:border-cyber-primary transition"
          >
            <div className="space-y-1">
              <span className="block w-5 h-0.5 bg-white" />
              <span className="block w-5 h-0.5 bg-white" />
              <span className="block w-5 h-0.5 bg-white" />
            </div>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 bg-black/60 z-40" />

            <motion.aside initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 200, damping: 25 }} className="fixed top-0 right-0 w-72 h-full bg-cyber-bg z-50 border-l border-white/10 p-6 flex flex-col">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-xl font-bold">HAX<span className="text-cyber-primary">CHAIN</span></h3>
                <button onClick={() => setOpen(false)} className="text-xl text-cyber-muted hover:text-white">✕</button>
              </div>

              <div className="flex flex-col gap-6 text-lg">{navItems}</div>

              <div className="mt-auto pt-6 border-t border-white/10">
                <p className="text-xs text-cyber-muted mb-4">{user?.email}</p>
                <button
                  onClick={() => setConfirmOpen(true)}
                  className="w-full py-2 rounded-full border border-cyber-neon hover:bg-cyber-primary hover:text-cyber-bg transition"
                >
                  Logout
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {confirmOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[999] bg-black/70 flex items-center justify-center">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} transition={{ type: "spring", stiffness: 200, damping: 20 }} className="bg-cyber-bg border border-white/10 rounded-xl p-6 w-[320px] space-y-4">
              <p className="text-sm text-white font-medium">Are you sure you want to logout?</p>
              <div className="flex justify-end gap-3">
                <button onClick={() => setConfirmOpen(false)} className="px-3 py-1 text-sm rounded border border-white/20 text-white hover:bg-white/10 transition">No</button>
                <button onClick={handleLogout} className="px-3 py-1 text-sm rounded bg-cyber-primary text-cyber-bg font-semibold hover:opacity-90 transition">Yes</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default DashboardNavbar
