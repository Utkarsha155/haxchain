import pool from "../config/db.js"

export const getCaseAuditTimeline = async (req, res) => {
  const { case_id } = req.params
  const user_id = req.user.user_id

  try {
    const result = await pool.query(
      `SELECT
        a.action,
        a.action_time,
        a.ip_address,
        u.full_name,
        a.evidence_id
      FROM audit_logs a
      JOIN users u ON a.user_id = u.user_id
      WHERE a.case_id = $1             
      ORDER BY a.action_time DESC`,
      [case_id]
    )

    return res.json({
      case_id,
      timeline: result.rows
    })
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" })
  }
}

export const getEvidenceAuditTimeline = async (req, res) => {
  const { evidence_id } = req.params

  try {
    const result = await pool.query(
      `SELECT 
        a.action,
        a.action_time,
        a.ip_address,
        u.full_name
      FROM audit_logs a
      JOIN users u ON a.user_id = u.user_id
      WHERE a.evidence_id = $1
      ORDER BY a.action_time DESC`,
      [evidence_id]
    )

    return res.json({
      evidence_id,
      total_events: result.rowCount,
      timeline: result.rows
    })

  } catch (err) {
    console.error("Evidence audit error:", err.message)
    return res.status(500).json({ message: "Internal server error" })
  }
}
