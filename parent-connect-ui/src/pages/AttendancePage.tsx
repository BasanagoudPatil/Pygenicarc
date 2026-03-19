import { CalendarCheck, AlertTriangle, Clock, Percent } from "lucide-react";

const monthlyData = [
  { date: "Jan 2", day: "Mon", status: "Present" },
  { date: "Jan 3", day: "Tue", status: "Present" },
  { date: "Jan 4", day: "Wed", status: "Absent" },
  { date: "Jan 5", day: "Thu", status: "Present" },
  { date: "Jan 6", day: "Fri", status: "Present" },
  { date: "Jan 9", day: "Mon", status: "Present" },
  { date: "Jan 10", day: "Tue", status: "Late" },
  { date: "Jan 11", day: "Wed", status: "Present" },
  { date: "Jan 12", day: "Thu", status: "Present" },
  { date: "Jan 13", day: "Fri", status: "Present" },
];

const timetable = [
  { time: "8:00 - 8:45", mon: "Math", tue: "English", wed: "Science", thu: "Math", fri: "History" },
  { time: "8:50 - 9:35", mon: "English", tue: "Science", wed: "Math", thu: "Art", fri: "Math" },
  { time: "9:40 - 10:25", mon: "Science", tue: "History", wed: "English", thu: "P.E.", fri: "English" },
  { time: "10:40 - 11:25", mon: "History", tue: "Math", wed: "Art", thu: "Science", fri: "Science" },
  { time: "11:30 - 12:15", mon: "Art", tue: "P.E.", wed: "History", thu: "English", fri: "P.E." },
];

const statusColor = (s: string) =>
  s === "Present" ? "badge-success" : s === "Absent" ? "badge-danger" : "badge-warning";

export default function AttendancePage() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="page-title">Attendance</h1>
        <p className="page-subtitle">Emma Johnson — January 2026</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat-card">
          <div className="stat-icon bg-success/10">
            <Percent className="w-6 h-6 text-success" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Attendance Rate</p>
            <p className="text-2xl font-bold text-foreground">94.5%</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon bg-primary/10">
            <CalendarCheck className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Days Present</p>
            <p className="text-2xl font-bold text-foreground">17 / 18</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon bg-destructive/10">
            <AlertTriangle className="w-6 h-6 text-destructive" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Days Absent</p>
            <p className="text-2xl font-bold text-foreground">1</p>
          </div>
        </div>
      </div>

      {/* Absence alert */}
      <div className="flex items-start gap-3 p-4 rounded-xl bg-warning/5 border border-warning/20">
        <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-foreground">Absence Alert</p>
          <p className="text-sm text-muted-foreground">Emma was absent on January 4th (Wednesday). Please submit a medical note if applicable.</p>
        </div>
      </div>

      {/* Monthly view */}
      <div className="portal-card overflow-x-auto">
        <h2 className="font-heading font-semibold text-foreground mb-4">Monthly Attendance</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-2 text-muted-foreground font-medium">Date</th>
              <th className="text-left py-3 px-2 text-muted-foreground font-medium">Day</th>
              <th className="text-center py-3 px-2 text-muted-foreground font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {monthlyData.map((d) => (
              <tr key={d.date} className="border-b border-border last:border-0">
                <td className="py-3 px-2 text-foreground">{d.date}</td>
                <td className="py-3 px-2 text-muted-foreground">{d.day}</td>
                <td className="py-3 px-2 text-center">
                  <span className={statusColor(d.status)}>{d.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Timetable */}
      <div className="portal-card overflow-x-auto">
        <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          Weekly Timetable
        </h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-2 text-muted-foreground font-medium">Time</th>
              <th className="text-center py-3 px-2 text-muted-foreground font-medium">Mon</th>
              <th className="text-center py-3 px-2 text-muted-foreground font-medium">Tue</th>
              <th className="text-center py-3 px-2 text-muted-foreground font-medium">Wed</th>
              <th className="text-center py-3 px-2 text-muted-foreground font-medium">Thu</th>
              <th className="text-center py-3 px-2 text-muted-foreground font-medium">Fri</th>
            </tr>
          </thead>
          <tbody>
            {timetable.map((row) => (
              <tr key={row.time} className="border-b border-border last:border-0">
                <td className="py-3 px-2 text-muted-foreground font-medium whitespace-nowrap">{row.time}</td>
                <td className="py-3 px-2 text-center text-foreground">{row.mon}</td>
                <td className="py-3 px-2 text-center text-foreground">{row.tue}</td>
                <td className="py-3 px-2 text-center text-foreground">{row.wed}</td>
                <td className="py-3 px-2 text-center text-foreground">{row.thu}</td>
                <td className="py-3 px-2 text-center text-foreground">{row.fri}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
