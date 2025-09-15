import { useState } from "react";
import { ArrowLeft, User, Star, MapPin, Phone, Mail, Users, Clock, Calendar, Search, Filter, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { useNavigate, useParams } from "react-router-dom";

interface Appointment {
  id: string;
  patient: string;
  date: string;
  time: string;
  type: string;
  status: "Completed" | "Scheduled" | "Cancelled";
  condition?: string;
}

const appointmentsData: Appointment[] = [
  {
    id: "1",
    patient: "John Smith",
    date: "2023-04-22",
    time: "09:00 AM",
    type: "Check-up",
    status: "Completed",
    condition: "Hypertension"
  },
  {
    id: "2",
    patient: "Emily Davis",
    date: "2023-04-22",
    time: "10:30 AM",
    type: "Consultation",
    status: "Completed",
    condition: "Arrhythmia"
  },
  {
    id: "3",
    patient: "Michael Brown",
    date: "2023-04-22",
    time: "01:00 PM",
    type: "Follow-up",
    status: "Scheduled",
    condition: "Coronary Artery Disease"
  },
  {
    id: "4",
    patient: "Jessica Wilson",
    date: "2023-04-22",
    time: "03:30 PM",
    type: "New Patient",
    status: "Scheduled",
    condition: "Heart Failure"
  }
];

const todaySchedule = [
  {
    time: "09:00 AM",
    type: "Check-up",
    patient: "John Smith",
    status: "Completed"
  },
  {
    time: "09:00 AM",
    type: "Follow-up",
    patient: "Michael Brown",
    status: "Completed"
  }
];

const getStatusColor = (status: string) => {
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

export const DoctorProfileComponent = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAppointments = appointmentsData.filter(appointment =>
    appointment.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.condition?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => navigate("/doctors-list")}
          className="p-2"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-2xl font-semibold text-foreground">Doctor Profile</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Sidebar - Doctor Info */}
        <Card className="lg:col-span-1">
          <CardContent className="p-6 space-y-4">
            {/* Profile Picture */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
                <User className="h-10 w-10 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Dr. Sarah Johnson</h3>
                <p className="text-muted-foreground">Cardiology</p>
                <Badge className="bg-green-100 text-green-800 hover:bg-green-100 mt-2">
                  Active
                </Badge>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm">4.8 • 87 reviews</span>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-3 pt-4 border-t">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>sarah.johnson@medixpro.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>123 Medical Center Blvd, Suite 456, NY 10001</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span>120 active patients</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>8 years</span>
              </div>
            </div>

            {/* Languages */}
            <div className="pt-4 border-t">
              <h4 className="font-medium mb-2">Languages</h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">English</Badge>
                <Badge variant="outline">Spanish</Badge>
              </div>
            </div>

            {/* Weekly Schedule */}
            <div className="pt-4 border-t">
              <h4 className="font-medium mb-2">Weekly Schedule</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Monday:</span>
                  <span>09:00 AM - 05:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Tuesday:</span>
                  <span>09:00 AM - 05:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Wednesday:</span>
                  <span>09:00 AM - 05:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Thursday:</span>
                  <span>09:00 AM - 05:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Friday:</span>
                  <span>09:00 AM - 03:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span>10:00 AM - 01:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4 border-t">
              <Button variant="outline" size="sm" className="flex-1">
                Message
              </Button>
              <Button size="sm" className="flex-1">
                Schedule
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Right Content - Tabs */}
        <div className="lg:col-span-2">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="appointment">Appointment</TabsTrigger>
              <TabsTrigger value="patient">Patient</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">About</h3>
                  <p className="text-muted-foreground">
                    Dr. Sarah Johnson is a board-certified cardiologist with over 8 years of experience in 
                    diagnosing and treating heart conditions. She specializes in preventive cardiology and 
                    heart failure management.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Education & Certifications</h3>
                  
                  <div className="mb-6">
                    <h4 className="font-medium mb-3">Education</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">MD</p>
                          <p className="text-sm text-muted-foreground">Harvard Medical School</p>
                        </div>
                        <span className="text-sm text-muted-foreground">2012</span>
                      </div>
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">Residency in Internal Medicine</p>
                          <p className="text-sm text-muted-foreground">Massachusetts General Hospital</p>
                        </div>
                        <span className="text-sm text-muted-foreground">2015</span>
                      </div>
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">Fellowship in Cardiology</p>
                          <p className="text-sm text-muted-foreground">Johns Hopkins Hospital</p>
                        </div>
                        <span className="text-sm text-muted-foreground">2018</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Certifications</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">Board Certification in Cardiology</p>
                          <p className="text-sm text-muted-foreground">American Board of Internal Medicine</p>
                        </div>
                        <span className="text-sm text-muted-foreground">2018</span>
                      </div>
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">Advanced Cardiac Life Support (ACLS)</p>
                          <p className="text-sm text-muted-foreground">American Heart Association</p>
                        </div>
                        <span className="text-sm text-muted-foreground">2022</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">Today's Schedule</h3>
                    <Button variant="outline" size="sm">
                      <Calendar className="h-4 w-4 mr-2" />
                      View Calendar
                    </Button>
                  </div>
                  
                  <div className="space-y-3">
                    {todaySchedule.map((appointment, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                        <div>
                          <p className="font-medium">{appointment.time}</p>
                          <p className="text-sm text-muted-foreground">{appointment.type}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{appointment.patient}</p>
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100 text-xs">
                            {appointment.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Appointment Tab */}
            <TabsContent value="appointment" className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h3 className="text-lg font-semibold">Appointment History</h3>
                      <p className="text-sm text-muted-foreground">View and manage all appointments</p>
                    </div>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      + New Appointment
                    </Button>
                  </div>

                  <div className="flex gap-4 mb-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search Specializations"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="border rounded-lg">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Patient</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Time</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredAppointments.map((appointment) => (
                          <TableRow key={appointment.id}>
                            <TableCell className="font-medium">{appointment.patient}</TableCell>
                            <TableCell>{appointment.date}</TableCell>
                            <TableCell>{appointment.time}</TableCell>
                            <TableCell>{appointment.type}</TableCell>
                            <TableCell>
                              <Badge variant="secondary" className={getStatusColor(appointment.status)}>
                                {appointment.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Button variant="outline" size="sm">View</Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Patient Tab */}
            <TabsContent value="patient" className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Patient Management</h3>
                  <p className="text-muted-foreground">Patient management features will be implemented here.</p>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Performance Tab */}
            <TabsContent value="performance" className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-6">Performance Metrics</h3>
                  
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Patient Satisfaction</span>
                        <span className="text-sm font-bold">92%</span>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Appointment Completion</span>
                        <span className="text-sm font-bold">98%</span>
                      </div>
                      <Progress value={98} className="h-2" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Record Completion Rate</span>
                        <span className="text-sm font-bold">95%</span>
                      </div>
                      <Progress value={95} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-6">Time Management</h3>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
                      <div>
                        <p className="font-medium">Average Wait Time</p>
                        <p className="text-sm text-muted-foreground">Time patients wait before being seen</p>
                      </div>
                      <Badge variant="outline">12 minutes</Badge>
                    </div>

                    <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
                      <div>
                        <p className="font-medium">Average Wait Time</p>
                        <p className="text-sm text-muted-foreground">Time patients wait before being seen</p>
                      </div>
                      <Badge variant="outline">25 minutes</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};