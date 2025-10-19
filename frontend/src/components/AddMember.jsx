import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { DialogTrigger } from "@radix-ui/react-dialog";
import axios from "axios";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  relation: z.string().min(2, "Relation must be at least 2 characters"),
  color: z.string().regex(/^#([0-9A-Fa-f]{3}){1,2}$/, "Invalid color format"),
});

const AddMember = ({ userId, onMemberAdded, member, onClose, open, setOpen }) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [backendError, setBackendError] = useState("");

  const actualOpen = open !== undefined ? open : internalOpen;
  const handleOpenChange = (value) => {
    if (typeof setOpen === "function") setOpen(value);
    else setInternalOpen(value);

    if (!value) {
      reset();
      if (onClose) onClose();
    }
  };

  const isEditMode = Boolean(member);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      relation: "",
      color: "#4F46E5",
    },
  });

  useEffect(() => {
    if (member) {
      reset({
        name: member.name,
        relation: member.relation,
        color: member.color,
      });
      setInternalOpen(true);
    }
  }, [member]);

  const onSubmit = async (data) => {
    try {
      if (isEditMode) {
        await axios.put(`http://localhost:3000/api/members/${member._id}`, data);
      } else {
        await axios.post("http://localhost:3000/api/members/add", { ...data, userId });
      }

      reset();
      setBackendError("");
      handleOpenChange(false);
      onMemberAdded();
    } catch (err) {
      const message = err.response?.data?.message || "Failed to save member";
      setBackendError(message);
    }
  };

  return (
    <Dialog open={actualOpen} onOpenChange={handleOpenChange}>
      {!isEditMode && (
        <DialogTrigger asChild>
          {/* intentionally empty for flexible trigger use */}
        </DialogTrigger>
      )}

      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold">
            {isEditMode ? "Edit Member" : "Add New Member"}
          </DialogTitle>
          <DialogDescription>
            {isEditMode
              ? "Update details for this family member."
              : "Enter details to add a new family member or dependent."}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-4 flex flex-col items-center gap-4"
        >
          {/* Name */}
          <div className="w-[90%] flex flex-col">
            <label className="font-medium mb-1">Name</label>
            <input
              {...register("name")}
              placeholder="e.g. Ali Khan"
              className="border border-gray-300 rounded-md p-2"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>

          {/* Relation */}
          <div className="w-[90%] flex flex-col">
            <label className="font-medium mb-1">Relation</label>
            <input
              {...register("relation")}
              placeholder="e.g. Father, Sister, Child"
              className="border border-gray-300 rounded-md p-2"
            />
            {errors.relation && (
              <p className="text-red-500 text-sm mt-1">{errors.relation.message}</p>
            )}
          </div>

          {/* Color */}
          <div className="w-[90%] flex flex-col">
            <label className="font-medium mb-1">Avatar Background Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                {...register("color")}
                className="w-10 h-10 border rounded-md cursor-pointer"
              />
              <input
                {...register("color")}
                placeholder="#4F46E5"
                className="flex-1 border border-gray-300 rounded-md p-2"
              />
            </div>
            {errors.color && <p className="text-red-500 text-sm mt-1">{errors.color.message}</p>}
          </div>

          {backendError && <p className="text-red-500 text-sm text-center">{backendError}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-[90%] py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 disabled:opacity-50 mt-2"
          >
            {isSubmitting
              ? isEditMode
                ? "Updating..."
                : "Saving..."
              : isEditMode
              ? "Update Member"
              : "Add Member"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddMember;
