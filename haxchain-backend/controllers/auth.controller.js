import pool from "../config/db.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { v4 as uuidv4 } from "uuid"

export const signup = async (req, res) => {
  const {
    full_name,
    email,
    phone,
    address,
    organization,
    password
  } = req.body

  if (!full_name || !email || !password) {
    return res.status(400).json({
      message: "Full name, email and password are required"
    })
  }

  try {
    const existingUser = await pool.query(
      "SELECT 1 FROM users WHERE email = $1",
      [email]
    )

    if (existingUser.rowCount > 0) {
      return res.status(409).json({ message: "User already exists" })
    }

    const password_hash = await bcrypt.hash(password, 10)

    await pool.query(
      `INSERT INTO users (
        user_id,
        full_name,
        email,
        phone,
        address,
        organization,
        password_hash,
        role
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [
        uuidv4(),
        full_name,
        email,
        phone || null,
        address || null,
        organization || null,
        password_hash,
        "user"
      ]
    )

    return res.status(201).json({
      message: "Signup successful."
    })

  } catch (err) {
    console.error("Signup error:", err.message)
    return res.status(500).json({ message: "Internal server error" })
  }
}



export const login = async (req, res) => {
  const { email, password } = req.body

  const result = await pool.query(
    `SELECT user_id, password_hash FROM users WHERE email = $1`,
    [email]
  )

  if (result.rowCount === 0) {
    return res.status(401).json({ message: "Invalid credentials" })
  }

  const user = result.rows[0]
  const match = await bcrypt.compare(password, user.password_hash)

  if (!match) {
    return res.status(401).json({ message: "Invalid credentials" })
  }

  const token = jwt.sign(
  {
    user_id: user.user_id,
    role: user.role
  },
  process.env.JWT_SECRET,
  { expiresIn: "1h" }
)


  return res.json({ token })
}
