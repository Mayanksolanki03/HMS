import { useState } from "react";
import { ArrowLeft, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";

export const EditDoctorForm = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("certifications");

  const certifications = [
    {
      title: "Board Certification in Cardiology",
      organization: "American Board of Internal Medicine",
      year: "2018"
    },
    {
      title: "Advanced Cardiac Life Support (ACLS)",
      organization: "American Heart Association",
      year: "2022"
    },
    {
      title: "Residency in Internal Medicine",
      organization: "Massachusetts General Hospital",
      year: "2015"
    }
  ];

  const educations = [
    {
      title: "MD",
      organization: "Harvard Medical School",
      year: "2012"
    },
    {
      title: "Residency in Internal Medicine",
      organization: "Massachusetts General Hospital",
      year: "2015"
    },
    {
      title: "Residency in Internal Medicine",
      organization: "Massachusetts General Hospital",
      year: "2015"
    }
  ];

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
        <h1 className="text-2xl font-semibold text-foreground">Edit Doctor</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Image */}
        <Card className="lg:col-span-1">
          <CardContent className="p-6 space-y-4">
            <div>
              <h3 className="text-lg font-medium mb-2">Profile Image</h3>
              <p className="text-sm text-muted-foreground mb-4">Update the doctor's profile image</p>
              
              <div className="flex flex-col items-center space-y-4">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center">
                  <User className="h-12 w-12 text-muted-foreground" />
                </div>
                <Button variant="outline">Change Image</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card className="lg:col-span-1">
          <CardContent className="p-6 space-y-4">
            <div>
              <h3 className="text-lg font-medium mb-2">Personal Information</h3>
              <p className="text-sm text-muted-foreground mb-4">Update the doctor's personal and contact information</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" defaultValue="Dr. Sarah Johnson" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="specialty">Specialty</Label>
                  <Select defaultValue="cardiology">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cardiology">Cardiology</SelectItem>
                      <SelectItem value="neurology">Neurology</SelectItem>
                      <SelectItem value="pediatrics">Pediatrics</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue="sarah.johnson@medixpro.com" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" defaultValue="+1 (555) 123-4567" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select defaultValue="active">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="on-leave">On Leave</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="experience">Years of Experience</Label>
                  <Input id="experience" defaultValue="8" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select defaultValue="cardiology">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cardiology">Cardiology</SelectItem>
                      <SelectItem value="neurology">Neurology</SelectItem>
                      <SelectItem value="pediatrics">Pediatrics</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="address">Office Address</Label>
                  <Input id="address" defaultValue="123 Medical Center Dr, Suite 456, Boston, MA 02115" />
                </div>
                
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="languages">Languages Spoken</Label>
                  <Input id="languages" defaultValue="English, Spanish" />
                  <p className="text-xs text-muted-foreground">Separate languages with commas</p>
                </div>
                
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="biography">Biography</Label>
                  <Textarea 
                    id="biography" 
                    rows={3}
                    defaultValue="Dr. Sarah Johnson is a board-certified cardiologist with over 8 years of experience in diagnosing and treating heart conditions. She specializes in preventive cardiology and heart failure management."
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Qualifications */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-medium mb-2">Qualifications</h3>
              <p className="text-sm text-muted-foreground mb-4">Update education and certification information</p>
            </div>

            <div>
              <h4 className="text-base font-medium mb-4">Qualifications</h4>
              
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="educations">Educations</TabsTrigger>
                  <TabsTrigger value="certifications">Certifications</TabsTrigger>
                </TabsList>
                
                <TabsContent value="certifications" className="space-y-4">
                  {certifications.map((cert, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <h5 className="font-medium">{cert.title}</h5>
                          <p className="text-sm text-muted-foreground">{cert.organization} • {cert.year}</p>
                        </div>
                        <Button variant="ghost" size="sm">Edit</Button>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" size="sm">+ Add Certification</Button>
                </TabsContent>
                
                <TabsContent value="educations" className="space-y-4">
                  {educations.map((education, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <h5 className="font-medium">{education.title}</h5>
                          <p className="text-sm text-muted-foreground">{education.organization} • {education.year}</p>
                        </div>
                        <Button variant="ghost" size="sm">Edit</Button>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" size="sm">+ Add Education</Button>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-end gap-4">
        <Button variant="outline" onClick={() => navigate("/doctors-list")}>
          Cancel
        </Button>
        <Button>
          Save Changes
        </Button>
      </div>
    </div>
  );
};