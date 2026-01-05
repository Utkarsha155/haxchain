import { useState } from "react"
import { createCase } from "../api/case.api"
import { motion } from "framer-motion"
import { toast } from "react-hot-toast"

const CreateCaseModal = ({ onClose, onSuccess }) => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title) {
      setError("Case title is required")
      return
    }

    try {
      setLoading(true)

      await createCase({
        case_title: title,
        case_description: description
      })

      toast.success("Case created successfully")

      await onSuccess()     
      onClose()

    } catch (err) {
      setError("Failed to create case")
      toast.error("Failed to create case")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="relative bg-cyber-card border border-white/10 rounded-2xl p-6 sm:p-8 w-full max-w-md"
      >
        <h3 className="text-xl sm:text-2xl font-semibold mb-6">Create New Case</h3>

        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Case Title"
          className="w-full mb-4 px-4 py-3 bg-transparent border border-white/10 rounded-xl outline-none text-white" />

        <textarea value={description} onChange={(e) => setDescription(e.target.value)}
          placeholder="Case Description (optional)" rows={4}
          className="w-full mb-6 px-4 py-3 bg-transparent border border-white/10 rounded-xl outline-none text-white resize-none" />

        <div className="flex justify-end gap-4">
          <button type="button" onClick={onClose} className="text-cyber-muted hover:text-white">
            Cancel
          </button>
          <button type="submit" disabled={loading}
            className="px-6 py-2 rounded-full bg-cyber-primary text-cyber-bg font-bold">
            {loading ? "Creating..." : "Create Case"}
          </button>
        </div>
      </motion.form>
    </div>
  )
}

export default CreateCaseModal
