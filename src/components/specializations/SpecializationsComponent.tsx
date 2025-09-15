import { useState } from "react";
import { ArrowLeft, Search, Plus, MoreHorizontal, Edit, Eye, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useNavigate } from "react-router-dom";
import { AddSpecializationDialog } from "./AddSpecializationDialog";
import { toast } from "sonner";

interface Specialization {
  id: string;
  name: string;
  description: string;
  doctors: number;
  department: string;
  status: "Active" | "Inactive";
}

const specializationsData: Specialization[] = [
  {
    id: "1",
    name: "Cardiology",
    description: "Diagnosis and treatment of heart disorders",
    doctors: 5,
    department: "Internal Medicine",
    status: "Active"
  },
  {
    id: "2",
    name: "Neurology", 
    description: "Diagnosis and treatment of disorders of the nervous system",
    doctors: 3,
    department: "Neuroscience",
    status: "Active"
  },
  {
    id: "3",
    name: "Pediatrics",
    description: "Medical care of infants, children, and adolescents",
    doctors: 7,
    department: "Child Health",
    status: "Active"
  },
  {
    id: "4",
    name: "Orthopedics",
    description: "Treatment of the musculoskeletal system",
    doctors: 4,
    department: "Surgery",
    status: "Active"
  },
  {
    id: "5",
    name: "Dermatology",
    description: "Diagnosis and treatment of skin disorders",
    doctors: 2,
    department: "Skin Health",
    status: "Active"
  },
  {
    id: "6",
    name: "Psychiatry",
    description: "Diagnosis, prevention, and treatment of mental disorders",
    doctors: 3,
    department: "Mental Health",
    status: "Inactive"
  },
  {
    id: "7",
    name: "Ophthalmology",
    description: "Diagnosis and treatment of eye disorders",
    doctors: 2,
    department: "Eye Care",
    status: "Active"
  },
  {
    id: "8",
    name: "Gynecology",
    description: "Health of the female reproductive system",
    doctors: 2,
    department: "Women's Health",
    status: "Active"
  }
];

const getStatusColor = (status: Specialization["status"]) => {
  switch (status) {
    case "Active":
      return "bg-green-100 text-green-800 hover:bg-green-100";
    case "Inactive":
      return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100";
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-100";
  }
};

const statisticsData = [
  { name: "Cardiology", count: 5 },
  { name: "Neurology", count: 3 },
  { name: "Pediatrics", count: 7 },
  { name: "Orthopedics", count: 4 }
];

export const SpecializationsComponent = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const filteredSpecializations = specializationsData.filter(specialization =>
    specialization.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    specialization.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    specialization.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEditSpecialization = (id: string) => {
    navigate(`/specializations/edit/${id}`);
  };

  const handleDeleteSpecialization = (id: string, name: string) => {
    // In a real app, you'd show a confirmation dialog and then delete from backend
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      console.log("Deleting specialization:", id);
      toast.success("Specialization deleted successfully");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => navigate("/dashboard")}
          className="p-2"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Specializations</h1>
          <p className="text-muted-foreground">Manage medical specializations in your clinic.</p>
        </div>
      </div>

      {/* Specializations List */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Specializations List</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">View and manage all medical specializations.</p>
            </div>
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Specialization
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search Specializations"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Table */}
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Doctors</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSpecializations.map((specialization) => (
                  <TableRow key={specialization.id}>
                    <TableCell className="font-medium">{specialization.name}</TableCell>
                    <TableCell className="max-w-xs truncate">{specialization.description}</TableCell>
                    <TableCell>{specialization.doctors}</TableCell>
                    <TableCell>{specialization.department}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusColor(specialization.status)}>
                        {specialization.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEditSpecialization(specialization.id)}>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Eye className="h-4 w-4 mr-2" />
                            View Doctors
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-red-600"
                            onClick={() => handleDeleteSpecialization(specialization.id, specialization.name)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Specialization Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Specialization Statistics</CardTitle>
          <p className="text-sm text-muted-foreground">Overview of specializations and associated doctors.</p>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {statisticsData.map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="text-center">
                    <h3 className="font-medium text-sm text-muted-foreground mb-2">{stat.name}</h3>
                    <div className="w-full h-16 bg-muted rounded mb-4 flex items-end justify-center">
                      <div 
                        className="bg-primary w-8 rounded-t" 
                        style={{ height: `${(stat.count / 7) * 100}%` }}
                      />
                    </div>
                    <p className="text-2xl font-bold">{stat.count}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add Specialization Dialog */}
      <AddSpecializationDialog 
        open={isAddDialogOpen} 
        onOpenChange={setIsAddDialogOpen} 
      />
    </div>
  );
};