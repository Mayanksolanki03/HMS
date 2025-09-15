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
import { Search, Filter, Download, MoreHorizontal, Plus, User, Phone, Eye, Edit, Calendar, FileText, CreditCard } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  bloodType: string;
  status: "Active" | "Inactive" | "Critical";
  lastVisit: string;
  nextAppointment?: string;
  address: string;
  emergencyContact: string;
}

const patientsData: Patient[] = [
  {
    id: "1",
    name: "John Smith",
    email: "john.smith@email.com",
    phone: "+1 (555) 123-4567",
    age: 45,
    gender: "Male",
    bloodType: "O+",
    status: "Active",
    lastVisit: "2024-09-08",
    nextAppointment: "2024-09-15",
    address: "123 Main St, New York, NY 10001",
    emergencyContact: "+1 (555) 987-6543"
  },
  {
    id: "2",
    name: "Emma Wilson",
    email: "emma.wilson@email.com",
    phone: "+1 (555) 234-5678",
    age: 32,
    gender: "Female",
    bloodType: "A+",
    status: "Active",
    lastVisit: "2024-09-09",
    nextAppointment: "2024-09-12",
    address: "456 Oak Ave, Los Angeles, CA 90210",
    emergencyContact: "+1 (555) 876-5432"
  },
  {
    id: "3",
    name: "Robert Davis",
    email: "robert.davis@email.com",
    phone: "+1 (555) 345-6789",
    age: 67,
    gender: "Male",
    bloodType: "B-",
    status: "Critical",
    lastVisit: "2024-09-10",
    address: "789 Pine St, Chicago, IL 60601",
    emergencyContact: "+1 (555) 765-4321"
  },
  {
    id: "4",
    name: "Maria Garcia",
    email: "maria.garcia@email.com",
    phone: "+1 (555) 456-7890",
    age: 28,
    gender: "Female",
    bloodType: "AB+",
    status: "Active",
    lastVisit: "2024-09-05",
    nextAppointment: "2024-09-18",
    address: "321 Elm St, Miami, FL 33101",
    emergencyContact: "+1 (555) 654-3210"
  },
  {
    id: "5",
    name: "David Brown",
    email: "david.brown@email.com",
    phone: "+1 (555) 567-8901",
    age: 52,
    gender: "Male",
    bloodType: "O-",
    status: "Active",
    lastVisit: "2024-09-07",
    nextAppointment: "2024-09-14",
    address: "654 Maple Dr, Seattle, WA 98101",
    emergencyContact: "+1 (555) 543-2109"
  },
  {
    id: "6",
    name: "Lisa Johnson",
    email: "lisa.johnson@email.com",
    phone: "+1 (555) 678-9012",
    age: 39,
    gender: "Female",
    bloodType: "A-",
    status: "Inactive",
    lastVisit: "2024-08-15",
    address: "987 Cedar Ln, Boston, MA 02101",
    emergencyContact: "+1 (555) 432-1098"
  }
];

const getStatusColor = (status: Patient["status"]) => {
  switch (status) {
    case "Active":
      return "bg-green-100 text-green-800 hover:bg-green-100";
    case "Critical":
      return "bg-red-100 text-red-800 hover:bg-red-100";
    case "Inactive":
      return "bg-gray-100 text-gray-800 hover:bg-gray-100";
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-100";
  }
};

export const PatientsListComponent = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const filteredPatients = patientsData.filter(patient => 
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.phone.includes(searchTerm)
  );

  const stats = {
    total: patientsData.length,
    active: patientsData.filter(p => p.status === "Active").length,
    critical: patientsData.filter(p => p.status === "Critical").length,
    inactive: patientsData.filter(p => p.status === "Inactive").length
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Patients</h1>
          <p className="text-muted-foreground">Manage patient records and information.</p>
        </div>
        <Button className="flex items-center gap-2 bg-healthcare-primary hover:bg-healthcare-primary/90">
          <Plus className="h-4 w-4" />
          Add Patient
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Patients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.active}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Critical</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.critical}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Inactive</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-600">{stats.inactive}</div>
          </CardContent>
        </Card>
      </div>

      {/* Content Container */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        {/* Search and Filters */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Patient List</h2>
            <p className="text-muted-foreground text-sm">
              {filteredPatients.length} patient(s) found
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search patients..."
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

        {/* Patients Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Patient</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Age/Gender</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Blood Type</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Status</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Last Visit</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Next Appointment</th>
                <th className="text-right py-4 px-2 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="border-b border-border last:border-b-0">
                  <td className="py-4 px-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{patient.name}</div>
                        <div className="text-sm text-muted-foreground flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {patient.phone}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-2">
                    <div className="text-foreground">{patient.age} years</div>
                    <div className="text-sm text-muted-foreground">{patient.gender}</div>
                  </td>
                  <td className="py-4 px-2 text-foreground font-medium">{patient.bloodType}</td>
                  <td className="py-4 px-2">
                    <Badge className={getStatusColor(patient.status)}>
                      {patient.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-2 text-foreground">{patient.lastVisit}</td>
                  <td className="py-4 px-2 text-foreground">
                    {patient.nextAppointment || "Not scheduled"}
                  </td>
                  <td className="py-4 px-2">
                    <div className="flex justify-end">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem onClick={() => navigate(`/patient-details/${patient.id}`)}>
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => navigate(`/edit-patient/${patient.id}`)}>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit Patient
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Calendar className="h-4 w-4 mr-2" />
                            Schedule Appointment
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <FileText className="h-4 w-4 mr-2" />
                            Medical Records
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <CreditCard className="h-4 w-4 mr-2" />
                            Billing History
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

        {filteredPatients.length === 0 && (
          <div className="text-center py-12">
            <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No patients found</h3>
            <p className="text-muted-foreground">No patients match your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};