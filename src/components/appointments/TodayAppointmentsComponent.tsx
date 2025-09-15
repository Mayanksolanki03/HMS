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
import { Search, Filter, Download, MoreHorizontal, Plus, Calendar, Clock, User, Phone, Eye, Edit, X, CheckCircle } from "lucide-react";

interface TodayAppointment {
  id: string;
  patientName: string;
  doctorName: string;
  time: string;
  type: string;
  status: "Scheduled" | "Completed" | "Cancelled" | "In Progress" | "Waiting";
  phone: string;
  reason: string;
  room: string;
}

const todayAppointmentsData: TodayAppointment[] = [
  {
    id: "1",
    patientName: "John Smith",
    doctorName: "Dr. Sarah Johnson",
    time: "09:00 AM",
    type: "Consultation",
    status: "Completed",
    phone: "+1 (555) 123-4567",
    reason: "Regular checkup",
    room: "Room 101"
  },
  {
    id: "2",
    patientName: "Emma Wilson",
    doctorName: "Dr. Michael Chen",
    time: "10:30 AM",
    type: "Follow-up",
    status: "In Progress",
    phone: "+1 (555) 234-5678",
    reason: "Post-surgery follow-up",
    room: "Room 205"
  },
  {
    id: "3",
    patientName: "Robert Davis",
    doctorName: "Dr. Lisa Patel",
    time: "11:15 AM",
    type: "Emergency",
    status: "Waiting",
    phone: "+1 (555) 345-6789",
    reason: "Chest pain",
    room: "ER-1"
  },
  {
    id: "4",
    patientName: "Maria Garcia",
    doctorName: "Dr. James Wilson",
    time: "02:00 PM",
    type: "Consultation",
    status: "Scheduled",
    phone: "+1 (555) 456-7890",
    reason: "Back pain consultation",
    room: "Room 303"
  },
  {
    id: "5",
    patientName: "David Brown",
    doctorName: "Dr. Emily Rodriguez",
    time: "03:30 PM",
    type: "Procedure",
    status: "Scheduled",
    phone: "+1 (555) 567-8901",
    reason: "Skin biopsy",
    room: "Procedure Room 2"
  },
  {
    id: "6",
    patientName: "Lisa Johnson",
    doctorName: "Dr. Robert Kim",
    time: "04:45 PM",
    type: "Therapy",
    status: "Scheduled",
    phone: "+1 (555) 678-9012",
    reason: "Therapy session",
    room: "Therapy Room A"
  }
];

const getStatusColor = (status: TodayAppointment["status"]) => {
  switch (status) {
    case "Scheduled":
      return "bg-blue-100 text-blue-800 hover:bg-blue-100";
    case "Completed":
      return "bg-green-100 text-green-800 hover:bg-green-100";
    case "Cancelled":
      return "bg-red-100 text-red-800 hover:bg-red-100";
    case "In Progress":
      return "bg-orange-100 text-orange-800 hover:bg-orange-100";
    case "Waiting":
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

export const TodayAppointmentsComponent = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAppointments = todayAppointmentsData.filter(appointment => 
    appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.reason.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: todayAppointmentsData.length,
    completed: todayAppointmentsData.filter(apt => apt.status === "Completed").length,
    inProgress: todayAppointmentsData.filter(apt => apt.status === "In Progress").length,
    waiting: todayAppointmentsData.filter(apt => apt.status === "Waiting").length,
    scheduled: todayAppointmentsData.filter(apt => apt.status === "Scheduled").length
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Today's Appointments</h1>
          <p className="text-muted-foreground">Manage today's patient appointments and schedules.</p>
        </div>
        <Button className="flex items-center gap-2 bg-healthcare-primary hover:bg-healthcare-primary/90">
          <Plus className="h-4 w-4" />
          New Appointment
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{stats.inProgress}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Waiting</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.waiting}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Scheduled</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.scheduled}</div>
          </CardContent>
        </Card>
      </div>

      {/* Content Container */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        {/* Search and Filters */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Today's Schedule</h2>
            <p className="text-muted-foreground text-sm">
              {filteredAppointments.length} appointment(s) for {new Date().toLocaleDateString()}
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search today's appointments..."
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
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Time</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Patient</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Doctor</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Room</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Type</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Status</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Reason</th>
                <th className="text-right py-4 px-2 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((appointment) => (
                <tr key={appointment.id} className="border-b border-border last:border-b-0">
                  <td className="py-4 px-2">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-foreground">{appointment.time}</span>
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
                  <td className="py-4 px-2 text-foreground">{appointment.room}</td>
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
                  <td className="py-4 px-2 text-foreground max-w-xs truncate">{appointment.reason}</td>
                  <td className="py-4 px-2">
                    <div className="flex justify-end gap-2">
                      {appointment.status === "Waiting" && (
                        <Button size="sm" variant="outline" className="text-green-600 hover:text-green-700">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Start
                        </Button>
                      )}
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
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Mark Complete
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
            <h3 className="text-lg font-medium text-foreground mb-2">No appointments found</h3>
            <p className="text-muted-foreground">No appointments scheduled for today match your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};