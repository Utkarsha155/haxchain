import express from "express"
import {
  addCollaborator,
  removeCollaborator,
  getCollaborators,
  getMyCollaboratorCases
} from "../controllers/collaborator.controller.js"
import authMiddleware from "../middleware/auth.middleware.js"

const router = express.Router()

router.get("/my-cases", authMiddleware, getMyCollaboratorCases)
router.get("/:caseId", authMiddleware, getCollaborators)

router.post("/add", authMiddleware, addCollaborator)
router.post("/remove", authMiddleware, removeCollaborator)

export default router
