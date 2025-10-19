import mongoose from "mongoose";

const memberSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Reference to User model
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    relation: {
      type: String,
      required: true,
      trim: true,
    },
    color: {
      type: String,
      required: true,
      match: /^#([0-9A-Fa-f]{3}){1,2}$/, // validate hex code
    },
  },
  { timestamps: true }
);

memberSchema.index({ userId: 1, name: 1, relation: 1 }, { unique: true });

const Member = mongoose.model("Member", memberSchema);
export default Member;
