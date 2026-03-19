import { GraduationCap, MessageSquare, Download } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useState } from "react";
import schoolLogo from "../assets/school-logo.png";

const semesterData = {
  "Semester 1": [
    { subject: "Mathematics", grade: "A+", obtained: 95, total: 100, result: "Pass", teacher: "Mr. Anderson" },
    { subject: "Science", grade: "A", obtained: 89, total: 100, result: "Pass", teacher: "Ms. Patel" },
    { subject: "English", grade: "B+", obtained: 82, total: 100, result: "Pass", teacher: "Mrs. Smith" },
    { subject: "History", grade: "A", obtained: 91, total: 100, result: "Pass", teacher: "Mr. Davis" },
    { subject: "Art", grade: "A+", obtained: 97, total: 100, result: "Pass", teacher: "Ms. Lee" },
    { subject: "Physical Ed.", grade: "B", obtained: 78, total: 100, result: "Pass", teacher: "Coach Brown" },
  ],
  "Semester 2": [
    { subject: "Mathematics", grade: "A", obtained: 92, total: 100, result: "Pass", teacher: "Mr. Anderson" },
    { subject: "Science", grade: "A+", obtained: 96, total: 100, result: "Pass", teacher: "Ms. Patel" },
    { subject: "English", grade: "A", obtained: 88, total: 100, result: "Pass", teacher: "Mrs. Smith" },
    { subject: "History", grade: "B+", obtained: 85, total: 100, result: "Pass", teacher: "Mr. Davis" },
    { subject: "Art", grade: "A", obtained: 90, total: 100, result: "Pass", teacher: "Ms. Lee" },
    { subject: "Physical Ed.", grade: "A", obtained: 91, total: 100, result: "Pass", teacher: "Coach Brown" },
  ],
  "Semester 3": [
    { subject: "Mathematics", grade: "A+", obtained: 98, total: 100, result: "Pass", teacher: "Mr. Anderson" },
    { subject: "Science", grade: "A", obtained: 93, total: 100, result: "Pass", teacher: "Ms. Patel" },
    { subject: "English", grade: "B+", obtained: 84, total: 100, result: "Pass", teacher: "Mrs. Smith" },
    { subject: "History", grade: "A", obtained: 89, total: 100, result: "Pass", teacher: "Mr. Davis" },
    { subject: "Art", grade: "A+", obtained: 95, total: 100, result: "Pass", teacher: "Ms. Lee" },
    { subject: "Physical Ed.", grade: "B+", obtained: 86, total: 100, result: "Pass", teacher: "Coach Brown" },
  ],
  "Semester 4": [
    { subject: "Mathematics", grade: "A", obtained: 90, total: 100, result: "Pass", teacher: "Mr. Anderson" },
    { subject: "Science", grade: "B+", obtained: 87, total: 100, result: "Pass", teacher: "Ms. Patel" },
    { subject: "English", grade: "A", obtained: 91, total: 100, result: "Pass", teacher: "Mrs. Smith" },
    { subject: "History", grade: "A+", obtained: 94, total: 100, result: "Pass", teacher: "Mr. Davis" },
    { subject: "Art", grade: "B+", obtained: 83, total: 100, result: "Pass", teacher: "Ms. Lee" },
    { subject: "Physical Ed.", grade: "A", obtained: 89, total: 100, result: "Pass", teacher: "Coach Brown" },
  ],
  "Semester 5": [
    { subject: "Mathematics", grade: "A+", obtained: 96, total: 100, result: "Pass", teacher: "Mr. Anderson" },
    { subject: "Science", grade: "A", obtained: 90, total: 100, result: "Pass", teacher: "Ms. Patel" },
    { subject: "English", grade: "A+", obtained: 94, total: 100, result: "Pass", teacher: "Mrs. Smith" },
    { subject: "History", grade: "B", obtained: 80, total: 100, result: "Pass", teacher: "Mr. Davis" },
    { subject: "Art", grade: "A", obtained: 92, total: 100, result: "Pass", teacher: "Ms. Lee" },
    { subject: "Physical Ed.", grade: "B+", obtained: 85, total: 100, result: "Pass", teacher: "Coach Brown" },
  ],
  "Semester 6": [
    { subject: "Mathematics", grade: "A", obtained: 93, total: 100, result: "Pass", teacher: "Mr. Anderson" },
    { subject: "Science", grade: "A+", obtained: 97, total: 100, result: "Pass", teacher: "Ms. Patel" },
    { subject: "English", grade: "B+", obtained: 86, total: 100, result: "Pass", teacher: "Mrs. Smith" },
    { subject: "History", grade: "A", obtained: 88, total: 100, result: "Pass", teacher: "Mr. Davis" },
    { subject: "Art", grade: "A+", obtained: 98, total: 100, result: "Pass", teacher: "Ms. Lee" },
    { subject: "Physical Ed.", grade: "A", obtained: 90, total: 100, result: "Pass", teacher: "Coach Brown" },
  ],
  "Semester 7": [
    { subject: "Mathematics", grade: "A+", obtained: 99, total: 100, result: "Pass", teacher: "Mr. Anderson" },
    { subject: "Science", grade: "A", obtained: 94, total: 100, result: "Pass", teacher: "Ms. Patel" },
    { subject: "English", grade: "A", obtained: 91, total: 100, result: "Pass", teacher: "Mrs. Smith" },
    { subject: "History", grade: "A+", obtained: 95, total: 100, result: "Pass", teacher: "Mr. Davis" },
    { subject: "Art", grade: "A", obtained: 89, total: 100, result: "Pass", teacher: "Ms. Lee" },
    { subject: "Physical Ed.", grade: "B+", obtained: 87, total: 100, result: "Pass", teacher: "Coach Brown" },
  ],
  "Semester 8": [
    { subject: "Mathematics", grade: "A+", obtained: 97, total: 100, result: "Pass", teacher: "Mr. Anderson" },
    { subject: "Science", grade: "A+", obtained: 98, total: 100, result: "Pass", teacher: "Ms. Patel" },
    { subject: "English", grade: "A+", obtained: 96, total: 100, result: "Pass", teacher: "Mrs. Smith" },
    { subject: "History", grade: "A", obtained: 92, total: 100, result: "Pass", teacher: "Mr. Davis" },
    { subject: "Art", grade: "A+", obtained: 99, total: 100, result: "Pass", teacher: "Ms. Lee" },
    { subject: "Physical Ed.", grade: "A", obtained: 93, total: 100, result: "Pass", teacher: "Coach Brown" },
  ],
};

const semesters = Object.keys(semesterData);

const feedback = [
  { teacher: "Mr. Anderson", subject: "Mathematics", comment: "Emma shows excellent problem-solving skills. Keep up the great work!", date: "Jan 20, 2026" },
  { teacher: "Ms. Patel", subject: "Science", comment: "Good progress in lab work. Could participate more in class discussions.", date: "Jan 18, 2026" },
  { teacher: "Mrs. Smith", subject: "English", comment: "Strong writing skills but needs to work on grammar fundamentals.", date: "Jan 15, 2026" },
];

export default function AcademicsPage() {
  const [selectedSemester, setSelectedSemester] = useState("Semester 1");
  const grades = semesterData[selectedSemester as keyof typeof semesterData];
  const chartData = grades.map((g) => ({ name: g.subject.slice(0, 4), score: g.obtained }));

  const handleDownloadPDF = () => {
    const doc = new jsPDF();

    // Add school logo
    try {
      doc.addImage(schoolLogo, 'PNG', 14, 10, 25, 25);
    } catch (e) {
      // If logo fails to load, continue without it
    }

    // School header
    doc.setFontSize(22);
    doc.setTextColor(30, 136, 229); // #1E88E5
    doc.text("Global Heights International School", 45, 20);
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text("Academic Excellence | Character Building | Global Vision", 45, 28);
    
    doc.setFontSize(10);
    doc.text("123 Education Lane, Knowledge City, State - 123456", 45, 34);
    doc.text("Phone: +91 12345 67890 | Email: info@globalheights.edu", 45, 39);

    // Divider line
    doc.setDrawColor(30, 136, 229);
    doc.setLineWidth(0.5);
    doc.line(14, 45, 196, 45);

    // Report title
    doc.setFontSize(18);
    doc.setTextColor(30, 136, 229);
    doc.text("Student Academic Report", 14, 58);

    // Student info section
    doc.setFontSize(11);
    doc.setTextColor(60);
    doc.text("Student Name:", 14, 70);
    doc.setFontSize(11);
    doc.setTextColor(0);
    doc.text("Emma Johnson", 45, 70);
    
    doc.setFontSize(11);
    doc.setTextColor(60);
    doc.text("Grade:", 14, 78);
    doc.setFontSize(11);
    doc.setTextColor(0);
    doc.text("Grade 8 - Section A", 45, 78);

    doc.setFontSize(11);
    doc.setTextColor(60);
    doc.text("Academic Year:", 110, 70);
    doc.setFontSize(11);
    doc.setTextColor(0);
    doc.text("2025-2026", 145, 70);
    
    doc.setFontSize(11);
    doc.setTextColor(60);
    doc.text("Semester:", 110, 78);
    doc.setFontSize(11);
    doc.setTextColor(0);
    doc.text(selectedSemester, 145, 78);

    // Divider line
    doc.setDrawColor(200);
    doc.setLineWidth(0.3);
    doc.line(14, 85, 196, 85);

    // AutoTable for Grades
    const tableData = grades.map(g => [g.subject, g.total.toString(), g.obtained.toString(), g.result, g.grade]);

    autoTable(doc, {
      startY: 92,
      head: [["Subject", "Total Marks", "Marks Obtained", "Result", "Grade"]],
      body: tableData,
      theme: "grid",
      styles: { 
        fontSize: 10,
        cellPadding: 4,
        valign: 'middle'
      },
      headStyles: { 
        fillColor: [30, 136, 229], // #1E88E5
        textColor: 255,
        fontStyle: 'bold',
        fontSize: 11
      },
      alternateRowStyles: {
        fillColor: [240, 248, 255]
      },
      columnStyles: {
        0: { cellWidth: 50 },
        1: { cellWidth: 30, halign: 'center' },
        2: { cellWidth: 35, halign: 'center' },
        3: { cellWidth: 25, halign: 'center' },
        4: { cellWidth: 20, halign: 'center' }
      }
    });

    // Calculate total and average
    const totalMarks = grades.reduce((sum, g) => sum + g.total, 0);
    const obtainedMarks = grades.reduce((sum, g) => sum + g.obtained, 0);
    const percentage = ((obtainedMarks / totalMarks) * 100).toFixed(1);
    const finalY = (doc as any).lastAutoTable.finalY + 10;

    // Summary section
    doc.setFillColor(240, 248, 255);
    doc.roundedRect(14, finalY, 182, 25, 2, 2, 'F');
    
    doc.setFontSize(11);
    doc.setTextColor(60);
    doc.text("Performance Summary", 20, finalY + 8);
    
    doc.setFontSize(10);
    doc.text(`Total Subjects: ${grades.length}`, 20, finalY + 16);
    doc.text(`Total Marks: ${obtainedMarks}/${totalMarks}`, 80, finalY + 16);
    doc.text(`Percentage: ${percentage}%`, 140, finalY + 16);

    // Footer
    doc.setFontSize(9);
    doc.setTextColor(150);
    doc.text("This is a computer-generated document. No signature required.", 105, 285, { align: 'center' });
    doc.text("Generated by Parent Connect Portal", 105, 290, { align: 'center' });

    doc.save(`Academic_Report_${selectedSemester.replace(' ', '_')}.pdf`);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="page-title">Academics</h1>
        <p className="page-subtitle">Emma Johnson — Grade 8 performance overview</p>
      </div>

      {/* Performance Chart */}
      <div className="portal-card">
        <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-primary" />
          Performance Overview
        </h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214 20% 90%)" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="hsl(215 15% 50%)" />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} stroke="hsl(215 15% 50%)" />
              <Tooltip
                contentStyle={{
                  borderRadius: "0.75rem",
                  border: "1px solid hsl(214 20% 90%)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                }}
              />
              <Bar dataKey="score" fill="hsl(210 79% 51%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Grades Table */}
      <div className="portal-card overflow-x-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
          <h2 className="font-heading font-semibold text-foreground">Subject-wise Grades</h2>
          <div className="flex flex-row items-center gap-3 w-full sm:w-auto">
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-foreground font-medium text-sm focus:outline-none focus:ring-2 focus:ring-[#1E88E5] focus:border-transparent shadow-sm min-w-[160px]"
              style={{ color: '#1E88E5' }}
              aria-label="Select semester"
            >
              {semesters.map((semester) => (
                <option key={semester} value={semester}>
                  {semester}
                </option>
              ))}
            </select>
            <button
              onClick={handleDownloadPDF}
              className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md transition-colors text-sm font-medium whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              Download Report
            </button>
          </div>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-2 text-muted-foreground font-medium">Subject</th>
              <th className="text-center py-3 px-2 text-muted-foreground font-medium">Total</th>
              <th className="text-center py-3 px-2 text-muted-foreground font-medium">Obtained</th>
              <th className="text-center py-3 px-2 text-muted-foreground font-medium">Result</th>
              <th className="text-center py-3 px-2 text-muted-foreground font-medium">Grade</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((g) => (
              <tr key={g.subject} className="border-b border-border last:border-0">
                <td className="py-3 px-2 font-medium text-foreground">{g.subject}</td>
                <td className="py-3 px-2 text-center text-muted-foreground">{g.total}</td>
                <td className="py-3 px-2 text-center text-foreground">{g.obtained}</td>
                <td className="py-3 px-2 text-center">
                  <span className={g.result === "Pass" ? "text-green-600 font-medium" : "text-red-500 font-medium"}>
                    {g.result}
                  </span>
                </td>
                <td className="py-3 px-2 text-center">
                  <span className="badge-success">{g.grade}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Teacher Feedback */}
      <div className="portal-card">
        <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary" />
          Teacher Feedback
        </h2>
        <div className="space-y-4">
          {feedback.map((f, i) => (
            <div key={i} className="p-4 rounded-lg bg-accent/50 border border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-foreground">{f.teacher} <span className="font-normal text-muted-foreground">— {f.subject}</span></p>
                <span className="text-xs text-muted-foreground">{f.date}</span>
              </div>
              <p className="text-sm text-muted-foreground">{f.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
