import { useEffect, useState } from "react"
import { getMyCollaboratorCases } from "../api/collaborator.api"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"

const MyCollaborations = () => {
  const [cases, setCases] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    loadCases()
  }, [])

  const loadCases = async () => {
    const res = await getMyCollaboratorCases()
    setCases(res.data)
  }

  return (
    <div className="space-y-6">

      <h1 className="text-2xl sm:text-3xl font-bold">My Collaborations</h1>

      {cases.length === 0 && (
        <p className="text-cyber-muted">You are not a collaborator on any case.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cases.map(c => (
          <motion.div
            key={c.case_id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            whileHover={{ scale: 1.02 }}
            className="relative bg-cyber-card p-6 rounded-2xl border border-white/10 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/10 to-transparent opacity-30" />

            <h2 className="text-lg sm:text-xl font-semibold relative z-10">
              {c.case_title}
            </h2>

            <p className="text-xs sm:text-sm text-cyber-muted mt-1 relative z-10">
              Owner: {c.owner_name} ({c.owner_email})
            </p>

            <p className="text-sm mt-3 line-clamp-3 relative z-10">
              {c.case_description || "No description"}
            </p>

            <div className="flex items-center gap-3 mt-5 relative z-10">
              <span className={`text-xs px-3 py-1 rounded-full ${c.collaborator_role === "editor" ? "bg-green-500/20 text-green-400" : "bg-blue-500/20 text-blue-400"}`}>
                {c.collaborator_role}
              </span>

              <button onClick={() => navigate(`/cases/${c.case_id}`)} className="ml-auto text-sm underline text-cyber-primary">
                Open Case →
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default MyCollaborations
