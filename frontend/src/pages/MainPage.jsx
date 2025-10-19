import React, { useEffect, useState } from "react";
import axios from "axios";
import { Plus } from "lucide-react";
import Logo from "@/assets/Logo.png";
import MemberCards from "@/components/MemberCards";
import AddMember from "@/components/AddMember";

const MainPage = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState(null);
  const [openAdd, setOpenAdd] = useState(false);
  const userId = "68f4068e4585c602615feae5";

  const fetchMembers = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/api/members/${userId}`);
      setMembers(res.data);
    } catch (err) {
      console.error("Failed to fetch members:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleMemberChange = () => fetchMembers();

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/members/${id}`);
      setMembers((prev) => prev.filter((m) => m._id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gray-50">
      {/* Header Button Trigger */}
      <div className="h-[20%] flex justify-between items-center pt-10 px-20">
        <img src={Logo} alt="Logo" className="h-25" />
        <button
          className="main-color text-white rounded-lg h-15 p-3 cursor-pointer"
          onClick={() => setOpenAdd(true)}
        >
          + Add Family Member
        </button>
      </div>

      {/* Member Cards */}
      <div className="px-20 mt-10 gap-10 flex flex-wrap mb-10">
        {loading ? (
          <p>Loading...</p>
        ) : (
          members.map((m) => (
            <MemberCards
              key={m._id}
              member={m}
              onEdit={() => setSelectedMember(m)}
              onDelete={handleDelete} // ✅ fixed delete wiring
            />
          ))
        )}

        {/* Card-style trigger */}
        <div
          className="flex flex-col w-[310px] items-center justify-center p-5 border-2 rounded-lg gap-2 text-pink-400 cursor-pointer hover:bg-gray-50"
          onClick={() => setOpenAdd(true)}
        >
          <div className="rounded-lg p-3 text-white bg-pink-500">
            <Plus />
          </div>
          <p className="font-bold">Add Family Member</p>
          <p className="text-gray-600">Create New Card</p>
        </div>
      </div>

      {/* ✅ Add Dialog */}
      <AddMember
        userId={userId}
        open={openAdd}
        setOpen={setOpenAdd}
        onMemberAdded={handleMemberChange}
      />

      {/* ✅ Edit Dialog */}
      {selectedMember && (
        <AddMember
          userId={userId}
          member={selectedMember}
          onMemberAdded={handleMemberChange}
          onClose={() => setSelectedMember(null)}
        />
      )}
    </div>
  );
};

export default MainPage;
