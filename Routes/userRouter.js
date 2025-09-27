import express from "express";
import { login, register } from "../Controllers/user.js";

const router = express.Router();

//Register Route
// @api - /api/user/register
router.post("/register", register);

// Login Route
// @api - /api/user/login
router.post("/login", login);

export default router;
