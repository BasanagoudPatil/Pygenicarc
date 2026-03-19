import {
  CalendarCheck,
  GraduationCap,
  Bell,
  Calendar,
  TrendingUp,
  Clock,
  AlertTriangle,
  BookOpen,
  CreditCard,
  Bus,
} from "lucide-react";
import { useChild } from "../context/ChildContext";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";



// Dummy data for different children
const childData: Record<string, {
  alerts: { text: string; type: "warning" | "info" | "success" }[];
  recentGrades: { subject: string; grade: string; score: string }[];
  upcomingEvents: { title: string; date: string; time: string }[];
  attendance: string;
  gpa: string;
  pendingHomework: string;
  feesDue: string;
  transport: {
    busNumber: string;
    driver: string;
    route: string;
    capacity: { used: number; total: number };
  };
}> = {
  "Emma Johnson": {
    alerts: [
      { text: "Fee payment deadline: Jan 30, 2026", type: "warning" },
      { text: "Parent-teacher meeting on Feb 5", type: "info" },
      { text: "Emma scored A+ in Mathematics!", type: "success" },
    ],
    recentGrades: [
      { subject: "Mathematics", grade: "A+", score: "95/100" },
      { subject: "Science", grade: "A", score: "89/100" },
      { subject: "English", grade: "B+", score: "82/100" },
      { subject: "History", grade: "A", score: "91/100" },
    ],
    upcomingEvents: [
      { title: "Science Fair", date: "Feb 10, 2026", time: "9:00 AM" },
      { title: "Sports Day", date: "Feb 15, 2026", time: "8:00 AM" },
      { title: "PTA Meeting", date: "Feb 20, 2026", time: "4:00 PM" },
    ],
    attendance: "Present",
    gpa: "3.8 / 4.0",
    pendingHomework: "3 Tasks",
    feesDue: "$450.00",
    transport: {
      busNumber: "Bus #12",
      driver: "Mr. Robert Wilson",
      route: "Maple Street → Oak Avenue → School Campus",
      capacity: { used: 32, total: 40 },
    },
  },
  "Liam Johnson": {
    alerts: [
      { text: "Liam's art project due tomorrow", type: "warning" },
      { text: "Field trip permission slip needed", type: "info" },
      { text: "Perfect attendance this month!", type: "success" },
    ],
    recentGrades: [
      { subject: "Mathematics", grade: "A", score: "92/100" },
      { subject: "Science", grade: "A-", score: "88/100" },
      { subject: "English", grade: "A", score: "90/100" },
      { subject: "Art", grade: "A+", score: "98/100" },
    ],
    upcomingEvents: [
      { title: "Art Exhibition", date: "Feb 12, 2026", time: "10:00 AM" },
      { title: "Field Trip", date: "Feb 18, 2026", time: "7:30 AM" },
      { title: "Music Concert", date: "Feb 25, 2026", time: "3:00 PM" },
    ],
    attendance: "Present",
    gpa: "3.9 / 4.0",
    pendingHomework: "2 Tasks",
    feesDue: "$350.00",
    transport: {
      busNumber: "Bus #08",
      driver: "Ms. Sarah Mitchell",
      route: "Pine Road → Elm Street → School Campus",
      capacity: { used: 25, total: 35 },
    },
  },
  "Olivia Johnson": {
    alerts: [
      { text: "Olivia brought home a wonderful artwork", type: "success" },
      { text: "Read-aloud session on Feb 8", type: "info" },
    ],
    recentGrades: [
      { subject: "Reading", grade: "A+", score: "95/100" },
      { subject: "Writing", grade: "A", score: "90/100" },
      { subject: "Math", grade: "A-", score: "88/100" },
      { subject: "Art", grade: "A+", score: "97/100" },
    ],
    upcomingEvents: [
      { title: "Storytelling Day", date: "Feb 8, 2026", time: "9:00 AM" },
      { title: "Parent's Day", date: "Feb 14, 2026", time: "10:00 AM" },
      { title: "Mini Concert", date: "Feb 22, 2026", time: "2:00 PM" },
    ],
    attendance: "Present",
    gpa: "4.0 / 4.0",
    pendingHomework: "1 Task",
    feesDue: "$250.00",
    transport: {
      busNumber: "Bus #03",
      driver: "Mr. James Cooper",
      route: "Cedar Lane → Birch Road → School Campus",
      capacity: { used: 18, total: 30 },
    },
  },
};

export default function DashboardPage() {
  const { selectedChild } = useChild();
  const data = childData[selectedChild.name] || childData["Emma Johnson"];
  const { alerts, recentGrades, upcomingEvents, attendance, gpa, pendingHomework, feesDue, transport } = data;
  const [events, setEvents] = useState<any[]>([]);
   useEffect(() => {
    fetch("http://127.0.0.1:8000/api/events/")
      .then(res => res.json())
      .then(data => {
        const formatted = data.map((event: any) => ({
          ...event,
          date: new Date(event.date)
        }));

        formatted.sort((a: any, b: any) => a.date - b.date);

        setEvents(formatted.slice(0, 3));
      })
      .catch(err => console.error("Error loading events:", err));
  }, []);
  return (
    
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="page-title">Welcome, Sarah!</h1>
        <p className="page-subtitle">Here's what's happening with {selectedChild.name}</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="stat-card animate-fade-in">
          <div className="stat-icon bg-success/10">
            <CalendarCheck className="w-6 h-6 text-success" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Today's Attendance</p>
            <p className="text-xl font-bold text-foreground">{attendance}</p>
          </div>
        </div>

        <div className="stat-card animate-fade-in" style={{ animationDelay: "0.05s" }}>
          <div className="stat-icon bg-primary/10">
            <GraduationCap className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Current GPA</p>
            <p className="text-xl font-bold text-foreground">{gpa}</p>
          </div>
        </div>

        <div className="stat-card animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <div className="stat-icon bg-warning/10">
            <BookOpen className="w-6 h-6 text-warning" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Pending Homework</p>
            <p className="text-xl font-bold text-foreground">{pendingHomework}</p>
          </div>
        </div>

        <div className="stat-card animate-fade-in" style={{ animationDelay: "0.15s" }}>
          <div className="stat-icon bg-destructive/10">
            <CreditCard className="w-6 h-6 text-destructive" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Fees Due</p>
            <p className="text-xl font-bold text-foreground">{feesDue}</p>
          </div>
        </div>
      </div>

      {/* Transport Details Card */}
      <div className="portal-card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-semibold text-foreground flex items-center gap-2">
            <Bus className="w-5 h-5 text-[#1E88E5]" />
            Transport Details
          </h2>
          <Link to="/transport" className="text-sm text-[#1E88E5] hover:underline font-medium">
            View More
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-lg bg-accent/50 border border-border">
            <p className="text-xs text-muted-foreground mb-1">🚌 Bus Number</p>
            <p className="text-lg font-bold text-foreground">{transport.busNumber}</p>
          </div>
          <div className="p-4 rounded-lg bg-accent/50 border border-border">
            <p className="text-xs text-muted-foreground mb-1">👤 Driver</p>
            <p className="text-lg font-bold text-foreground">{transport.driver}</p>
          </div>
          <div className="p-4 rounded-lg bg-accent/50 border border-border sm:col-span-2">
            <p className="text-xs text-muted-foreground mb-1">📍 Route</p>
            <p className="text-lg font-bold text-foreground">{transport.route}</p>
          </div>
        </div>
        <div className="mt-4 p-4 rounded-lg bg-accent/50 border border-border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-muted-foreground">🪑 Capacity</p>
            <p className="text-sm font-medium text-foreground">{transport.capacity.used} / {transport.capacity.total} seats</p>
          </div>
          <div className="w-full h-2 bg-border rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#1E88E5] rounded-full transition-all duration-300"
              style={{ width: `${(transport.capacity.used / transport.capacity.total) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Alerts */}
      <div className="portal-card">
        <h2 className="font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
          <Bell className="w-5 h-5 text-primary" />
          Alerts & Notifications
        </h2>
        <div className="space-y-2">
          {alerts.map((alert, i) => (
            <div
              key={i}
              className={`flex items-start gap-3 p-3 rounded-lg text-sm ${
                alert.type === "warning"
                  ? "bg-warning/5 text-warning"
                  : alert.type === "info"
                  ? "bg-primary/5 text-primary"
                  : "bg-success/5 text-success"
              }`}
            >
              {alert.type === "warning" ? (
                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
              ) : (
                <Bell className="w-4 h-4 mt-0.5 shrink-0" />
              )}
              <span>{alert.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent Grades */}
        <div className="portal-card">
          <h2 className="font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Recent Grades
          </h2>
          <div className="space-y-3">
            {recentGrades.map((g) => (
              <div key={g.subject} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <span className="text-sm text-foreground">{g.subject}</span>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">{g.score}</span>
                  <span className="badge-success">{g.grade}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="portal-card">
          <h2 className="font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Upcoming Events
          </h2>
          <div className="space-y-3">
            {events.map((e) => (
  <div key={e.id} className="flex items-start gap-3 p-3 rounded-lg bg-accent/50">
    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
      <Clock className="w-5 h-5 text-primary" />
    </div>

    <div>
      <p className="text-sm font-medium text-foreground">{e.title}</p>
      <p className="text-xs text-muted-foreground">
        {new Date(e.date).toLocaleDateString()} • {e.time}
      </p>
    </div>
  </div>
))}
          </div>
        </div>
      </div>
    </div>
  );
}
