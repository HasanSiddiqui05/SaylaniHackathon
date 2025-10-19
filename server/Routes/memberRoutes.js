import express from "express";
import {
  addMember,
  getMembersByUser,
  updateMember,
  deleteMember,
} from "../Controller/memberController.js";

const router = express.Router();

router.post("/add", addMember);             // Add new member
router.get("/:userId", getMembersByUser);   // Get all user members
router.put("/:id", updateMember);           // Update existing member
router.delete("/:id", deleteMember);        // Delete member

export default router;
