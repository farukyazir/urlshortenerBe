import express from "express"
import { changePassword, forgotPassword, login, register } from "../controllers/user.controller.js"

const router = express.Router()

router.post("/register",register)
router.post("/login",login)
router.post("/forgotpassword",forgotPassword)
router.put("/changepassword/:token",changePassword)

export default router