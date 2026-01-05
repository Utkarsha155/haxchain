import express from "express"
import auth from "../middleware/auth.middleware.js"
import {
  getCaseAuditTimeline,
  getEvidenceAuditTimeline
} from "../controllers/audit.controller.js"

const router = express.Router()

router.get("/case/:case_id", auth, getCaseAuditTimeline)

router.get("/evidence/:evidence_id", auth, getEvidenceAuditTimeline)

export default router
