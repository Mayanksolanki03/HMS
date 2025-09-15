import { useState } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Heart, 
  Activity, 
  FileText, 
  CreditCard, 
  Pill,
  TestTube,
  Edit,
  Download,
  Plus,
  ArrowLeft,
  MoreHorizontal,
  Clock
} from "lucide-react";

interface PatientData {
  id: string;
  name: string;
  email: string;
  phone: string;
  age: number;
  gender: string;
  bloodType: string;
  status: string;
  address: string;
  emergencyContact: string;
  emergencyName: string;
  emergencyRelation: string;
  dateOfBirth: string;
  medicalHistory: string[];
  allergies: string[];
  currentMedications: string[];
  provider: string;
  policyNumber: string;
  registeredOn: string;
  lastUpdated: string;
}

const patientData: PatientData = {
  id: "P12345",
  name: "John Smith",
  email: "johnsmith@example.com",
  phone: "+1 (555) 123-4567",
  age: 45,
  gender: "Male",
  bloodType: "O+",
  status: "Active",
  address: "123 Main Street, Apt 4B, New York, NY 10001",
  emergencyContact: "+1 (555) 987-6543",
  emergencyName: "Mary Smith",
  emergencyRelation: "Wife",
  dateOfBirth: "1978-05-15",
  medicalHistory: ["Hypertension", "Type 2 Diabetes"],
  allergies: ["Penicillin", "Peanuts"],
  currentMedications: ["Metformin 500mg", "Lisinopril 10mg"],
  provider: "Blue Cross Blue Shield",
  policyNumber: "BCBS123456789",
  registeredOn: "2020-03-10",
  lastUpdated: "2024-03-15"
};

const appointments = [
  {
    id: "1",
    date: "2023-07-15",
    time: "10:00 AM",
    doctor: "Dr. Sarah Johnson",
    type: "Check-up",
    status: "Completed"
  },
  {
    id: "2",
    date: "2023-07-15",
    time: "10:00 AM",
    doctor: "Dr. Michael Chen",
    type: "Follow-up",
    status: "Completed"
  },
  {
    id: "3",
    date: "2023-07-15",
    time: "10:00 AM",
    doctor: "Dr. Sarah Johnson",
    type: "Check-up",
    status: "Completed"
  }
];

const vitalSigns = [
  {
    name: "Blood Pressure",
    value: "135/85",
    unit: "",
    status: "Slightly elevated",
    lastChecked: "Apr 5, 2024",
    color: "orange"
  },
  {
    name: "Blood Glucose",
    value: "125",
    unit: "mg/dL",
    status: "Above normal",
    lastChecked: "Apr 5, 2024",
    color: "orange"
  },
  {
    name: "Weight",
    value: "82",
    unit: "kg",
    status: "Stable",
    lastChecked: "Apr 5, 2024",
    color: "green"
  }
];

export const PatientDetailsComponent = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("overview");

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-green-100 text-green-800";
      case "completed":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Patient Details</h1>
          <p className="text-muted-foreground">View and manage patient information.</p>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Left Sidebar - Patient Profile */}
        <div className="w-80">
          <Card>
            <CardHeader className="text-center pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Patient Profile</CardTitle>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">Patient ID: {patientData.id}</p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar and Basic Info */}
              <div className="text-center">
                <Avatar className="h-20 w-20 mx-auto mb-3">
                  <AvatarFallback className="text-2xl bg-muted">
                    <User className="h-10 w-10" />
                  </AvatarFallback>
                </Avatar>
                <h3 className="font-semibold text-lg">{patientData.name}</h3>
                <p className="text-muted-foreground">{patientData.age} years • {patientData.gender}</p>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <Badge className={getStatusColor(patientData.status)}>
                    {patientData.status}
                  </Badge>
                  <Badge variant="outline">{patientData.bloodType}</Badge>
                </div>
              </div>

              {/* Personal Information */}
              <div>
                <h4 className="font-medium text-sm text-muted-foreground mb-3 flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Personal Information
                </h4>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Date of Birth:</span>
                    <p>{patientData.dateOfBirth}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Phone:</span>
                    <p>{patientData.phone}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Email:</span>
                    <p>{patientData.email}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Address:</span>
                    <p>{patientData.address}</p>
                  </div>
                </div>
              </div>

              {/* Medical Information */}
              <div>
                <h4 className="font-medium text-sm text-muted-foreground mb-3 flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Medical Information
                </h4>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Blood Type:</span>
                    <p>{patientData.bloodType}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Allergies:</span>
                    <p>{patientData.allergies.join(", ")}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Conditions:</span>
                    <p>{patientData.medicalHistory.join(", ")}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Primary Doctor:</span>
                    <p>Dr. Sarah Johnson</p>
                  </div>
                </div>
              </div>

              {/* Insurance Information */}
              <div>
                <h4 className="font-medium text-sm text-muted-foreground mb-3 flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  Insurance Information
                </h4>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Provider:</span>
                    <p>{patientData.provider}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Policy Number:</span>
                    <p>{patientData.policyNumber}</p>
                  </div>
                </div>
              </div>

              {/* Emergency Contact */}
              <div>
                <h4 className="font-medium text-sm text-muted-foreground mb-3 flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Emergency Contact
                </h4>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Name:</span>
                    <p>{patientData.emergencyName}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Relationship:</span>
                    <p>{patientData.emergencyRelation}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Phone:</span>
                    <p>{patientData.emergencyContact}</p>
                  </div>
                </div>
              </div>

              {/* Registration Info */}
              <div className="pt-4 border-t text-xs text-muted-foreground">
                <p>Registered on: {patientData.registeredOn}</p>
                <p>Last Updated: {patientData.lastUpdated}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Content Area */}
        <div className="flex-1">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="appointment">Appointment</TabsTrigger>
              <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
              <TabsTrigger value="lab-results">Lab Results</TabsTrigger>
              <TabsTrigger value="billing">Billing</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6 space-y-6">
              {/* Patient Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Patient Summary</CardTitle>
                  <p className="text-muted-foreground">Overview of patient's health status and recent activities.</p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Next Appointment */}
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3 mb-2">
                          <Calendar className="h-5 w-5 text-blue-600" />
                          <h4 className="font-medium">Next Appointment</h4>
                        </div>
                        <p className="text-lg font-semibold">April 20, 2024</p>
                        <p className="text-sm text-muted-foreground">1:30 PM • Check-up</p>
                        <p className="text-sm text-muted-foreground">Dr. Sarah Johnson</p>
                        <Button variant="link" className="p-0 h-auto text-sm">
                          View all medications
                        </Button>
                      </CardContent>
                    </Card>

                    {/* Active Medications */}
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3 mb-2">
                          <Pill className="h-5 w-5 text-green-600" />
                          <h4 className="font-medium">Active Medications</h4>
                        </div>
                        <p className="text-lg font-semibold">3 Active Prescriptions</p>
                        <p className="text-sm text-muted-foreground">Last updated:</p>
                        <p className="text-sm text-muted-foreground">Feb 3, 2024</p>
                        <Button variant="link" className="p-0 h-auto text-sm">
                          View all medications
                        </Button>
                      </CardContent>
                    </Card>

                    {/* Recent Lab Results */}
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3 mb-2">
                          <TestTube className="h-5 w-5 text-purple-600" />
                          <h4 className="font-medium">Recent Lab Results</h4>
                        </div>
                        <p className="text-lg font-semibold">Comprehensive</p>
                        <p className="text-lg font-semibold">Metabolic Panel</p>
                        <p className="text-sm text-muted-foreground">January 20, 2024</p>
                        <Button variant="link" className="p-0 h-auto text-sm">
                          View results
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Appointments */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Recent Appointments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {appointments.map((appointment) => (
                      <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <div>
                            <p className="font-medium">{appointment.type}</p>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {appointment.date}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {appointment.time}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">{appointment.doctor}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(appointment.status)}>
                          {appointment.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View All Appointments
                  </Button>
                </CardContent>
              </Card>

              {/* Vital Signs Trend */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Vital Signs Trend</CardTitle>
                  <Button variant="outline" size="sm">
                    View History
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {vitalSigns.map((vital, index) => (
                      <Card key={index}>
                        <CardContent className="p-4">
                          <h4 className="font-medium mb-2">{vital.name}</h4>
                          <div className="mb-2">
                            <span className="text-2xl font-bold">{vital.value}</span>
                            {vital.unit && <span className="text-sm text-muted-foreground ml-1">{vital.unit}</span>}
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">Last checked: {vital.lastChecked}</p>
                          <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                            <div 
                              className={`h-2 rounded-full ${
                                vital.color === 'green' ? 'bg-green-500' : 
                                vital.color === 'orange' ? 'bg-orange-500' : 'bg-gray-400'
                              }`} 
                              style={{ width: '60%' }}
                            ></div>
                          </div>
                          <p className={`text-sm ${
                            vital.color === 'green' ? 'text-green-600' : 
                            vital.color === 'orange' ? 'text-orange-600' : 'text-gray-600'
                          }`}>
                            {vital.status}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="appointment" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Appointment History</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Appointment management content will be displayed here.</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="prescriptions" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Prescriptions</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Prescription management content will be displayed here.</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="lab-results" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Lab Results</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Lab results content will be displayed here.</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="billing" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Billing History</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Billing information content will be displayed here.</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};