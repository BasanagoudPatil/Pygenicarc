import { MessageSquare, Bell, Users, Send } from "lucide-react";
import { useState } from "react";

const messages = [
  { from: "Ms. Patel", role: "Science Teacher", text: "Emma did great in today's lab. She showed excellent understanding.", time: "10:30 AM", incoming: true },
  { from: "You", role: "", text: "Thank you! She was really excited about the experiment.", time: "10:45 AM", incoming: false },
  { from: "Ms. Patel", role: "Science Teacher", text: "We have a field trip next week. Please sign the permission form.", time: "11:00 AM", incoming: true },
];

const announcements = [
  { title: "Winter Break Schedule", date: "Jan 20, 2026", text: "School will be closed from Feb 14-22 for winter break." },
  { title: "Annual Day Preparations", date: "Jan 18, 2026", text: "Students are encouraged to participate in annual day cultural events." },
  { title: "New Library Books", date: "Jan 15, 2026", text: "The school library has added 200+ new titles. Check the catalog." },
];

const notifications = [
  { text: "Ms. Patel sent a new message", time: "2 mins ago", read: false },
  { text: "Science field trip permission form shared", time: "1 hour ago", read: false },
  { text: "Grade update: Mathematics A+", time: "3 hours ago", read: true },
  { text: "Fee payment reminder", time: "1 day ago", read: true },
];

export default function CommunicationPage() {
  const [msg, setMsg] = useState("");

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="page-title">Communication</h1>
        <p className="page-subtitle">Messages, announcements, and notifications</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Chat */}
        <div className="portal-card flex flex-col h-[420px]">
          <h2 className="font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            Direct Messages
          </h2>
          <div className="flex-1 overflow-y-auto space-y-3 mb-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.incoming ? "justify-start" : "justify-end"}`}>
                <div className={`max-w-[80%] p-3 rounded-xl text-sm ${
                  m.incoming ? "bg-accent text-foreground" : "bg-primary text-primary-foreground"
                }`}>
                  {m.incoming && <p className="text-xs font-semibold mb-1">{m.from}</p>}
                  <p>{m.text}</p>
                  <p className={`text-xs mt-1 ${m.incoming ? "text-muted-foreground" : "text-primary-foreground/70"}`}>{m.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 px-3 py-2 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button className="p-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="portal-card">
          <h2 className="font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" />
            Notifications
          </h2>
          <div className="space-y-2">
            {notifications.map((n, i) => (
              <div key={i} className={`flex items-start gap-3 p-3 rounded-lg text-sm ${!n.read ? "bg-primary/5" : ""}`}>
                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${!n.read ? "bg-primary" : "bg-border"}`} />
                <div className="flex-1">
                  <p className={`text-sm ${!n.read ? "font-medium text-foreground" : "text-muted-foreground"}`}>{n.text}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Announcements */}
      <div className="portal-card">
        <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-primary" />
          School Announcements
        </h2>
        <div className="space-y-4">
          {announcements.map((a, i) => (
            <div key={i} className="p-4 rounded-lg bg-accent/50 border border-border">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-semibold text-foreground">{a.title}</p>
                <span className="text-xs text-muted-foreground">{a.date}</span>
              </div>
              <p className="text-sm text-muted-foreground">{a.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Parent Group Discussion */}
      <div className="portal-card">
        <h2 className="font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
          <Users className="w-5 h-5 text-primary" />
          Parent Group Discussion
        </h2>
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-accent/50">
            <p className="text-xs font-semibold text-foreground">David Miller <span className="font-normal text-muted-foreground">• 2 hours ago</span></p>
            <p className="text-sm text-muted-foreground mt-1">Does anyone know if the science fair is mandatory this year?</p>
          </div>
          <div className="p-3 rounded-lg bg-accent/50">
            <p className="text-xs font-semibold text-foreground">Lisa Chen <span className="font-normal text-muted-foreground">• 1 hour ago</span></p>
            <p className="text-sm text-muted-foreground mt-1">Yes, it's part of the grade 8 curriculum. My son is doing a project on renewable energy.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
