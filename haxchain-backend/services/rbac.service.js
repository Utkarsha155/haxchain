import pool from "../config/db.js"

export const checkCaseAccess = async ({
  case_id,
  user_id,
  requiredRoles = []
}) => {
  const ownerCheck = await pool.query(
    `SELECT 1 FROM cases 
     WHERE case_id = $1 AND created_by = $2`,
    [case_id, user_id]
  )

  if (ownerCheck.rowCount > 0) return true

  const collabCheck = await pool.query(
    `SELECT role FROM case_collaborators
     WHERE case_id = $1 AND user_id = $2`,
    [case_id, user_id]
  )

  if (collabCheck.rowCount === 0) return false

  const role = collabCheck.rows[0].role
  return requiredRoles.includes(role)
}
