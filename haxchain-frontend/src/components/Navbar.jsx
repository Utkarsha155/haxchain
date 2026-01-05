import React, { useState } from "react"
import { NavLink, useLocation, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"

const Navbar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const handleSectionClick = (sectionId) => {
    setOpen(false)
    if (location.pathname !== "/") navigate(`/#${sectionId}`)
    else document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  const links = [
    { label: "Home", id: "home" },
    { label: "Features", id: "features" },
    { label: "Why Us", id: "why" },
    { label: "Workflow", id: "workflow" },
    { label: "Contact", id: "contact" }
  ]

  return (
    <>
      <nav className="glass-nav sticky top-0 z-50 px-6 py-3 font-cyber">
        <div className="max-w-7xl mx-auto flex justify-between items-center">

          <NavLink to="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 bg-cyber-primary rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(14,165,233,0.5)] group-hover:rotate-12 transition-transform duration-300">
              <span className="text-cyber-bg font-bold">H</span>
            </div>
            <h3 className="text-2xl font-bold text-white">HAX<span className="text-cyber-primary">CHAIN</span></h3>
          </NavLink>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {links.map(item => (
              <button key={item.id} onClick={() => handleSectionClick(item.id)} className="relative text-cyber-muted hover:text-white transition group">
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-cyber-primary transition-all group-hover:w-full"></span>
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <NavLink to="/login">
              <button className="px-6 py-2 rounded-md bg-cyber-primary text-cyber-bg font-medium transition active:scale-95">Login</button>
            </NavLink>
            <NavLink to="/signup">
              <button className="px-6 py-2 rounded-md border border-cyber-neon text-cyber-primary font-medium transition active:scale-95">Sign Up</button>
            </NavLink>
          </div>

          <button onClick={() => setOpen(true)} className="md:hidden text-white text-2xl">☰</button>

        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/60">
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.3 }} className="absolute right-0 top-0 h-full w-72 bg-cyber-bg p-6 space-y-6">
              
              <button onClick={() => setOpen(false)} className="text-white text-xl ml-auto block">✕</button>

              <div className="space-y-4">
                {links.map(item => (
                  <button key={item.id} onClick={() => handleSectionClick(item.id)} className="block text-left text-cyber-muted hover:text-white text-lg">
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="pt-6 border-t border-white/10 space-y-3">
                <NavLink to="/login" onClick={() => setOpen(false)} className="block w-full">
                  <button className="w-full px-4 py-2 bg-cyber-primary text-cyber-bg rounded-md">Login</button>
                </NavLink>
                <NavLink to="/signup" onClick={() => setOpen(false)} className="block w-full">
                  <button className="w-full px-4 py-2 border border-cyber-neon text-cyber-primary rounded-md">Sign Up</button>
                </NavLink>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
