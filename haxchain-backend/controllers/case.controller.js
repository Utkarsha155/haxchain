import pool from "../config/db.js"
import { v4 as uuidv4 } from "uuid"

export const createCase = async (req, res) => {
  const { case_title, case_description } = req.body
  const user_id = req.user.user_id

  if (!case_title) {
    return res.status(400).json({ message: "Case title is required" })
  }

  try {
    const case_id = uuidv4()

    await pool.query(
      `INSERT INTO cases (case_id, case_title, case_description, created_by)
       VALUES ($1,$2,$3,$4)`,
      [case_id, case_title, case_description || null, user_id]
    )

    res.status(201).json({
      message: "Case created successfully",
      case_id
    })

  } catch (err) {
    console.error("Create case error:", err.message)
    res.status(500).json({ message: "Internal server error" })
  }
}

export const getAllCases = async (req, res) => {
  const user_id = req.user.user_id

  try {
    const result = await pool.query(
      `SELECT case_id, case_title, case_description, created_at
       FROM cases
       WHERE created_by = $1
       ORDER BY created_at DESC`,
      [user_id]
    )

    res.json(result.rows)
  } catch (err) {
    console.error(err.message)
    res.status(500).json({ message: "Failed to fetch cases" })
  }
}

export const getCaseById = async (req, res) => {
  const { id } = req.params
  const user_id = req.user.user_id

  try {
    const result = await pool.query(
      `
      SELECT DISTINCT
        c.case_id,
        c.case_title,
        c.case_description,
        c.created_at,
        c.created_by
      FROM cases c
      LEFT JOIN case_collaborators cc
        ON cc.case_id = c.case_id
      WHERE c.case_id = $1
        AND (c.created_by = $2 OR cc.user_id = $2)
      `,
      [id, user_id]
    )

    if (result.rowCount === 0) {
      return res.status(404).json({
        message: "Case not found or access denied"
      })
    }

    res.json(result.rows[0])

  } catch (err) {
    console.error("Get case error:", err.message)
    res.status(500).json({ message: "Server error" })
  }
}
