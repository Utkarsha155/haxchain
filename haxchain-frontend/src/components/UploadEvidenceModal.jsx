import { useState, useEffect } from "react"
import { uploadEvidence } from "../api/evidence.api"
import { motion } from "framer-motion"
import { toast } from "react-hot-toast"
import { UploadCloud, FileImage, FileText } from "lucide-react"

const UploadEvidenceModal = ({ caseId, onClose, onSuccess }) => {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!file) {
      setPreview(null)
      return
    }

    if (file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file)
      setPreview(url)
      return () => URL.revokeObjectURL(url)
    }
  }, [file])

  const handleUpload = async (e) => {
    e.preventDefault()

    if (!file) {
      toast.error("Please select a file")
      return
    }

    const formData = new FormData()
    formData.append("file", file)
    formData.append("case_id", caseId)

    try {
      setLoading(true)
      toast.loading("Uploading evidence...", { id: "upload" })

      await uploadEvidence(formData)

      toast.success("Evidence uploaded successfully", { id: "upload" })
      onSuccess()
      onClose()
    } catch {
      toast.error("Upload failed", { id: "upload" })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <motion.form
        onSubmit={handleUpload}
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="relative bg-cyber-card border border-white/10 rounded-2xl p-6 sm:p-8 w-full max-w-md"
      >
        <h3 className="text-xl font-semibold mb-6">Upload Evidence</h3>

        <label className="flex flex-col items-center justify-center gap-3 border border-dashed border-white/20 rounded-xl p-6 mb-6 cursor-pointer hover:border-cyber-primary transition">
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="hidden"
          />

          {!file && (
            <>
              <UploadCloud size={36} className="text-cyber-primary" />
              <p className="text-sm text-cyber-muted">
                Click to select evidence file
              </p>
            </>
          )}

          {file && (
            <>
              {preview ? (
                <img
                  src={preview}
                  alt="preview"
                  className="max-h-32 rounded-lg object-cover"
                />
              ) : file.type.includes("pdf") ? (
                <FileText size={36} className="text-cyber-primary" />
              ) : (
                <FileImage size={36} className="text-cyber-primary" />
              )}

              <p className="text-xs text-cyber-muted truncate max-w-full">
                {file.name}
              </p>
            </>
          )}
        </label>

        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={onClose}
            className="text-cyber-muted hover:text-white"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 rounded-full bg-cyber-primary text-cyber-bg font-bold hover:shadow-[0_0_20px_rgba(14,165,233,0.6)]"
          >
            {loading ? "Uploading..." : "Upload"}
          </button>
        </div>
      </motion.form>
    </div>
  )
}

export default UploadEvidenceModal
