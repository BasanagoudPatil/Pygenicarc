import { Shield, Award, MessageSquare } from "lucide-react";

const behaviorLog = [
  { date: "Jan 22, 2026", type: "Positive", description: "Helped a classmate with math homework", teacher: "Mr. Anderson" },
  { date: "Jan 20, 2026", type: "Positive", description: "Excellent participation in group discussion", teacher: "Mrs. Smith" },
  { date: "Jan 18, 2026", type: "Observation", description: "Reminded to keep phone in locker during class", teacher: "Ms. Patel" },
  { date: "Jan 15, 2026", type: "Positive", description: "Volunteered for classroom cleanup", teacher: "Coach Brown" },
  { date: "Jan 12, 2026", type: "Observation", description: "Late to class by 5 minutes", teacher: "Mr. Davis" },
];

const achievements = [
  { title: "Star Student", description: "Consistent A grades for 3 months", icon: "⭐" },
  { title: "Team Player", description: "Outstanding group project collaboration", icon: "🤝" },
  { title: "Science Whiz", description: "Top score in science quiz", icon: "🔬" },
  { title: "Perfect Attendance", description: "No absences in December", icon: "📅" },
];

const remarks = [
  { teacher: "Mr. Anderson", subject: "Mathematics", remark: "Emma is a pleasure to have in class. She's attentive and always willing to help peers.", date: "Jan 22" },
  { teacher: "Ms. Patel", subject: "Science", remark: "Shows genuine curiosity. Needs to manage phone usage better during lab hours.", date: "Jan 20" },
  { teacher: "Mrs. Smith", subject: "English", remark: "Strong creative writing skills. Encourage more reading at home.", date: "Jan 18" },
];

const typeColor = (t: string) => (t === "Positive" ? "badge-success" : "badge-warning");

export default function BehaviorPage() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="page-title">Behavior & Discipline</h1>
        <p className="page-subtitle">Emma Johnson — Conduct and achievements</p>
      </div>

      {/* Achievement Badges */}
      <div className="portal-card">
        <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-primary" />
          Achievement Badges
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {achievements.map((a) => (
            <div key={a.title} className="text-center p-4 rounded-xl bg-accent/50 border border-border">
              <div className="text-3xl mb-2">{a.icon}</div>
              <p className="text-sm font-semibold text-foreground">{a.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{a.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Behavior Log */}
      <div className="portal-card overflow-x-auto">
        <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          Behavior Log
        </h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-2 text-muted-foreground font-medium">Date</th>
              <th className="text-center py-3 px-2 text-muted-foreground font-medium">Type</th>
              <th className="text-left py-3 px-2 text-muted-foreground font-medium">Description</th>
              <th className="text-left py-3 px-2 text-muted-foreground font-medium">Teacher</th>
            </tr>
          </thead>
          <tbody>
            {behaviorLog.map((b, i) => (
              <tr key={i} className="border-b border-border last:border-0">
                <td className="py-3 px-2 text-muted-foreground whitespace-nowrap">{b.date}</td>
                <td className="py-3 px-2 text-center"><span className={typeColor(b.type)}>{b.type}</span></td>
                <td className="py-3 px-2 text-foreground">{b.description}</td>
                <td className="py-3 px-2 text-muted-foreground whitespace-nowrap">{b.teacher}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Teacher Remarks */}
      <div className="portal-card">
        <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary" />
          Teacher Remarks on Conduct
        </h2>
        <div className="space-y-4">
          {remarks.map((r, i) => (
            <div key={i} className="p-4 rounded-lg bg-accent/50 border border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-foreground">{r.teacher} <span className="font-normal text-muted-foreground">— {r.subject}</span></p>
                <span className="text-xs text-muted-foreground">{r.date}</span>
              </div>
              <p className="text-sm text-muted-foreground">{r.remark}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
