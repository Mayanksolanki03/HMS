import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Search, Filter, Download, MoreHorizontal, Plus, Calendar, Clock, User, Phone, Eye, Edit, X } from "lucide-react";

interface Appointment {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  type: string;
  status: "Scheduled" | "Completed" | "Cancelled" | "In Progress";
  phone: string;
  email: string;
  reason: string;
}

const appointmentsData: Appointment[] = [
  {
    id: "1",
    patientName: "John Smith",
    doctorName: "Dr. Sarah Johnson",
    date: "2024-09-10",
    time: "09:00 AM",
    type: "Consultation",
    status: "Scheduled",
    phone: "+1 (555) 123-4567",
    email: "john.smith@email.com",
    reason: "Regular checkup"
  },
  {
    id: "2",
    patientName: "Emma Wilson",
    doctorName: "Dr. Michael Chen",
    date: "2024-09-10",
    time: "10:30 AM",
    type: "Follow-up",
    status: "In Progress",
    phone: "+1 (555) 234-5678",
    email: "emma.wilson@email.com",
    reason: "Post-surgery follow-up"
  },
  {
    id: "3",
    patientName: "Robert Davis",
    doctorName: "Dr. Lisa Patel",
    date: "2024-09-10",
    time: "02:00 PM",
    type: "Emergency",
    status: "Completed",
    phone: "+1 (555) 345-6789",
    email: "robert.davis@email.com",
    reason: "Chest pain"
  },
  {
    id: "4",
    patientName: "Maria Garcia",
    doctorName: "Dr. James Wilson",
    date: "2024-09-11",
    time: "11:00 AM",
    type: "Consultation",
    status: "Scheduled",
    phone: "+1 (555) 456-7890",
    email: "maria.garcia@email.com",
    reason: "Back pain consultation"
  },
  {
    id: "5",
    patientName: "David Brown",
    doctorName: "Dr. Emily Rodriguez",
    date: "2024-09-11",
    time: "03:30 PM",
    type: "Procedure",
    status: "Scheduled",
    phone: "+1 (555) 567-8901",
    email: "david.brown@email.com",
    reason: "Skin biopsy"
  },
  {
    id: "6",
    patientName: "Lisa Johnson",
    doctorName: "Dr. Robert Kim",
    date: "2024-09-12",
    time: "10:00 AM",
    type: "Therapy",
    status: "Cancelled",
    phone: "+1 (555) 678-9012",
    email: "lisa.johnson@email.com",
    reason: "Therapy session"
  }
];

const getStatusColor = (status: Appointment["status"]) => {
  switch (status) {
    case "Scheduled":
      return "bg-blue-100 text-blue-800 hover:bg-blue-100";
    case "Completed":
      return "bg-green-100 text-green-800 hover:bg-green-100";
    case "Cancelled":
      return "bg-red-100 text-red-800 hover:bg-red-100";
    case "In Progress":
      return "bg-orange-100 text-orange-800 hover:bg-orange-100";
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

const filterAppointmentsByDate = (appointments: Appointment[], filterType: string) => {
  const today = new Date().toISOString().split('T')[0];
  
  switch (filterType) {
    case "today":
      return appointments.filter(apt => apt.date === today);
    case "upcoming":
      return appointments.filter(apt => apt.date > today);
    case "all":
    default:
      return appointments;
  }
};

export const AppointmentsComponent = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAppointments = filterAppointmentsByDate(appointmentsData, activeTab)
    .filter(appointment => 
      appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.reason.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Appointments</h1>
          <p className="text-muted-foreground">Manage all patient appointments and schedules.</p>
        </div>
        <Button className="flex items-center gap-2 bg-healthcare-primary hover:bg-healthcare-primary/90">
          <Plus className="h-4 w-4" />
          New Appointment
        </Button>
      </div>

      {/* Content Container */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="today" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Today
            </TabsTrigger>
            <TabsTrigger value="upcoming" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Upcoming
            </TabsTrigger>
            <TabsTrigger value="all" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              All Appointments
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Search and Filters */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              {activeTab === "today" && "Today's Appointments"}
              {activeTab === "upcoming" && "Upcoming Appointments"}
              {activeTab === "all" && "All Appointments"}
            </h2>
            <p className="text-muted-foreground text-sm">
              {filteredAppointments.length} appointment(s) found
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search appointments..."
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
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Patient</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Doctor</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Date & Time</th>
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
                    <div className="text-foreground">{appointment.date}</div>
                    <div className="text-sm text-muted-foreground">{appointment.time}</div>
                  </td>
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
            <h3 className="text-lg font-medium text-foreground mb-2">No appointments found</h3>
            <p className="text-muted-foreground">
              {activeTab === "today" && "No appointments scheduled for today."}
              {activeTab === "upcoming" && "No upcoming appointments found."}
              {activeTab === "all" && "No appointments match your search criteria."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};