import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

type ViewType = "day" | "week" | "month" | "list";

interface ScheduleViewsProps {
  activeView: ViewType;
  selectedDate: Date;
  selectedDoctor: string;
}

interface Appointment {
  id: string;
  patient: string;
  doctor: string;
  time: string;
  duration: string;
  type: string;
  status: "Completed" | "Scheduled" | "Cancelled";
}

const appointments: Appointment[] = [
  {
    id: "1",
    patient: "Emily Davis",
    doctor: "Dr. Sarah Johnson",
    time: "10:00",
    duration: "11:00",
    type: "Emergency",
    status: "Completed"
  },
  {
    id: "2", 
    patient: "Emily Davis",
    doctor: "Dr. Lisa Patel",
    time: "11:00",
    duration: "12:00",
    type: "Check-up",
    status: "Completed"
  }
];

const getStatusColor = (status: Appointment["status"]) => {
  switch (status) {
    case "Completed":
      return "bg-green-100 text-green-800 hover:bg-green-100";
    case "Scheduled":
      return "bg-blue-100 text-blue-800 hover:bg-blue-100";
    case "Cancelled":
      return "bg-red-100 text-red-800 hover:bg-red-100";
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-100";
  }
};

export const ScheduleViews = ({ activeView, selectedDate, selectedDoctor }: ScheduleViewsProps) => {
  if (activeView === "list") {
    return (
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-1">Appointments List</h2>
          <p className="text-sm text-muted-foreground">All appointments for August 29, 2025 • All Doctors</p>
        </div>

        <div className="space-y-4">
          {appointments.map((appointment) => (
            <div key={appointment.id} className="flex items-center gap-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-medium text-foreground">{appointment.patient}</span>
                  <span className="text-sm text-muted-foreground">
                    {appointment.time} - {appointment.duration}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground">
                  {appointment.type}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="text-xs">
                      {appointment.doctor.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-muted-foreground">{appointment.doctor}</span>
                </div>
                
                <Badge className={getStatusColor(appointment.status)}>
                  {appointment.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeView === "day") {
    return (
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-1">Daily Schedule</h2>
          <p className="text-sm text-muted-foreground">Schedule for August 29, 2025 • All Doctors</p>
        </div>

        <div className="space-y-4">
          {/* Time slots */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <span className="text-sm font-medium">9:00 AM</span>
                <span className="text-sm text-muted-foreground">No appointments</span>
              </div>
              
              <div className="flex items-center justify-between py-3 border-b border-border">
                <span className="text-sm font-medium">10:00 AM</span>
                <span className="text-sm text-muted-foreground">No appointments</span>
              </div>

              <div className="relative py-3 border-b border-border">
                <span className="text-sm font-medium">11:00 AM</span>
                <div className="mt-2 p-3 bg-green-100 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium">Emily Davis</span>
                    <Badge variant="secondary" className="text-xs">Completed</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">10:00 - 11:00 • Emergency</div>
                  <div className="flex items-center gap-1 mt-1">
                    <Avatar className="h-4 w-4">
                      <AvatarFallback className="text-xs">SJ</AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-muted-foreground">Dr. Sarah Johnson</span>
                  </div>
                </div>
              </div>

              <div className="relative py-3 border-b border-border">
                <span className="text-sm font-medium">12:00 AM</span>
                <div className="mt-2 p-3 bg-green-100 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium">Emily Davis</span>
                    <Badge variant="secondary" className="text-xs">Completed</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">11:00 - 12:00 • Check-up</div>
                  <div className="flex items-center gap-1 mt-1">
                    <Avatar className="h-4 w-4">
                      <AvatarFallback className="text-xs">LP</AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-muted-foreground">Dr. Lisa Patel</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <span className="text-sm font-medium">01:00 PM</span>
                <span className="text-sm text-muted-foreground">No appointments</span>
              </div>
              
              <div className="flex items-center justify-between py-3 border-b border-border">
                <span className="text-sm font-medium">02:00 PM</span>
                <span className="text-sm text-muted-foreground">No appointments</span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-border">
                <span className="text-sm font-medium">03:00 PM</span>
                <span className="text-sm text-muted-foreground">No appointments</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeView === "week") {
    const weekDays = [
      { day: "Sunday", date: "Aug 24" },
      { day: "Monday", date: "Aug 25" },
      { day: "Tuesday", date: "Aug 26" },
      { day: "Wednesday", date: "Aug 27" },
      { day: "Thursday", date: "Aug 28" },
      { day: "Friday", date: "Aug 29" },
      { day: "Saturday", date: "Aug 30" }
    ];

    return (
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-1">Weekly Schedule</h2>
          <p className="text-sm text-muted-foreground">Week of August 24 - August 30, 2025</p>
          <div className="flex items-center gap-4 mt-4">
            <button className="text-sm text-muted-foreground hover:text-foreground">← Previous Week</button>
            <button className="text-sm text-muted-foreground hover:text-foreground">Next Week →</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="grid grid-cols-8 gap-2 min-w-[800px]">
            {/* Time column */}
            <div className="space-y-16">
              <div className="h-12"></div> {/* Header space */}
              <div className="text-sm font-medium text-muted-foreground">9:00 AM</div>
              <div className="text-sm font-medium text-muted-foreground">10:00 AM</div>
              <div className="text-sm font-medium text-muted-foreground">11:00 AM</div>
              <div className="text-sm font-medium text-muted-foreground">12:00 PM</div>
            </div>

            {/* Day columns */}
            {weekDays.map((day, index) => (
              <div key={day.day} className="space-y-4">
                <div className="text-center py-3 border-b border-border">
                  <div className="text-sm font-medium">{day.day}</div>
                  <div className="text-xs text-muted-foreground">{day.date}</div>
                </div>

                <div className="space-y-12">
                  <div className="h-12"></div> {/* 9:00 AM */}
                  
                  <div className="h-12 relative">
                    {(index === 1 || index === 5) && (
                      <div className="absolute inset-0 bg-green-100 rounded p-2">
                        <div className="text-xs font-medium">Michael Johns</div>
                        <div className="text-xs text-muted-foreground">10:00 - 11:00</div>
                        <div className="text-xs text-muted-foreground">Dr. Lisa Patel</div>
                      </div>
                    )}
                    {index === 4 && (
                      <div className="absolute inset-0 bg-green-100 rounded p-2">
                        <div className="text-xs font-medium">Emily Davis</div>
                        <div className="text-xs text-muted-foreground">11:00 - 12:00</div>
                        <div className="text-xs text-muted-foreground">Dr. Sarah Jo...</div>
                      </div>
                    )}
                  </div>
                  
                  <div className="h-12 relative">
                    {index === 2 && (
                      <div className="absolute inset-0 bg-green-100 rounded p-2">
                        <div className="text-xs font-medium">Emily Davis</div>
                        <div className="text-xs text-muted-foreground">11:00 - 12:00</div>
                        <div className="text-xs text-muted-foreground">Dr. Lisa Patel</div>
                      </div>
                    )}
                  </div>
                  
                  <div className="h-12"></div> {/* 12:00 PM */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (activeView === "month") {
    return (
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-1">Monthly Schedule</h2>
          <p className="text-sm text-muted-foreground">August 2025</p>
          <div className="flex items-center gap-4 mt-4">
            <button className="text-sm text-muted-foreground hover:text-foreground">← Previous Month</button>
            <button className="text-sm text-muted-foreground hover:text-foreground">Next Month →</button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1 text-sm">
          {/* Header */}
          {["Sun", "Mon", "Tues", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="p-2 text-center font-medium text-muted-foreground">
              {day}
            </div>
          ))}

          {/* Calendar Days */}
          {Array.from({ length: 35 }, (_, i) => {
            const date = i - 2; // Starting from July 27
            const isCurrentMonth = date >= 1 && date <= 31;
            const isToday = date === 29;

            return (
              <div
                key={i}
                className={`min-h-[100px] p-2 border border-border ${
                  isCurrentMonth ? "bg-white" : "bg-muted/30"
                } ${isToday ? "bg-blue-50" : ""}`}
              >
                <div className={`text-xs mb-1 ${isCurrentMonth ? "text-foreground" : "text-muted-foreground"}`}>
                  {date <= 0 ? 27 + date : date > 31 ? date - 31 : date}
                </div>

                {/* Sample appointments for specific dates */}
                {date === 5 && (
                  <div className="text-xs bg-green-100 rounded p-1 mb-1">
                    <div className="font-medium">Michael Johns</div>
                    <div className="text-muted-foreground">09:00</div>
                  </div>
                )}

                {date === 10 && (
                  <div className="text-xs bg-blue-100 rounded p-1 mb-1">
                    <div className="font-medium">Michael Johns</div>
                    <div className="text-muted-foreground">16:00</div>
                  </div>
                )}

                {date === 20 && (
                  <>
                    <div className="text-xs bg-green-100 rounded p-1 mb-1">
                      <div className="font-medium">John Smith</div>
                      <div className="text-muted-foreground">10:00</div>
                    </div>
                    <div className="text-xs bg-red-100 rounded p-1 mb-1">
                      <div className="font-medium">Jessica Brown</div>
                      <div className="text-muted-foreground">15:00</div>
                    </div>
                  </>
                )}

                {date === 29 && (
                  <>
                    <div className="text-xs bg-blue-100 rounded p-1 mb-1">
                      <div className="font-medium">Emily Davis</div>
                      <div className="text-muted-foreground">10:00</div>
                    </div>
                    <div className="text-xs bg-red-100 rounded p-1">
                      <div className="font-medium">Jessica Brown</div>
                      <div className="text-muted-foreground">14:00</div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
};