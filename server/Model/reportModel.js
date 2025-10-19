import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    // ✅ Reference to the owning user (optional, but useful for global filtering)
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ✅ Reference to the member this report belongs to
    memberId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Member",
      required: true,
    },

    title: { type: String, required: true, trim: true },
    test: { type: String, required: true, trim: true },
    hospital: { type: String, required: true, trim: true },
    doctor: { type: String, required: true, trim: true },
    date: { type: Date, required: true },
    price: { type: Number, required: true },
    notes: { type: String, trim: true },

    fileUrl: { type: String, required: true },
    fileName: { type: String },

    vitals: {
      systolic: { type: Number },
      diastolic: { type: Number },
      temperature: { type: Number },
      fastingSugar: { type: Number },
      height: { type: Number },
      weight: { type: Number },
    },
    analysis: String
  },
  { timestamps: true }
);

// ✅ Efficient querying for a user's or member's reports
reportSchema.index({ userId: 1, memberId: 1, date: -1 });

const Report = mongoose.model("Report", reportSchema);
export default Report;
