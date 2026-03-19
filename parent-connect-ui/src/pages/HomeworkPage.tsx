import { BookOpen, Download, Calendar } from "lucide-react";

const homework = [
  { subject: "Mathematics", title: "Chapter 12 - Algebra Problems", due: "Jan 25, 2026", status: "Pending" },
  { subject: "Science", title: "Lab Report: Chemical Reactions", due: "Jan 26, 2026", status: "Submitted" },
  { subject: "English", title: "Essay: My Favorite Book", due: "Jan 24, 2026", status: "Submitted" },
  { subject: "History", title: "Timeline of World War II", due: "Jan 28, 2026", status: "Pending" },
  { subject: "Art", title: "Landscape Watercolor Painting", due: "Jan 30, 2026", status: "Pending" },
];

const materials = [
  { title: "Math Workbook Chapter 12", type: "PDF", size: "2.4 MB" },
  { title: "Science Lab Guidelines", type: "PDF", size: "1.1 MB" },
  { title: "English Reading List", type: "DOCX", size: "340 KB" },
  { title: "History Reference Notes", type: "PDF", size: "3.2 MB" },
];

export default function HomeworkPage() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="page-title">Assignment & Learning</h1>
        <p className="page-subtitle">Track assignments and access study materials</p>
      </div>

      {/* Homework Cards */}
      <div className="space-y-3">
        <h2 className="font-heading font-semibold text-foreground flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" />
          Daily Assignments
        </h2>
        {homework.map((h, i) => (
          <div key={i} className="portal-card flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="badge-info">{h.subject}</span>
                <span className={h.status === "Submitted" ? "badge-success" : "badge-warning"}>
                  {h.status}
                </span>
              </div>
              <p className="text-sm font-medium text-foreground">{h.title}</p>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <Calendar className="w-3 h-3" /> Due: {h.due}
              </p>
            </div>
            {h.status === "Pending" && (
              <button className="text-xs font-medium text-primary border border-primary/30 rounded-lg px-3 py-1.5 hover:bg-primary/5 transition-colors self-start">
                View Details
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Study Materials */}
      <div className="portal-card">
        <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
          <Download className="w-5 h-5 text-primary" />
          Study Materials
        </h2>
        <div className="space-y-3">
          {materials.map((m, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
              <div>
                <p className="text-sm font-medium text-foreground">{m.title}</p>
                <p className="text-xs text-muted-foreground">{m.type} • {m.size}</p>
              </div>
              <button className="flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                <Download className="w-4 h-4" /> Download
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
