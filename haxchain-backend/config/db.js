import pkg from "pg"
const { Pool } = pkg

const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "micro1",
  database: "haxchain_db",
  port: 5432
})

export default pool
