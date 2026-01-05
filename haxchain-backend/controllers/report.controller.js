import pool from "../config/db.js"
import { generateAuditPDF } from "../services/pdf.service.js"
import { createAudit } from "../services/audit.service.js"

export const downloadAuditReport = async (req, res) => {
  const { case_id } = req.params
  const user_id = req.user.user_id

  try {
    const caseResult = await pool.query(
      `SELECT case_id, case_title, case_description
       FROM cases
       WHERE case_id = $1 AND created_by = $2`,
      [case_id, user_id]
    )

    if (caseResult.rowCount === 0) {
      return res.status(403).json({ message: "Access denied" })
    }

    const allAudits = await pool.query(
      `SELECT
          a.action,
          a.action_time,
          a.ip_address,
          u.full_name,
          a.evidence_id,
          e.file_name
       FROM audit_logs a
       JOIN users u ON a.user_id = u.user_id
       LEFT JOIN evidences e ON a.evidence_id = e.evidence_id
       WHERE a.case_id = $1
       ORDER BY a.action_time ASC`,
      [case_id]
    )

    const caseAudit = allAudits.rows.filter(log => !log.evidence_id)
    const evidenceAudit = allAudits.rows.filter(log => log.evidence_id)

    await createAudit({
      case_id,
      evidence_id: null,
      user_id,
      action: "CASE_AUDIT_REPORT_DOWNLOADED",
      ip: req.ip
    })

    res.setHeader("Content-Type", "application/pdf")
    res.setHeader("Content-Disposition", `attachment; filename=audit_${case_id}.pdf`)

    generateAuditPDF({
      caseData: caseResult.rows[0],
      caseAudit,
      evidenceAudit,
      res
    })

  } catch (err) {
    console.error("Audit report error:", err)
    res.status(500).json({ message: "Internal server error" })
  }
}