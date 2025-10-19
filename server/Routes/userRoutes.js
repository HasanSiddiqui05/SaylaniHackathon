import express from "express";
import {
  register,
  login,
  logoutUser,
  refreshAccessToken,
} from "../Controller/userController.js"; // or wherever your controller file is


const router = express.Router();

// ✅ Register User (Sign Up)
router.post("/register", register);

// ✅ Login User
router.post("/login", login);

// ✅ Logout User (requires auth if you verify via JWT)
router.post("/logout", logoutUser);

// ✅ Refresh Access Token
router.post("/refresh", refreshAccessToken);

export default router;
