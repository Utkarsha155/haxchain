import express from "express"
import auth from "../middleware/auth.middleware.js"
import { getMyProfile } from "../controllers/profile.controller.js"

const router = express.Router()

router.get("/me", auth, getMyProfile)

export default router
