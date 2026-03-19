import { CreditCard, CheckCircle, Clock, AlertTriangle } from "lucide-react";

const feeOverview = [
  { term: "Term 1 Tuition", amount: "$1,200.00", status: "Paid", date: "Sep 1, 2025" },
  { term: "Term 2 Tuition", amount: "$1,200.00", status: "Paid", date: "Dec 1, 2025" },
  { term: "Term 3 Tuition", amount: "$1,200.00", status: "Outstanding", date: "Mar 1, 2026" },
  { term: "Activity Fee", amount: "$150.00", status: "Outstanding", date: "Jan 15, 2026" },
  { term: "Lab Fee", amount: "$100.00", status: "Paid", date: "Sep 15, 2025" },
];

const paymentHistory = [
  { id: "PAY-2025-001", date: "Sep 1, 2025", amount: "$1,200.00", method: "Credit Card", status: "Success" },
  { id: "PAY-2025-002", date: "Sep 15, 2025", amount: "$100.00", method: "Bank Transfer", status: "Success" },
  { id: "PAY-2025-003", date: "Dec 1, 2025", amount: "$1,200.00", method: "Credit Card", status: "Success" },
];

export default function FeesPage() {
  const totalDue = 1350;
  const totalPaid = 2500;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="page-title">Fees & Payments</h1>
        <p className="page-subtitle">Manage school fee payments</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat-card">
          <div className="stat-icon bg-success/10">
            <CheckCircle className="w-6 h-6 text-success" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Paid</p>
            <p className="text-2xl font-bold text-foreground">${totalPaid.toLocaleString()}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon bg-destructive/10">
            <AlertTriangle className="w-6 h-6 text-destructive" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Outstanding</p>
            <p className="text-2xl font-bold text-foreground">${totalDue.toLocaleString()}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon bg-primary/10">
            <Clock className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Next Due Date</p>
            <p className="text-lg font-bold text-foreground">Mar 1, 2026</p>
          </div>
        </div>
      </div>

      {/* Fee Overview */}
      <div className="portal-card overflow-x-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-semibold text-foreground flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-primary" />
            Fee Overview
          </h2>
          <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
            Pay Now
          </button>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-2 text-muted-foreground font-medium">Description</th>
              <th className="text-right py-3 px-2 text-muted-foreground font-medium">Amount</th>
              <th className="text-center py-3 px-2 text-muted-foreground font-medium">Due Date</th>
              <th className="text-center py-3 px-2 text-muted-foreground font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {feeOverview.map((f, i) => (
              <tr key={i} className="border-b border-border last:border-0">
                <td className="py-3 px-2 text-foreground font-medium">{f.term}</td>
                <td className="py-3 px-2 text-right text-foreground">{f.amount}</td>
                <td className="py-3 px-2 text-center text-muted-foreground">{f.date}</td>
                <td className="py-3 px-2 text-center">
                  <span className={f.status === "Paid" ? "badge-success" : "badge-danger"}>{f.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Payment History */}
      <div className="portal-card overflow-x-auto">
        <h2 className="font-heading font-semibold text-foreground mb-4">Payment History</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-2 text-muted-foreground font-medium">Ref ID</th>
              <th className="text-left py-3 px-2 text-muted-foreground font-medium">Date</th>
              <th className="text-right py-3 px-2 text-muted-foreground font-medium">Amount</th>
              <th className="text-left py-3 px-2 text-muted-foreground font-medium">Method</th>
              <th className="text-center py-3 px-2 text-muted-foreground font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {paymentHistory.map((p) => (
              <tr key={p.id} className="border-b border-border last:border-0">
                <td className="py-3 px-2 text-foreground font-mono text-xs">{p.id}</td>
                <td className="py-3 px-2 text-muted-foreground">{p.date}</td>
                <td className="py-3 px-2 text-right text-foreground">{p.amount}</td>
                <td className="py-3 px-2 text-muted-foreground">{p.method}</td>
                <td className="py-3 px-2 text-center"><span className="badge-success">{p.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
