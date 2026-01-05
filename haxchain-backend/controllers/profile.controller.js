import pool from "../config/db.js"

export const getMyProfile = async (req, res) => {
  const user_id = req.user.user_id

  try {
    const result = await pool.query(
      `SELECT 
        user_id,
        full_name,
        email,
        phone,
        organization,
        address,
        role,
        created_at
      FROM users
      WHERE user_id = $1`,
      [user_id]
    )

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "User not found" })
    }

    return res.json(result.rows[0])
  } catch (err) {
    console.error("Get profile error:", err.message)
    return res.status(500).json({ message: "Internal server error" })
  }
}
