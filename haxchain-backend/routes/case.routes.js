import express from "express"
import auth from "../middleware/auth.middleware.js"
import {
  createCase,
  getAllCases,
  getCaseById
} from "../controllers/case.controller.js"

const router = express.Router()

router.post("/create", auth, createCase)
router.get("/", auth, getAllCases)
router.get("/:id", auth, getCaseById)

export default router
