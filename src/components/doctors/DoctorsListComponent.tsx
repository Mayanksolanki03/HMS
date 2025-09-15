import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Search, Filter, Download, MoreHorizontal, Plus, User, Eye, Edit, Calendar, UserX } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

interface Doctor {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialty: string;
  status: "Active" | "On Leave" | "Inactive";
  patients: number;
  experience: string;
}

const doctorsData: Doctor[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@medixpro.com",
    phone: "+1 (555) 123-4567",
    specialty: "Cardiology",
    status: "Active",
    patients: 120,
    experience: "8 years"
  },
  {
    id: "2", 
    name: "Dr. Michael Chen",
    email: "michael.chen@medixpro.com",
    phone: "+1 (555) 234-5678",
    specialty: "Neurology",
    status: "Active",
    patients: 85,
    experience: "12 years"
  },
  {
    id: "3",
    name: "Dr. Lisa Patel",
    email: "lisa.patel@medixpro.com", 
    phone: "+1 (555) 345-6789",
    specialty: "Pediatrics",
    status: "On Leave",
    patients: 120,
    experience: "10 years"
  },
  {
    id: "4",
    name: "Dr. James Wilson",
    email: "james.wilson@medixpro.com",
    phone: "+1 (555) 456-7890", 
    specialty: "Orthopedics",
    status: "Active",
    patients: 85,
    experience: "15 years"
  },
  {
    id: "5",
    name: "Dr. Emily Rodriguez",
    email: "emily.rodriguez@medixpro.com",
    phone: "+1 (555) 567-8901",
    specialty: "Dermatology", 
    status: "Active",
    patients: 110,
    experience: "7 years"
  },
  {
    id: "6",
    name: "Dr. Robert Kim",
    email: "robert.kim@medixpro.com",
    phone: "+1 (555) 678-9012",
    specialty: "Psychiatry",
    status: "Inactive", 
    patients: 75,
    experience: "9 years"
  }
];

const getStatusColor = (status: Doctor["status"]) => {
  switch (status) {
    case "Active":
      return "bg-green-100 text-green-800 hover:bg-green-100";
    case "On Leave":
      return "bg-orange-100 text-orange-800 hover:bg-orange-100";
    case "Inactive":
      return "bg-red-100 text-red-800 hover:bg-red-100";
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-100";
  }
};

export const DoctorsListComponent = () => {
  const navigate = useNavigate();
  
  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Doctors</h1>
          <p className="text-muted-foreground">Manage your medical staff and their information.</p>
        </div>
        <Link to="/add-doctor">
          <Button className="flex items-center gap-2 bg-healthcare-primary hover:bg-healthcare-primary/90">
            <Plus className="h-4 w-4" />
            Add Doctor
          </Button>
        </Link>
      </div>

      {/* Content Container */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        {/* Doctors List Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Doctors List</h2>
            <p className="text-muted-foreground text-sm">A list of all doctors in your clinic with their details.</p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search Doctors.."
                className="pl-10 w-64"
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

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Name</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Specialty</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Status</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Patients</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Experience</th>
                <th className="text-left py-4 px-2 font-medium text-muted-foreground">Contact</th>
                <th className="text-right py-4 px-2 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {doctorsData.map((doctor) => (
                <tr key={doctor.id} className="border-b border-border last:border-b-0">
                  <td className="py-4 px-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <span className="font-medium text-foreground">{doctor.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-foreground">{doctor.specialty}</td>
                  <td className="py-4 px-2">
                    <Badge className={getStatusColor(doctor.status)}>
                      {doctor.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-2 text-foreground">{doctor.patients}</td>
                  <td className="py-4 px-2 text-foreground">{doctor.experience}</td>
                  <td className="py-4 px-2">
                    <div className="text-sm">
                      <div className="text-foreground">{doctor.email}</div>
                      <div className="text-muted-foreground">{doctor.phone}</div>
                    </div>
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
                          <DropdownMenuItem onClick={() => navigate(`/doctor-profile/${doctor.id}`)}>
                            <Eye className="h-4 w-4 mr-2" />
                            View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => navigate(`/edit-doctor/${doctor.id}`)}>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Calendar className="h-4 w-4 mr-2" />
                            View Schedule
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <UserX className="h-4 w-4 mr-2" />
                            Deactivate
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
      </div>
    </div>
  );
};