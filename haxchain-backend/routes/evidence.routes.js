import express from "express"
import upload from "../utils/multer.js"
import auth from "../middleware/auth.middleware.js"
import {
  uploadEvidence,
  verifyEvidence,
  downloadEvidence,
  getEvidencesByCase,
  viewEvidence
} from "../controllers/evidence.controller.js"

const router = express.Router()

router.post("/upload", auth, upload.single("file"), uploadEvidence)
router.get("/verify/:evidence_id", auth, verifyEvidence)
router.get("/download/:evidence_id", auth, downloadEvidence)
router.get("/case/:caseId", auth, getEvidencesByCase)
router.get("/view/:evidence_id", auth, viewEvidence)

export default router
