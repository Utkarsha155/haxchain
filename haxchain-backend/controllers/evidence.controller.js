import { handleUpload } from "../services/evidence.service.js"
import { verifyEvidenceIntegrity } from "../services/verification.service.js"
import { checkCaseAccess } from "../services/rbac.service.js"
import pool from "../config/db.js"
import { createAudit } from "../services/audit.service.js"

export const uploadEvidence = async (req, res) => {
  const { case_id } = req.body
  const file = req.file
  const user_id = req.user.user_id

  if (!file || !case_id) {
    return res.status(400).json({ message: "Missing file or case_id" })
  }

  try {
    const result = await handleUpload({
      case_id,
      file,
      user_id,
      ip: req.ip
    })

    return res.status(201).json({
      message: "Evidence uploaded successfully",
      data: result
    })
  } catch (err) {
    console.error("uploadEvidence error:", err)
    return res.status(500).json({ message: err.message })
  }
}

export const verifyEvidence = async (req, res) => {
  const { evidence_id } = req.params
  const user_id = req.user.user_id

  try {
    const result = await verifyEvidenceIntegrity({
      evidence_id,
      user_id,
      ip: req.ip
    })

    return res.status(200).json({
      message: result.status === "SAFE" ? "Evidence verified" : "Integrity issue detected",
      status: result.status
    })
  } catch (err) {
    return res.status(400).json({ message: err.message })
  }
}

export const getEvidencesByCase = async (req, res) => {
  const { caseId } = req.params
  const user_id = req.user.user_id

  try {
    const result = await pool.query(
      `SELECT evidence_id, file_name, file_type, uploaded_at, integrity_status
       FROM evidences
       WHERE case_id = $1
       ORDER BY uploaded_at DESC`,
      [caseId]
    )
    return res.json(result.rows)
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch evidences" })
  }
}

export const viewEvidence = async (req, res) => {
  const { evidence_id } = req.params
  const user_id = req.user.user_id

  try {
    const result = await pool.query(
      `SELECT case_id, cloud_url FROM evidences WHERE evidence_id = $1`,
      [evidence_id]
    )

    if (result.rowCount === 0) return res.status(404).json({ message: "Not found" })

    const { case_id, cloud_url } = result.rows[0]

    const allowed = await checkCaseAccess({ case_id, user_id, requiredRoles: ["viewer", "editor"] })
    if (!allowed) return res.status(403).json({ message: "Access denied" })

    await createAudit({
      case_id,
      evidence_id,
      user_id,
      action: "EVIDENCE_VIEWED",
      ip: req.ip
    })

    return res.json({ url: cloud_url })

  } catch (err) {
    return res.status(500).json({ message: err.message })
  }
}

export const downloadEvidence = async (req, res) => {
  const { evidence_id } = req.params
  const user_id = req.user.user_id

  try {
    const result = await pool.query(
      `SELECT case_id, cloud_url FROM evidences WHERE evidence_id = $1`,
      [evidence_id]
    )

    if (result.rowCount === 0) return res.status(404).json({ message: "Not found" })

    const { case_id, cloud_url } = result.rows[0]

    const allowed = await checkCaseAccess({ case_id, user_id, requiredRoles: ["viewer", "editor"] })
    if (!allowed) return res.status(403).json({ message: "Access denied" })

    const downloadUrl = cloud_url.replace("/upload/", "/upload/fl_attachment/")
    await createAudit({
      case_id,
      evidence_id,
      user_id,
      action: "EVIDENCE_DOWNLOADED",
      ip: req.ip
    })

    return res.json({ url: downloadUrl })
  } catch (err) {
    return res.status(500).json({ message: err.message })
  }
}