import Member from "../Model/memberModel.js";

/**
 * Add a new member
 */
export const addMember = async (req, res) => {
  try {
    const { userId, name, relation, color } = req.body;

    if (!userId || !name || !relation || !color) {
      return res.status(400).json({
        message: "All fields (userId, name, relation, color) are required",
      });
    }

    // Prevent duplicate for same user (name + relation)
    const existing = await Member.findOne({ userId, name, relation });
    if (existing) {
      return res.status(400).json({
        message: "A member with the same name and relation already exists for this user",
      });
    }

    const member = await Member.create({ userId, name, relation, color });

    res.status(201).json({
      message: "Member added successfully",
      member,
    });
  } catch (err) {
    console.error("Add Member Error:", err);
    if (err.code === 11000) {
      return res
        .status(400)
        .json({ message: "Duplicate entry — member already exists for this user" });
    }
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * Get all members by user ID
 */
export const getMembersByUser = async (req, res) => {
  try {
    const userId = req.params.userId || req.user?._id;
    const members = await Member.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json(members);
  } catch (err) {
    console.error("Get Members Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Update existing member
 */
export const updateMember = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, relation, color } = req.body;

    const member = await Member.findById(id);
    if (!member) {
      return res.status(404).json({ message: "Member not found" });
    }

    // Update values
    if (name) member.name = name;
    if (relation) member.relation = relation;
    if (color) member.color = color;

    await member.save();

    res.status(200).json({
      message: "Member updated successfully",
      member,
    });
  } catch (err) {
    console.error("Update Member Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * Delete a member
 */
export const deleteMember = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Member.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Member not found" });
    }

    res.status(200).json({ message: "Member deleted successfully" });
  } catch (err) {
    console.error("Delete Member Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
