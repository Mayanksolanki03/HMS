import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Search, Filter, Download, MoreHorizontal, Plus, Calendar, User, Phone, Eye, Edit, X } from "lucide-react";

interface UpcomingAppointment {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  type: string;
  status: "Scheduled" | "Confirmed" | "Pending";
  phone: string;
  reason: string;
  daysUntil: number;
}

const upcomingAppointmentsData: UpcomingAppointment[] = [
  {
    id: "1",
    patientName: "Maria Garcia",
    doctorName: "Dr. James Wilson",
    date: "2024-09-11",
    time: "11:00 AM",
    type: "Consultation",
    status: "Confirmed",
    phone: "+1 (555) 456-7890",
    reason: "Back pain consultation",
    daysUntil: 1
  },
  {
    id: "2",
    patientName: "David Brown",
    doctorName: "Dr. Emily Rodriguez",
    date: "2024-09-11",
    time: "03:30 PM",
    type: "Procedure",
    status: "Scheduled",
    phone: "+1 (555) 567-8901",
    reason: "Skin biopsy",
    daysUntil: 1
  },
  {
    id: "3",
    patientName: "Lisa Johnson",
    doctorName: "Dr. Robert Kim",
    date: "2024-09-12",
    time: "10:00 AM",
    type: "Therapy",
    status: "Pending",
    phone: "+1 (555) 678-9012",
    reason: "Therapy session",
    daysUntil: 2
  },
  {
    id: "4",
    patientName: "Michael Thompson",
    doctorName: "Dr. Sarah Johnson",
    date: "2024-09-13",
    time: "02:15 PM",
    type: "Follow-up",
    status: "Confirmed",
    phone: "+1 (555) 789-0123",
    reason: "Post-treatment follow-up",
    daysUntil: 3
  },
  {
    id: "5",
    patientName: "Jennifer Lee",
    doctorName: "Dr. Michael Chen",
    date: "2024-09-14",
    time: "09:30 AM",
    type: "Consultation",
    status: "Scheduled",
    phone: "+1 (555) 890-1234",
    reason: "Neurological consultation",
    daysUntil: 4
  },
  {
    id: "6",
    patientName: "Thomas Anderson",
    doctorName: "Dr. Lisa Patel",
    date: "2024-09-15",
    time: "01:00 PM",
    type: "Emergency",
    status: "Pending",
    phone: "+1 (555) 901-2345",
    reason: "Emergency consultation",
    daysUntil: 5
  },
  {
    id: "7",
    patientName: "Sarah Williams",
    doctorName: "Dr. James Wilson",
    date: "2024-09-16",
    time: "11:45 AM",
    type: "Procedure",
    status: "Confirmed",
    phone: "+1 (555) 012-3456",
    reason: "Minor surgery",
    daysUntil: 6
  },
  {
    id: "8",
    patientName: "Robert Martinez",
    doctorName: "Dr. Emily Rodriguez",
    date: "2024-09-17",
    time: "04:00 PM",
    type: "Follow-up",
    status: "Scheduled",
    phone: "+1 (555) 123-4567",
    reason: "Post-surgery check",
    daysUntil: 7
  }
];

const getStatusColor = (status: UpcomingAppointment["status"]) => {
  switch (status) {
    case "Scheduled":
      return "bg-blue-100 text-blue-800 hover:bg-blue-100";
    case "Confirmed":
      return "bg-green-100 text-green-800 hover:bg-green-100";
    case "Pending":
      return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100";
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-100";
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "Emergency":
      return "bg-red-100 text-red-800";
    case "Consultation":
      return "bg-blue-100 text-blue-800";
    case "Follow-up":
      return "bg-green-100 text-green-800";
    case "Procedure":
      return "bg-purple-100 text-purple-800";
    case "Therapy":
      return "bg-yellow-100 text-yellow-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getDaysUntilColor = (days: number) => {
  if (days <= 1) return "text-red-600";
  if (days <= 3) return "text-orange-600";
  if (days <= 7) return "text-blue-600";
  return "text-muted-foreground";
};

export const UpcomingAppointmentsComponent = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAppointments = upcomingAppointmentsData.filter(appointment => 
    appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.reason.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: upcomingAppointmentsData.length,
    thisWeek: upcomingAppointmentsData.filter(apt => apt.daysUntil <= 7).length,
    confirmed: upcomingAppointmentsData.filter(apt => apt.status === "Confirmed").length,
    pending: upcomingAppointmentsData.filter(apt => apt.status === "Pending").length
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Upcoming Appointments</h1>
          <p className="text-muted-foreground">View and manage future patient appointments.</p>
        </div>
        <Button className="flex items-center gap-2 bg-healthcare-primary hover:bg-healthcare-primary/90">
          <Plus className="h-4 w-4" />
          New Appointment
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Upcoming</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.thisWeek}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Confirmed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.confirmed}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
          </CardContent>
        </Card>
      </div>

      {/* Content Container */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        {/* Search and Filters */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Upcoming Schedule</h2>
            <p className="text-muted-foreground text-sm">
              {filteredAppointments.length} upcoming appointment(s)
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search upcoming appointments..."
                className="pl-10 w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            {/* Filter */}
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
            </Button>
            
            {/* Export */}
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Appointments Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Date & Time</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Patient</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Doctor</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Type</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Status</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Days Until</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Reason</th>
                <th className="text-right py-4 px-2 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((appointment) => (
                <tr key={appointment.id} className="border-b border-border last:border-b-0">
                  <td className="py-4 px-2">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <div className="font-medium text-foreground">{appointment.date}</div>
                        <div className="text-sm text-muted-foreground">{appointment.time}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{appointment.patientName}</div>
                        <div className="text-sm text-muted-foreground flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {appointment.phone}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-foreground">{appointment.doctorName}</td>
                  <td className="py-4 px-2">
                    <Badge className={getTypeColor(appointment.type)}>
                      {appointment.type}
                    </Badge>
                  </td>
                  <td className="py-4 px-2">
                    <Badge className={getStatusColor(appointment.status)}>
                      {appointment.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-2">
                    <span className={`font-medium ${getDaysUntilColor(appointment.daysUntil)}`}>
                      {appointment.daysUntil === 1 ? "Tomorrow" : `${appointment.daysUntil} days`}
                    </span>
                  </td>
                  <td className="py-4 px-2 text-foreground max-w-xs truncate">{appointment.reason}</td>
                  <td className="py-4 px-2">
                    <div className="flex justify-end">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem>
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit Appointment
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Calendar className="h-4 w-4 mr-2" />
                            Reschedule
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <X className="h-4 w-4 mr-2" />
                            Cancel
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredAppointments.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No upcoming appointments found</h3>
            <p className="text-muted-foreground">No upcoming appointments match your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};