import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { motion } from "framer-motion"
import { toast } from "react-hot-toast"
import { viewEvidence, getCaseEvidences, verifyEvidence } from "../../api/evidence.api"
import { getCaseById } from "../../api/case.api"
import { getCaseAuditTimeline, getEvidenceAuditTimeline, downloadAuditReport } from "../../api/audit.api"
import UploadEvidenceModal from "../../components/UploadEvidenceModal"
import AddCollaboratorModal from "../../components/AddCollaboratorModal"
import { auditLabels } from "../../utils/auditLabels"
import { getCollaborators, removeCollaborator } from "../../api/collaborator.api"
import { useAuth } from "../../context/AuthContext"

const CaseDetails = () => {
  const { id } = useParams()
  const { user } = useAuth()

  const [caseData, setCaseData] = useState(null)
  const [evidences, setEvidences] = useState([])
  const [caseAudit, setCaseAudit] = useState([])
  const [evidenceAudit, setEvidenceAudit] = useState(null)
  const [showUpload, setShowUpload] = useState(false)
  const [showCaseAudit, setShowCaseAudit] = useState(false)
  const [showCollab, setShowCollab] = useState(false)
  const [collaborators, setCollaborators] = useState([])

  const loadAll = async () => {
    const caseRes = await getCaseById(id)
    const evRes = await getCaseEvidences(id)
    const auditRes = await getCaseAuditTimeline(id)
    const collabRes = await getCollaborators(id)
    setCaseData(caseRes.data)
    setEvidences(evRes.data)
    setCaseAudit(auditRes.data.timeline)
    setCollaborators(collabRes.data)
  }

  useEffect(() => {
    loadAll()
  }, [id])

  const handleVerify = async (evidenceId) => {
    await verifyEvidence(evidenceId)
    loadAll()
  }

  const handleEvidenceAudit = async (evidenceId) => {
    const res = await getEvidenceAuditTimeline(evidenceId)
    setEvidenceAudit(res.data)
  }

  const handleDownloadAudit = async () => {
    try {
      toast.loading("Preparing audit report...", { id: "audit" })
      const res = await downloadAuditReport(id)
      const blob = new Blob([res.data], { type: "application/pdf" })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `audit_${id}.pdf`
      document.body.appendChild(a)
      a.click()
      a.remove()
      window.URL.revokeObjectURL(url)
      toast.success("Audit report downloaded", { id: "audit" })
    } catch {
      toast.error("Failed to download audit report", { id: "audit" })
    }
  }

  const handleViewEvidence = async (evidenceId) => {
    const res = await viewEvidence(evidenceId)
    const link = document.createElement("a")
    link.href = res.data.url
    link.target = "_blank"
    link.rel = "noopener noreferrer"
    link.click()
  }

  const handleRemoveCollaborator = async (userId) => {
    await removeCollaborator({ case_id: id, user_id: userId })
    loadAll()
  }

  if (!caseData) return null

  const isOwner = caseData.created_by === user?.user_id
  const myRole = !isOwner ? collaborators.find(c => c.user_id === user?.user_id)?.role : null
  const isEditor = myRole === "editor"
  const canUpload = isOwner || isEditor
  const canVerify = isOwner || isEditor
  const canDownloadAudit = isOwner
  const canManageCollaborators = isOwner

  const statusColor = { SAFE: "text-green-400", TAMPERED: "text-red-500", MISSING: "text-orange-400" }

  return (
    <div className="space-y-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col lg:flex-row lg:justify-between gap-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">{caseData.case_title}</h2>
          <div className="flex gap-2 mt-2 flex-wrap">
            {isOwner && <span className="px-3 py-1 text-xs rounded-full bg-purple-500/20 text-purple-400">Owner</span>}
            {!isOwner && myRole && <span className={`px-3 py-1 text-xs rounded-full ${myRole === "editor" ? "bg-green-500/20 text-green-400" : "bg-blue-500/20 text-blue-400"}`}>{myRole}</span>}
          </div>
          <p className="text-xs sm:text-sm text-cyber-muted mt-1">Created on {new Date(caseData.created_at).toLocaleString()}</p>
        </div>
      </motion.div>

      <div className="flex flex-wrap gap-3">
        {canUpload && <motion.button onClick={() => setShowUpload(true)} whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.15 }} className="px-6 py-2 text-sm bg-cyber-primary text-cyber-bg font-medium rounded-md hover:opacity-90">Upload Evidence</motion.button>}
        {canDownloadAudit && <motion.button onClick={handleDownloadAudit} whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.15 }} className="px-6 py-2 text-sm bg-transparent border border-cyber-neon text-cyber-primary font-medium rounded-md hover:bg-cyber-primary/10">Download Audit</motion.button>}
        {canManageCollaborators && <motion.button onClick={() => setShowCollab(true)} whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.15 }} className="px-6 py-2 text-sm bg-transparent border border-cyber-neon text-cyber-primary font-medium rounded-md hover:bg-cyber-primary/10">Add Collaborator</motion.button>}
      </div>

      <div className="bg-cyber-card p-6 rounded-2xl border border-white/10">{caseData.case_description || "No description provided."}</div>

      <div className="bg-cyber-card p-6 rounded-2xl border border-white/10">
        <h3 className="text-lg font-semibold mb-4">Collaborators</h3>
        {collaborators.length === 0 && <p className="text-sm text-cyber-muted">No collaborators added</p>}
        <div className="space-y-3">
          {collaborators.map(c => (
            <div key={c.user_id} className="flex justify-between items-center border-b border-white/10 pb-2">
              <div>
                <p className="font-medium">{c.full_name}</p>
                <p className="text-xs text-cyber-muted">{c.email}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-3 py-1 rounded-full ${c.role === "editor" ? "bg-green-500/20 text-green-400" : "bg-blue-500/20 text-blue-400"}`}>{c.role}</span>
                {isOwner && <button onClick={() => handleRemoveCollaborator(c.user_id)} className="text-xs text-red-400 underline">Remove</button>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Evidences</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {evidences.map(ev => (
            <motion.div key={ev.evidence_id} whileHover={{ scale: 1.04 }} className="bg-cyber-card p-4 rounded-xl border border-white/10">
              <p className="font-medium truncate">{ev.file_name}</p>
              <p className="text-xs text-cyber-muted">{ev.file_type}</p>
              <p className="text-xs text-cyber-muted">{new Date(ev.uploaded_at).toLocaleString()}</p>
              <p className={`text-xs mt-2 font-semibold ${statusColor[ev.integrity_status]}`}>Integrity: {ev.integrity_status}</p>
              <div className="flex gap-2 mt-3 flex-wrap">
                {canVerify && <button onClick={() => handleVerify(ev.evidence_id)} className="text-xs px-3 py-1 rounded-full bg-yellow-400 text-black">Verify</button>}
                <button onClick={() => handleEvidenceAudit(ev.evidence_id)} className="text-xs underline text-cyber-primary">Audit</button>
                <button onClick={() => handleViewEvidence(ev.evidence_id)} className="text-xs px-3 py-1 rounded-full bg-blue-500 text-white">View</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {evidenceAudit && (
        <div className="bg-cyber-card p-6 rounded-2xl border border-white/10">
          <h3 className="text-xl font-semibold mb-4">Evidence Audit Timeline</h3>
          <div className="space-y-3">
            {evidenceAudit.timeline.map((log, i) => (
              <div key={i} className="border-b border-white/10 pb-2">
                <p className="font-medium">{auditLabels[log.action] || log.action}</p>
                <p className="text-sm text-cyber-muted">{log.full_name} • {new Date(log.action_time).toLocaleString()}</p>
                <p className="text-xs text-cyber-muted">IP: {log.ip_address}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <button onClick={() => setShowCaseAudit(!showCaseAudit)} className="text-cyber-primary underline">{showCaseAudit ? "Hide Case Audit Timeline" : "View Case Audit Timeline"}</button>
        {showCaseAudit && (
          <div className="bg-cyber-card p-6 rounded-2xl border border-white/10 mt-4">
            <div className="space-y-3">
              {caseAudit.map((log, i) => (
                <div key={i} className="border-b border-white/10 pb-2">
                  <p className="font-medium">{auditLabels[log.action] || log.action}</p>
                  <p className="text-sm text-cyber-muted">{log.full_name} • {new Date(log.action_time).toLocaleString()}</p>
                  <p className="text-xs text-cyber-muted">IP: {log.ip_address}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {showUpload && <UploadEvidenceModal caseId={id} onClose={() => setShowUpload(false)} onSuccess={loadAll} />}
      {isOwner && showCollab && <AddCollaboratorModal caseId={id} onClose={() => setShowCollab(false)} />}
    </div>
  )
}

export default CaseDetails
