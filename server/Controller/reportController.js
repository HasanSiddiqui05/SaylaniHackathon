import Report from "../Model/reportModel.js";
import Member from "../Model/memberModel.js";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import axios from "axios"; // ✅ Added for Gemini API call

dotenv.config();

// 🔹 Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// 🔹 Multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const tmpPath = "./uploads/tmp";
    fs.mkdirSync(tmpPath, { recursive: true });
    cb(null, tmpPath);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = [".pdf", ".jpg", ".jpeg", ".png"];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowed.includes(ext)) cb(null, true);
  else cb(new Error("Only PDF and image files are allowed!"));
};

export const upload = multer({ storage, fileFilter });

export const addReport = async (req, res) => {
  try {
    console.log("Body:", req.body);
    console.log("File:", req.file);

    const {
      userId,
      memberId,
      title,
      test,
      hospital,
      doctor,
      date,
      price,
      notes,
      vitals,
    } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "File is required" });
    }

    console.log("⏫ Uploading to Cloudinary...");

    const uploadResult = await cloudinary.uploader.upload(req.file.path, {
      folder: "health_reports",
      resource_type: "auto",
    });

    console.log("✅ Cloudinary Upload Success:", uploadResult);

    // ✅ Step 1: remove local temp file
    fs.unlinkSync(req.file.path);

    // ✅ Step 2: send to Gemini API for analysis
    console.log("🤖 Sending file to Gemini for analysis...");

    const geminiResponse = await axios.post(
    "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent",
    {
        contents: [
        { parts: [ { text: ` You are a medical assistant AI. Summarize and analyze this medical report in plain English.
                Identify key findings, possible abnormalities, and mention if results seem normal or not.
                The report file is here: ${uploadResult.secure_url}...` } ] }
        ]
    },
    {
        headers: { "Content-Type": "application/json" },
        params: { key: process.env.GEMINI_API_KEY },
    }
    );



    const analysisText =
      geminiResponse.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No summary generated.";

    console.log("✅ Gemini Summary:", analysisText);

    const parsedVitals = vitals ? JSON.parse(vitals) : {};

    const newReport = new Report({
      userId,
      memberId,
      title,
      test,
      hospital,
      doctor,
      date,
      price,
      notes,
      fileUrl: uploadResult.secure_url,
      vitals: parsedVitals,
      analysis: analysisText, // ✅ store Gemini summary in DB
    });

    await newReport.save();

    res.status(201).json({
      message: "Report added successfully",
      fileUrl: uploadResult.secure_url,
      aiSummary: analysisText,
      cloudinaryFolder: uploadResult.folder || "health_reports",
      publicId: uploadResult.public_id,
    });
    } catch (error) {
    console.error("❌ Error adding report:", error.message);
    console.error(error.stack);
    if (error.response) {
        console.error("🔴 Gemini API Response:", error.response.data);
    }
    res.status(500).json({
        message: "Server error",
        error: error.message,
        stack: error.stack,
    });
    }
};

export const getReports = async (req, res) => {
  try {
    const { userId, memberId } = req.query;

    const filter = {};
    if (userId) filter.userId = userId;
    if (memberId) filter.memberId = memberId;

    const reports = await Report.find(filter)
      .populate("memberId", "name relation age gender")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reports.length,
      data: reports,
    });
  } catch (err) {
    console.error("❌ Error fetching reports:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

