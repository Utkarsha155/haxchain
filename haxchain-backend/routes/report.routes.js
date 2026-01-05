import express from "express"
import auth from "../middleware/auth.middleware.js"
import { downloadAuditReport } from "../controllers/report.controller.js"
import { allowRoles } from "../middleware/rbac.middleware.js"

const router = express.Router()

router.get("/audit/:case_id", auth, downloadAuditReport)


export default router
