import React, { useState } from "react";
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
import {
  FileText, TestTube2, Upload, Building2, User, Calendar, DollarSign,
  StickyNote, HeartPulse, Thermometer, Droplet, Ruler, Weight,
} from "lucide-react";

// ✅ Zod schema
const schema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  test: z.string().min(1, "Test name is required"),
  hospital: z.string().min(1, "Hospital/Lab is required"),
  doctor: z.string().min(1, "Doctor name is required"),
  date: z.string().min(1, "Date is required"),
  price: z.string().regex(/^\d+$/, "Price must be numeric"),
  notes: z.string().optional(),
  file: z
    .any()
    .refine((file) => file && file.length === 1, "Please upload a report file"),
  systolic: z.string().optional(),
  diastolic: z.string().optional(),
  temperature: z.string().optional(),
  fastingSugar: z.string().optional(),
  height: z.string().optional(),
  weight: z.string().optional(),
});

const AddReport = ({ userId, memberId, onReportAdded }) => {
  const [open, setOpen] = useState(false);
  const [backendError, setBackendError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      // Required reference fields
      formData.append("userId", userId);
      formData.append("memberId", memberId);

      // Regular fields
      Object.entries(data).forEach(([key, value]) => {
        if (key === "file") {
          formData.append("file", value[0]);
        } else if (
          ["systolic", "diastolic", "temperature", "fastingSugar", "height", "weight"].includes(key)
        ) {
          // Collect vitals separately
          formData.append(key, value || "");
        } else {
          formData.append(key, value);
        }
      });

      // Convert vitals into JSON before sending (optional but cleaner)
      const vitals = {
        systolic: data.systolic || null,
        diastolic: data.diastolic || null,
        temperature: data.temperature || null,
        fastingSugar: data.fastingSugar || null,
        height: data.height || null,
        weight: data.weight || null,
      };
      formData.append("vitals", JSON.stringify(vitals));

      for (const [key, value] of formData.entries()) {
        console.log(key, value);
      }

      await axios.post("http://localhost:3000/api/reports/add", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      reset();
      setBackendError("");
      setOpen(false);
      if (onReportAdded) onReportAdded(); // refresh reports
    } catch (err) {
      console.error(err);
      const message = err.response?.data?.message || "Failed to upload report";
      setBackendError(message);
    }
  };

  return (
     <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (!isOpen) reset();
      }}
    >
      <DialogTrigger asChild>
        <button className="p-3 rounded-md bg-pink-500 text-white hover:bg-pink-600">
          + Add New Report
        </button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold">
            Add New Report
          </DialogTitle>
          <DialogDescription>
            Fill in the details below to upload your medical report.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-4 flex flex-col items-center gap-4"
        >
          {/* Title + Test */}
          <div className="w-[90%] flex flex-col sm:flex-row gap-4">
            <div className="flex-1 flex flex-col">
              <label className="flex items-center gap-2 font-medium mb-1">
                <FileText size={18} /> Title
              </label>
              <input
                {...register("title")}
                placeholder="e.g. CBC Report"
                className="border border-gray-300 rounded-md p-2"
              />
              {errors.title && (
                <p className="text-red-500 text-sm">{errors.title.message}</p>
              )}
            </div>

            <div className="flex-1 flex flex-col">
              <label className="flex items-center gap-2 font-medium mb-1">
                <TestTube2 size={18} /> Test Name
              </label>
              <input
                {...register("test")}
                placeholder="e.g. Blood Test"
                className="border border-gray-300 rounded-md p-2"
              />
              {errors.test && (
                <p className="text-red-500 text-sm">{errors.test.message}</p>
              )}
            </div>
          </div>

          {/* File */}
          <div className="w-[90%] flex flex-col">
            <label className="flex items-center gap-2 font-medium mb-1">
              <Upload size={18} /> Upload Report File
            </label>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              {...register("file")}
              className="border border-gray-300 rounded-md p-2"
            />
            {errors.file && (
              <p className="text-red-500 text-sm">{errors.file.message}</p>
            )}
          </div>

          {/* Hospital + Doctor */}
          <div className="w-[90%] flex flex-col sm:flex-row gap-4">
            <div className="flex-1 flex flex-col">
              <label className="flex items-center gap-2 font-medium mb-1">
                <Building2 size={18} /> Hospital / Lab
              </label>
              <input
                {...register("hospital")}
                placeholder="e.g. Aga Khan"
                className="border border-gray-300 rounded-md p-2"
              />
              {errors.hospital && (
                <p className="text-red-500 text-sm">{errors.hospital.message}</p>
              )}
            </div>

            <div className="flex-1 flex flex-col">
              <label className="flex items-center gap-2 font-medium mb-1">
                <User size={18} /> Doctor
              </label>
              <input
                {...register("doctor")}
                placeholder="e.g. Dr. Ahmed"
                className="border border-gray-300 rounded-md p-2"
              />
              {errors.doctor && (
                <p className="text-red-500 text-sm">{errors.doctor.message}</p>
              )}
            </div>
          </div>

          {/* Date + Price */}
          <div className="w-[90%] flex flex-col sm:flex-row gap-4">
            <div className="flex-1 flex flex-col">
              <label className="flex items-center gap-2 font-medium mb-1">
                <Calendar size={18} /> Date
              </label>
              <input
                type="date"
                {...register("date")}
                className="border border-gray-300 rounded-md p-2"
              />
              {errors.date && (
                <p className="text-red-500 text-sm">{errors.date.message}</p>
              )}
            </div>

            <div className="flex-1 flex flex-col">
              <label className="flex items-center gap-2 font-medium mb-1">
                <DollarSign size={18} /> Price
              </label>
              <input
                {...register("price")}
                placeholder="e.g. 2500"
                className="border border-gray-300 rounded-md p-2"
              />
              {errors.price && (
                <p className="text-red-500 text-sm">{errors.price.message}</p>
              )}
            </div>
          </div>

          {/* Notes */}
          <div className="w-[90%] flex flex-col">
            <label className="flex items-center gap-2 font-medium mb-1">
              <StickyNote size={18} /> Additional Notes
            </label>
            <textarea
              {...register("notes")}
              placeholder="Any extra notes about this report..."
              rows={3}
              className="border border-gray-300 rounded-md p-2 resize-none"
            />
          </div>

          {/* 🩺 Optional Vitals Section */}
          <div className="w-[90%] mt-4 bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <HeartPulse size={18} className="text-pink-500" />
              Optional Vitals
            </h3>

            {/* BP */}
            <div className="flex flex-col sm:flex-row gap-4 mb-3">
              <div className="flex-1 flex flex-col">
                <label className="flex items-center gap-2 font-medium mb-1">
                  <HeartPulse size={16} /> BP Systolic
                </label>
                <input
                  {...register("systolic")}
                  placeholder="e.g. 120"
                  className="border border-gray-300 rounded-md p-2"
                />
                {errors.systolic && (
                  <p className="text-red-500 text-sm">
                    {errors.systolic.message}
                  </p>
                )}
              </div>

              <div className="flex-1 flex flex-col">
                <label className="flex items-center gap-2 font-medium mb-1">
                  <HeartPulse size={16} /> BP Diastolic
                </label>
                <input
                  {...register("diastolic")}
                  placeholder="e.g. 80"
                  className="border border-gray-300 rounded-md p-2"
                />
                {errors.diastolic && (
                  <p className="text-red-500 text-sm">
                    {errors.diastolic.message}
                  </p>
                )}
              </div>
            </div>

            {/* Temperature + Fasting Sugar */}
            <div className="flex flex-col sm:flex-row gap-4 mb-3">
              <div className="flex-1 flex flex-col">
                <label className="flex items-center gap-2 font-medium mb-1">
                  <Thermometer size={16} /> Temperature (°F)
                </label>
                <input
                  {...register("temperature")}
                  placeholder="e.g. 98.6"
                  className="border border-gray-300 rounded-md p-2"
                />
              </div>

              <div className="flex-1 flex flex-col">
                <label className="flex items-center gap-2 font-medium mb-1">
                  <Droplet size={16} /> Fasting Sugar (mg/dL)
                </label>
                <input
                  {...register("fastingSugar")}
                  placeholder="e.g. 95"
                  className="border border-gray-300 rounded-md p-2"
                />
              </div>
            </div>

            {/* Height + Weight */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 flex flex-col">
                <label className="flex items-center gap-2 font-medium mb-1">
                  <Ruler size={16} /> Height (cm)
                </label>
                <input
                  {...register("height")}
                  placeholder="e.g. 170"
                  className="border border-gray-300 rounded-md p-2"
                />
              </div>

              <div className="flex-1 flex flex-col">
                <label className="flex items-center gap-2 font-medium mb-1">
                  <Weight size={16} /> Weight (kg)
                </label>
                <input
                  {...register("weight")}
                  placeholder="e.g. 70"
                  className="border border-gray-300 rounded-md p-2"
                />
              </div>
            </div>
          </div>

          {backendError && (
            <p className="text-red-500 text-sm text-center">{backendError}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-[90%] py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 disabled:opacity-50 mt-3"
          >
            {isSubmitting ? "Uploading..." : "Add Report"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddReport;
