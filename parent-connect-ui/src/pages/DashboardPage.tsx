import { useEffect, useState } from "react";
import axios from "axios";
import {
  CalendarCheck,
  GraduationCap,
  BookOpen,
  CreditCard,
  Calendar,
} from "lucide-react";

export default function DashboardPage() {
  const [students, setStudents] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    // 🔹 Fetch Students (Child Data)
    axios
      .get("http://127.0.0.1:8000/api/students/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setStudents(res.data))
      .catch((err) => console.log("Students Error:", err));

    // 🔹 Fetch Events
    axios
      .get("http://127.0.0.1:8000/api/events/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setEvents(res.data))
      .catch((err) => console.log("Events Error:", err));
  }, []);

  return (
    <div className="space-y-6 max-w-6xl mx-auto p-4">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Parent Dashboard</h1>
        <p className="text-gray-500">
          View your children details and updates
        </p>
      </div>

      {/* Students Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {students.length > 0 ? (
          students.map((student) => (
            <div
              key={student.id}
              className="p-5 rounded-xl border shadow-sm bg-white"
            >
              <h2 className="text-lg font-bold text-blue-600">
                {student.name}
              </h2>

              <div className="mt-3 space-y-2 text-sm text-gray-600">
                <p>📚 Class: {student.student_class}</p>
                <p>🏫 Section: {student.section}</p>
              </div>

              {/* Stats (Simple UI) */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="p-3 bg-green-50 rounded-lg flex items-center gap-2">
                  <CalendarCheck className="w-5 h-5 text-green-600" />
                  <span className="text-xs">Attendance</span>
                </div>

                <div className="p-3 bg-blue-50 rounded-lg flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-blue-600" />
                  <span className="text-xs">Academics</span>
                </div>

                <div className="p-3 bg-yellow-50 rounded-lg flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-yellow-600" />
                  <span className="text-xs">Homework</span>
                </div>

                <div className="p-3 bg-red-50 rounded-lg flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-red-600" />
                  <span className="text-xs">Fees</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No students found</p>
        )}
      </div>

      {/* Events Section */}
      <div className="bg-white p-5 rounded-xl border shadow-sm">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-600" />
          Upcoming Events
        </h2>

        {events.length > 0 ? (
          <div className="space-y-3">
            {events.slice(0, 3).map((event) => (
              <div
                key={event.id}
                className="p-3 bg-gray-50 rounded-lg border"
              >
                <p className="font-medium">{event.title}</p>
                <p className="text-sm text-gray-500">
                  {event.date} • {event.time}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No events available</p>
        )}
      </div>

    </div>
  );
}