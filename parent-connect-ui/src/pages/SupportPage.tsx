import { HelpCircle, Headphones, Calendar, Send } from "lucide-react";

export default function SupportPage() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="page-title">Support</h1>
        <p className="page-subtitle">Get help from counselors or technical support</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Counselor Appointment */}
        <div className="portal-card">
          <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Request Counselor Appointment
          </h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Student Name</label>
              <input
                type="text"
                defaultValue="Emma Johnson"
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Preferred Date</label>
              <input
                type="date"
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Reason</label>
              <select className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                <option>Academic guidance</option>
                <option>Behavioral concern</option>
                <option>Social/emotional support</option>
                <option>Career counseling</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Additional Notes</label>
              <textarea
                rows={3}
                placeholder="Describe your concern..."
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
            </div>
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Send className="w-4 h-4" />
              Submit Request
            </button>
          </form>
        </div>

        {/* Technical Support */}
        <div className="portal-card">
          <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <Headphones className="w-5 h-5 text-primary" />
            Technical Support
          </h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Your Name</label>
              <input
                type="text"
                defaultValue="Sarah Johnson"
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
              <input
                type="email"
                defaultValue="sarah.johnson@email.com"
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Issue Category</label>
              <select className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                <option>Login issues</option>
                <option>Portal not loading</option>
                <option>Incorrect data displayed</option>
                <option>Payment issues</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Describe the Issue</label>
              <textarea
                rows={3}
                placeholder="Please describe the issue in detail..."
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
            </div>
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <HelpCircle className="w-4 h-4" />
              Submit Ticket
            </button>
          </form>
        </div>
      </div>

      {/* Contact info */}
      <div className="portal-card text-center">
        <p className="text-sm text-muted-foreground">
          Need immediate help? Call <span className="font-semibold text-foreground">+1 (555) 000-1234</span> or email{" "}
          <span className="font-semibold text-primary">support@brightfuture.edu</span>
        </p>
      </div>
    </div>
  );
}
