import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { ScheduleCalendar } from "./ScheduleCalendar";
import { ScheduleViews } from "./ScheduleViews";

type ViewType = "day" | "week" | "month" | "list";

export const DoctorScheduleComponent = () => {
  const [activeView, setActiveView] = useState<ViewType>("list");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedDoctor, setSelectedDoctor] = useState("all");

  const doctors = [
    { value: "all", label: "All Doctors" },
    { value: "sarah", label: "Dr. Sarah Johnson" },
    { value: "michael", label: "Dr. Michael Chen" },
    { value: "lisa", label: "Dr. Lisa Patel" },
    { value: "james", label: "Dr. James Wilson" },
    { value: "emily", label: "Dr. Emily Rodriguez" },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link to="/dashboard">
          <Button variant="ghost" size="sm" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Doctor Schedule</h1>
          <p className="text-muted-foreground">Manage and view doctor schedules and appointments.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex gap-6">
        {/* Left Panel - Calendar */}
        <div className="w-80 bg-white rounded-2xl shadow-sm p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-foreground mb-2">Calendar</h2>
            <p className="text-sm text-muted-foreground">Select a date to view schedules.</p>
          </div>

          <ScheduleCalendar 
            selectedDate={selectedDate}
            onDateSelect={setSelectedDate}
          />

          <div className="mt-6">
            <label className="block text-sm font-medium text-foreground mb-2">
              Filter by Doctor
            </label>
            <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {doctors.map((doctor) => (
                  <SelectItem key={doctor.value} value={doctor.value}>
                    {doctor.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button className="w-full mt-4 bg-gray-600 hover:bg-gray-700 text-white flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Appointment
          </Button>
        </div>

        {/* Right Panel - Schedule Views */}
        <div className="flex-1 bg-white rounded-2xl shadow-sm">
          {/* View Tabs and Date Navigation */}
          <div className="flex items-center justify-between p-6 border-b">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActiveView("day")}
                className={`px-3 py-1 text-sm font-medium rounded ${
                  activeView === "day" 
                    ? "text-foreground border-b-2 border-primary" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Day
              </button>
              <button
                onClick={() => setActiveView("week")}
                className={`px-3 py-1 text-sm font-medium rounded ${
                  activeView === "week" 
                    ? "text-foreground border-b-2 border-primary" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Week
              </button>
              <button
                onClick={() => setActiveView("month")}
                className={`px-3 py-1 text-sm font-medium rounded ${
                  activeView === "month" 
                    ? "text-foreground border-b-2 border-primary" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Month
              </button>
              <button
                onClick={() => setActiveView("list")}
                className={`px-3 py-1 text-sm font-medium rounded ${
                  activeView === "list" 
                    ? "text-foreground border-b-2 border-primary" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                List
              </button>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm font-medium px-2">August 29, 2025</span>
              <Button variant="ghost" size="sm">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Schedule Content */}
          <ScheduleViews 
            activeView={activeView}
            selectedDate={selectedDate}
            selectedDoctor={selectedDoctor}
          />
        </div>
      </div>
    </div>
  );
};