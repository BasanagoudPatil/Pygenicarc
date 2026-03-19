import { useState, useEffect } from "react";
import { Calendar as CalendarIcon, MapPin, Clock } from "lucide-react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { format, isSameDay } from "date-fns";

export default function EventsPage() {

    const [events, setEvents] = useState<any[]>([]);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

    useEffect(() => {
 fetch("http://127.0.0.1:8000/api/events/")
   .then(res => res.json())
   .then(data => {
       console.log("Events API Data:", data);
       const formattedEvents = data.map(event => ({
           ...event,
           date: new Date(event.date)
       }));
       setEvents(formattedEvents);
   })
   .catch(err => console.error(err));
}, []);

    const eventDates = events.map(event => event.date);

    const selectedEvents = events.filter(
        (event) => selectedDate && isSameDay(event.date, selectedDate)
    );

    return (
        <div className="space-y-6 max-w-6xl mx-auto animate-fade-in">
            <div>
                <h1 className="page-title">Events Calendar</h1>
                <p className="page-subtitle">Stay updated with school activities and important dates</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Calendar */}
                <div className="portal-card lg:col-span-1 border border-border">
                    <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
                        <CalendarIcon className="w-5 h-5 text-primary" />
                        Calendar
                    </h2>

                    <div className="flex justify-center bg-accent/30 rounded-lg p-2">
                        <DayPicker
                            mode="single"
                            selected={selectedDate}
                            onSelect={setSelectedDate}
                            modifiers={{ hasEvent: eventDates }}
                            modifiersClassNames={{
                                hasEvent: "bg-primary/20 text-primary font-bold rounded-full",
                                selected: "bg-primary text-primary-foreground font-bold rounded-full",
                            }}
                            className="text-sm font-sans"
                        />
                    </div>

                    <div className="mt-4 border-t border-border pt-4">
                        <h3 className="text-sm font-semibold mb-2">
                            Events on {selectedDate ? format(selectedDate, "MMM d, yyyy") : "Selected Date"}
                        </h3>

                        {selectedEvents.length > 0 ? (
                            <ul className="space-y-3">
                                {selectedEvents.map(event => (
                                    <li key={event.id} className="p-3 bg-accent rounded-md border-l-4 border-primary">
                                        <p className="font-medium text-sm text-foreground">{event.title}</p>
                                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                                            <Clock className="w-3 h-3" /> {event.time}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-muted-foreground italic">
                                No events scheduled for this day.
                            </p>
                        )}
                    </div>
                </div>

                {/* Event List */}
                <div className="portal-card lg:col-span-2">
                    <h2 className="font-heading font-semibold text-foreground mb-4">
                        Upcoming Events
                    </h2>

                    <div className="space-y-4">

                        {events.map((event) => (

                            <div
                                key={event.id}
                                className={`p-5 rounded-xl border border-border bg-card shadow-sm hover:shadow-md transition-shadow cursor-pointer ${
                                    selectedDate && isSameDay(event.date, selectedDate)
                                        ? "ring-2 ring-primary border-transparent"
                                        : ""
                                }`}
                                onClick={() => setSelectedDate(event.date)}
                            >

                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

                                    <div>

                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-accent uppercase">
                                                {event.type}
                                            </span>

                                            <span className="text-sm font-medium text-primary">
                                                {format(event.date, "MMM d, yyyy")}
                                            </span>
                                        </div>

                                        <h3 className="text-lg font-bold text-foreground">
                                            {event.title}
                                        </h3>

                                        <p className="text-sm text-muted-foreground">
                                            {event.description}
                                        </p>

                                    </div>

                                    <div className="flex flex-col gap-2 min-w-[150px] bg-accent/50 p-3 rounded-lg">

                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Clock className="w-4 h-4 text-primary" />
                                            {event.time}
                                        </div>

                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <MapPin className="w-4 h-4 text-primary" />
                                            {event.location}
                                        </div>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>
                </div>
            </div>
        </div>
    );
}