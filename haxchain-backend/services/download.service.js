import pool from "../config/db.js"
import fs from "fs"
import { verifyEvidenceIntegrity } from "./verification.service.js"
import { createAudit } from "./audit.service.js"

export const secureDownloadEvidence = async ({
  evidence_id,
  user_id,
  ip
}) => {
  const result = await pool.query(
    `SELECT e.file_path, e.case_id
     FROM evidences e
     WHERE e.evidence_id = $1`,
    [evidence_id]
  )

  if (result.rowCount === 0) {
    throw new Error("Evidence not found")
  }

  const { file_path } = result.rows[0]

  const verifyResult = await verifyEvidenceIntegrity({
    evidence_id,
    user_id,
    ip
  })

  if (verifyResult.status !== "SAFE") {
    throw new Error("Evidence integrity compromised")
  }

  await createAudit({
    evidence_id,
    user_id,
    action: "DOWNLOAD",
    ip
  })

  return file_path
}
