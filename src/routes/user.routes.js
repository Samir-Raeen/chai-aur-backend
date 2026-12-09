import { Router } from "express";
import { registerUser } from "../controllers/user.controller.js";

const router = Router()

router.route("/register").post(registerUser)
// router.route("/login").post(login) //here you will creating a login method from the users in the app.js you don't need to write the same code again and again
export default router