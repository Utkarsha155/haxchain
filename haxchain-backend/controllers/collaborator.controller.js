import pool from "../config/db.js"

export const addCollaborator = async (req, res) => {
  const { case_id, email, role } = req.body
  const owner_id = req.user.user_id

  if (!case_id || !email || !role) {
    return res.status(400).json({ message: "Missing required fields" })
  }

  if (!["viewer", "editor"].includes(role)) {
    return res.status(400).json({ message: "Invalid role" })
  }

  try {
    const ownerCheck = await pool.query(
      `SELECT 1 FROM cases WHERE case_id = $1 AND created_by = $2`,
      [case_id, owner_id]
    )

    if (ownerCheck.rowCount === 0) {
      return res.status(403).json({ message: "Only owner can add collaborators" })
    }

    const userRes = await pool.query(
      `SELECT user_id FROM users WHERE email = $1`,
      [email]
    )

    if (userRes.rowCount === 0) {
      return res.status(404).json({ message: "User not found" })
    }

    const collaborator_id = userRes.rows[0].user_id

    await pool.query(
      `INSERT INTO case_collaborators (case_id, user_id, role)
       VALUES ($1,$2,$3)
       ON CONFLICT DO NOTHING`,
      [case_id, collaborator_id, role]
    )

    return res.json({ message: "Collaborator added successfully" })

  } catch (err) {
    console.error("Add collaborator error:", err.message)
    return res.status(500).json({ message: "Internal server error" })
  }
}

export const removeCollaborator = async (req, res) => {
  const { case_id, user_id } = req.body
  const owner_id = req.user.user_id

  try {
    const ownerCheck = await pool.query(
      `SELECT 1 FROM cases WHERE case_id = $1 AND created_by = $2`,
      [case_id, owner_id]
    )

    if (ownerCheck.rowCount === 0) {
      return res.status(403).json({ message: "Only owner can remove collaborators" })
    }

    await pool.query(
      `DELETE FROM case_collaborators
       WHERE case_id = $1 AND user_id = $2`,
      [case_id, user_id]
    )

    return res.json({ message: "Collaborator removed" })

  } catch (err) {
    console.error("Remove collaborator error:", err.message)
    return res.status(500).json({ message: "Internal server error" })
  }
}

export const getCollaborators = async (req, res) => {
  const { caseId } = req.params
  const user_id = req.user.user_id

  try {
    const allowed = await pool.query(
      `SELECT 1 FROM cases WHERE case_id = $1 AND created_by = $2
       UNION
       SELECT 1 FROM case_collaborators WHERE case_id = $1 AND user_id = $2`,
      [caseId, user_id]
    )

    if (allowed.rowCount === 0) {
      return res.status(403).json({ message: "Access denied" })
    }

    const result = await pool.query(
      `SELECT u.user_id, u.full_name, u.email, c.role
       FROM case_collaborators c
       JOIN users u ON u.user_id = c.user_id
       WHERE c.case_id = $1`,
      [caseId]
    )

    return res.json(result.rows)

  } catch (err) {
    console.error("Get collaborators error:", err.message)
    return res.status(500).json({ message: "Internal server error" })
  }
}


export const getMyCollaboratorCases = async (req, res) => {
  const user_id = req.user.user_id

  try {
    const result = await pool.query(
      `SELECT
        c.case_id,
        c.case_title,
        c.case_description,
        c.created_at,
        cc.role AS collaborator_role,
        u.full_name AS owner_name,
        u.email AS owner_email
      FROM case_collaborators cc
      JOIN cases c ON cc.case_id = c.case_id
      JOIN users u ON c.created_by = u.user_id
      WHERE cc.user_id = $1
      ORDER BY c.created_at DESC`,
      [user_id]
    )

    return res.json(result.rows)

  } catch (err) {
    console.error("getMyCollaboratorCases error:", err.message)
    return res.status(500).json({ message: "Failed to fetch collaborator cases" })
  }
}

