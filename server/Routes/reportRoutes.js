import express from "express";
import { addReport, upload, getReports } from "../Controller/reportController.js";

const router = express.Router();

router.post("/add", upload.single("file"), addReport);
router.get("/get", getReports);

export default router;
