import { Bus, Clock, MapPin, AlertTriangle } from "lucide-react";

const routeDetails = {
  busNumber: "Bus #12",
  route: "Maple Street → Oak Avenue → School Campus",
  driver: "Mr. Robert Wilson",
  contact: "+1 (555) 123-4567",
  capacity: "32 / 40 seats",
};

const timings = [
  { stop: "Maple Street (Home)", pickup: "7:15 AM", drop: "3:45 PM" },
  { stop: "Pine Road Junction", pickup: "7:22 AM", drop: "3:38 PM" },
  { stop: "Oak Avenue Park", pickup: "7:30 AM", drop: "3:30 PM" },
  { stop: "Cedar Lane Library", pickup: "7:35 AM", drop: "3:25 PM" },
  { stop: "School Campus", pickup: "7:50 AM", drop: "3:15 PM" },
];

export default function TransportPage() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="page-title">Transport</h1>
        <p className="page-subtitle">Bus route and schedule information</p>
      </div>

      {/* Delay notification */}
      <div className="flex items-start gap-3 p-4 rounded-xl bg-warning/5 border border-warning/20">
        <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-foreground">Delay Notification</p>
          <p className="text-sm text-muted-foreground">Bus #12 is running approximately 10 minutes late due to road construction on Oak Avenue. Updated pickup: 7:25 AM.</p>
        </div>
      </div>

      {/* Route Details */}
      <div className="portal-card">
        <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
          <Bus className="w-5 h-5 text-primary" />
          Route Details
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Object.entries({
            "Bus Number": routeDetails.busNumber,
            "Route": routeDetails.route,
            "Driver": routeDetails.driver,
            "Contact": routeDetails.contact,
            "Capacity": routeDetails.capacity,
          }).map(([label, value]) => (
            <div key={label} className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="text-sm font-medium text-foreground">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Timings */}
      <div className="portal-card overflow-x-auto">
        <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          Pickup & Drop Timings
        </h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-2 text-muted-foreground font-medium">Stop</th>
              <th className="text-center py-3 px-2 text-muted-foreground font-medium">Pickup</th>
              <th className="text-center py-3 px-2 text-muted-foreground font-medium">Drop</th>
            </tr>
          </thead>
          <tbody>
            {timings.map((t) => (
              <tr key={t.stop} className="border-b border-border last:border-0">
                <td className="py-3 px-2 text-foreground font-medium">{t.stop}</td>
                <td className="py-3 px-2 text-center text-foreground">{t.pickup}</td>
                <td className="py-3 px-2 text-center text-foreground">{t.drop}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
