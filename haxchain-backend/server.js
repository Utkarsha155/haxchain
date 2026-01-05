import "./env.js"    

import express from "express"
import cors from "cors"

import authRoutes from "./routes/auth.routes.js"
import caseRoutes from "./routes/case.routes.js"
import evidenceRoutes from "./routes/evidence.routes.js"
import auditRoutes from "./routes/audit.routes.js"
import reportRoutes from "./routes/report.routes.js"
import collaboratorRoutes from "./routes/collaborator.routes.js"
import profileRoutes from "./routes/profile.routes.js"

const app = express()

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))

app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/case", caseRoutes)
app.use("/api/evidence", evidenceRoutes)
app.use("/api/audit", auditRoutes)
app.use("/api/report", reportRoutes)
app.use("/api/collaborator", collaboratorRoutes)
app.use("/api/profile", profileRoutes)

const PORT = 5000
app.listen(PORT, () => {
  console.log(`HAXCHAIN running on port ${PORT}`)
})
