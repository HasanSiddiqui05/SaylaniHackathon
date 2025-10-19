import React, { useState } from "react";
import {
  Edit,
  Trash2,
  User,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const MemberCards = ({ member, onEdit, onDelete }) => {
  const [open, setOpen] = useState(false);

  const formattedDate = new Date(member.createdAt).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const handleDeleteConfirm = () => {
    onDelete(member._id);
    setOpen(false);
  };

  return (
    <div className="cursor-pointer flex flex-col w-[310px] p-5 border-2 rounded-lg gap-4 bg-white shadow-sm hover:shadow-md transition-all">
      {/* Header */}
      <div className="flex justify-between items-center text-sm">
        <div
          className="rounded-lg p-3 text-white"
          style={{ backgroundColor: member.color || "#6B7280" }}
        >
          <User />
        </div>
        <p className="text-gray-500 text-sm">
          Last Activity {formattedDate || "-"}
        </p>
      </div>

      {/* Body */}
      <div>
        <p className="font-semibold text-lg">{member.name}</p>
        <p className="text-gray-500">{member.relation}</p>
      </div>

      {/* Actions */}
      <div className="text-pink-500 flex justify-around text-md">
        <button
          onClick={() => onEdit(member)} // 👈 opens edit dialog
          className="flex gap-2 border border-pink-300 rounded-xl py-2 px-5 items-center hover:bg-pink-50"
        >
          <Edit size={18} /> Edit
        </button>

        {/* ✅ ShadCN AlertDialog for Delete */}
        <AlertDialog open={open} onOpenChange={setOpen}>
          <AlertDialogTrigger asChild>
            <button className="flex gap-2 border border-pink-300 rounded-xl py-2 px-5 items-center hover:bg-pink-50">
              <Trash2 size={18} /> Delete
            </button>
          </AlertDialogTrigger>

          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Member</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete{" "}
                <span className="font-semibold">{member.name}</span>? <br />
                This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                className="bg-pink-500 text-white hover:bg-pink-600"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
};

export default MemberCards;
