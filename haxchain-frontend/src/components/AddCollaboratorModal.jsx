import { useState } from "react"
import { addCollaborator } from "../api/collaborator.api"
import { motion } from "framer-motion"
import { toast } from "react-hot-toast"

const AddCollaboratorModal = ({ caseId, onClose }) => {
  const [email, setEmail] = useState("")
  const [role, setRole] = useState("viewer")
  const [error, setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await addCollaborator({ case_id: caseId, email, role })
      toast.success("Collaborator added successfully")
      onClose()
    } catch (err) {
      const msg = err.response?.data?.message || "Failed"
      setError(msg)
      toast.error(msg)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 22 }}
        className="relative bg-cyber-card border border-white/10 rounded-2xl p-6 sm:p-8 w-full max-w-md overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/15 to-transparent opacity-40 pointer-events-none" />

        <h3 className="text-xl sm:text-2xl font-semibold mb-6 relative z-10">
          Add Collaborator
        </h3>

        {error && (
          <p className="text-red-400 text-sm mb-4 relative z-10">
            {error}
          </p>
        )}

        <input
          placeholder="User Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-3 bg-transparent border border-white/10 rounded-xl outline-none text-white focus:border-cyber-primary transition relative z-10"
        />

        <div className="mb-6 relative z-10">
          <label className="block text-xs text-cyber-muted mb-1">
            Role
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-4 py-3 bg-transparent border border-white/10 rounded-xl outline-none text-white focus:border-cyber-primary"
          >
            <option className="bg-cyber-bg" value="viewer">Viewer</option>
            <option className="bg-cyber-bg" value="editor">Editor</option>
          </select>
        </div>

        <div className="flex justify-end gap-4 relative z-10">
          <button
            type="button"
            onClick={onClose}
            className="text-cyber-muted hover:text-white transition"
          >
            Cancel
          </button>

          <button
            className="px-6 py-2 rounded-full bg-cyber-primary text-cyber-bg font-bold hover:shadow-[0_0_20px_rgba(14,165,233,0.6)] transition"
          >
            Add
          </button>
        </div>
      </motion.form>
    </div>
  )
}

export default AddCollaboratorModal
