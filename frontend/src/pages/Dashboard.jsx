import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import Logo from "@/assets/Logo.png";
import { User } from "lucide-react";
import AddReport from "@/components/AddReport";

const Dashboard = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);

  const userId = "68f407314585c602615feae8"; // Example user ID
  const memberId = "68f4068e4585c602615feae5"; // Example member ID

  // ✅ Fetch reports from backend
  const fetchReports = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3000/api/reports/get", {
        params: { userId, memberId },
      });
      setReports(res.data.data || []);
    } catch (error) {
      console.error("❌ Error fetching reports:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-pink-50 to-yellow-50 p-6">
      {/* Header */}
      <div className="h-[10%] flex justify-between items-center md:px-20">
        <img src={Logo} className="h-23" />
        <button className="main-color text-white rounded-lg h-12 w-20 p-3 cursor-pointer">
          Back
        </button>
      </div>

      {/* User + Add Report */}
      <div className="flex justify-between items-center mb-6 md:px-25 px-5">
        <div className="flex items-center gap-4">
          <div className="plus-bg rounded-lg p-3 text-white">
            <User />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">You</h1>
            <p className="text-sm text-gray-500">Self</p>
          </div>
        </div>

        <AddReport
          userId={userId}
          memberId={memberId}
          onReportAdded={fetchReports}
        />
      </div>

      {/* Reports Section */}
      <div className="bg-white shadow-md rounded-xl p-5">
        <div className="flex flex-col md:flex-row gap-5 justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Reports</h2>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              placeholder="Search by name, test, lab..."
              className="border border-gray-300 rounded-md p-2 text-sm w-64"
            />
            <input
              type="date"
              className="border border-gray-300 rounded-md p-2 text-sm"
            />
            <Button className="bg-gray-200 hover:bg-gray-300 text-gray-700">
              Filter
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          {loading ? (
            <p className="text-center text-gray-500 py-4">Loading reports...</p>
          ) : reports.length === 0 ? (
            <p className="text-center text-gray-500 py-4">
              No reports found.
            </p>
          ) : (
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-pink-100 text-left text-sm font-semibold text-gray-700">
                  <th className="p-3 rounded-l-lg">Title</th>
                  <th className="p-3">Test</th>
                  <th className="p-3">Lab / Hospital</th>
                  <th className="p-3">Doctor</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">AI Summary</th>
                  <th className="p-3 text-center rounded-r-lg">Action</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((r, i) => (
                  <tr
                    key={r._id || i}
                    className="border-b hover:bg-gray-50 transition-colors text-sm"
                  >
                    <td className="p-3">{r.title}</td>
                    <td className="p-3">{r.test}</td>
                    <td className="p-3">{r.hospital}</td>
                    <td className="p-3">{r.doctor}</td>
                    <td className="p-3">
                      {new Date(r.date).toLocaleDateString()}
                    </td>
                    <td className="p-3">Rs {r.price}</td>
                    <td className="p-3">
                      <span className="block max-w-[200px] truncate text-gray-700">
                        {r.analysis || "—"}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <a
                        href={r.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button
                          variant="outline"
                          className="text-sm border-pink-400 text-pink-600 hover:bg-pink-50"
                        >
                          View
                        </Button>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
