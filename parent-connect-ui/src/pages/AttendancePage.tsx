import { useEffect, useState } from "react";
import axios from "axios";
import { CalendarCheck } from "lucide-react";

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<any[]>([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/attendance/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setAttendance(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <CalendarCheck className="w-6 h-6 text-blue-600" />
          Attendance
        </h1>
        <p className="text-gray-500">
          Track your child’s attendance records
        </p>
      </div>

      {/* Attendance List */}
      <div className="space-y-4">
        {attendance.length > 0 ? (
          attendance.map((a) => (
            <div
              key={a.id}
              className="p-4 border rounded-xl bg-white shadow-sm flex justify-between items-center"
            >
              <div>
                <p className="font-medium">
                  Student ID: {a.student}
                </p>
                <p className="text-sm text-gray-500">
                  Date: {a.date}
                </p>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${a.status === "Present"
                  ? "bg-green-100 text-green-600"
                  : "bg-red-100 text-red-600"
                  }`}
              >
                {a.status}
              </span>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No attendance records found</p>
        )}
      </div>
    </div>
  );
}