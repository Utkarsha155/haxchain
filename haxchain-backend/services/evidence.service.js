import cloudinary from "../config/cloudinary.js";
import crypto from "crypto";
import pool from "../config/db.js";
import path from "path";
import { v4 as uuidv4 } from "uuid";

export const handleUpload = async ({ case_id, file, user_id, ip }) => {
  if (!file) throw new Error("File not received");

  const hash = crypto
    .createHash("sha256")
    .update(file.buffer)
    .digest("hex");

  const uploadResult = await new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      {
        folder: `haxchain/cases/${case_id}`,
        resource_type: "auto",
        public_id: path.parse(file.originalname).name,
        use_filename: true,
        unique_filename: true
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    ).end(file.buffer);
  });

  const dbResult = await pool.query(
    `INSERT INTO evidences (
       case_id, file_path, file_type, hash_value, hash_algorithm, 
       uploaded_by, cloud_url, cloud_public_id, file_name, integrity_status
     )
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9, 'SAFE')
     RETURNING *`,
    [
      case_id,
      uploadResult.secure_url,
      file.mimetype,
      hash,
      "SHA256",
      user_id,
      uploadResult.secure_url,
      uploadResult.public_id,
      file.originalname
    ]
  );

  await pool.query(
    `INSERT INTO audit_logs (audit_id, action, user_id, evidence_id, case_id, ip_address)
     VALUES ($1, 'UPLOAD', $2, $3, $4, $5)`,
    [uuidv4(), user_id, dbResult.rows[0].evidence_id, case_id, ip]
  );

  return dbResult.rows[0];
};