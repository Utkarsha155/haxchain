import pool from "../config/db.js"
import crypto from "crypto"
import axios from "axios"
import { createAudit } from "./audit.service.js"

export const verifyEvidenceIntegrity = async ({
  evidence_id,
  user_id,
  ip
}) => {
  const result = await pool.query(
    `SELECT cloud_url, hash_value, integrity_status, case_id 
     FROM evidences 
     WHERE evidence_id = $1`,
    [evidence_id]
  )

  if (result.rowCount === 0) {
    throw new Error("Evidence not found")
  }

  const { cloud_url, hash_value, integrity_status, case_id } = result.rows[0]

  if (integrity_status === "TAMPERED") {
    await createAudit({
      case_id,
      evidence_id,
      user_id,
      action: "VERIFY_TAMPERED_ALREADY",
      ip
    })
    return { status: "TAMPERED" }
  }

  try {
    const response = await axios.get(cloud_url, { responseType: 'arraybuffer' });
    const fileBuffer = Buffer.from(response.data);

    const currentHash = crypto
      .createHash("sha256")
      .update(fileBuffer)
      .digest("hex")

    if (currentHash !== hash_value) {
      await pool.query(
        `UPDATE evidences SET integrity_status = 'TAMPERED' WHERE evidence_id = $1`,
        [evidence_id]
      )

      await createAudit({
        case_id,
        evidence_id,
        user_id,
        action: "TAMPER_DETECTED",
        ip
      })

      return { status: "TAMPERED" }
    }

    if (integrity_status !== 'SAFE') {
      await pool.query(
        `UPDATE evidences SET integrity_status = 'SAFE' WHERE evidence_id = $1`,
        [evidence_id]
      )
    }

    await createAudit({
      case_id,
      evidence_id,
      user_id,
      action: "VERIFY_SAFE",
      ip
    })

    return { status: "SAFE" }

  } catch (error) {
    await pool.query(
      `UPDATE evidences SET integrity_status = 'MISSING' WHERE evidence_id = $1`,
      [evidence_id]
    )

    await createAudit({
      case_id,
      evidence_id,
      user_id,
      action: "VERIFY_FILE_MISSING",
      ip
    })

    return { status: "MISSING" }
  }
}