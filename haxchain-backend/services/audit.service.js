import pool from "../config/db.js"
import { v4 as uuidv4 } from "uuid"

export const createAudit = async ({
  case_id,
  evidence_id,
  user_id,
  action,
  ip
}) => {
  await pool.query(
    `INSERT INTO audit_logs 
     (audit_id, case_id, evidence_id, user_id, action, ip_address)
     VALUES ($1,$2,$3,$4,$5,$6)`,
    [uuidv4(), case_id || null, evidence_id || null, user_id, action, ip]
  )
}