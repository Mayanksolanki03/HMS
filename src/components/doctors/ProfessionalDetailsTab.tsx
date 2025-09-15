import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const ProfessionalDetailsTab = () => {
  const [formData, setFormData] = useState({
    primarySpecialization: "",
    secondarySpecialization: "",
    medicalLicenseNumber: "",
    licenseExpiryDate: "",
    qualifications: "",
    yearsOfExperience: "",
    education: "",
    certifications: "",
    department: "",
    position: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const specializations = [
    "Cardiology",
    "Neurology", 
    "Pediatrics",
    "Orthopedics",
    "Dermatology",
    "Psychiatry",
    "Oncology",
    "Emergency Medicine",
    "Internal Medicine",
    "Surgery"
  ];

  const departments = [
    "Emergency Department",
    "Cardiology Department",
    "Neurology Department", 
    "Pediatrics Department",
    "Surgery Department",
    "Oncology Department"
  ];

  const positions = [
    "Chief of Medicine",
    "Senior Physician",
    "Physician",
    "Resident",
    "Consultant",
    "Department Head"
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-2">Professional Details</h2>
        <p className="text-muted-foreground">Enter the doctor's professional information.</p>
      </div>

      <div className="space-y-6">
        {/* Specializations */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Primary Specialization
            </label>
            <Select value={formData.primarySpecialization} onValueChange={(value) => handleInputChange("primarySpecialization", value)}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Select Specialization" />
              </SelectTrigger>
              <SelectContent>
                {specializations.map((spec) => (
                  <SelectItem key={spec} value={spec.toLowerCase()}>{spec}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Secondary Specialization (Optional)
            </label>
            <Select value={formData.secondarySpecialization} onValueChange={(value) => handleInputChange("secondarySpecialization", value)}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Select Specialization" />
              </SelectTrigger>
              <SelectContent>
                {specializations.map((spec) => (
                  <SelectItem key={spec} value={spec.toLowerCase()}>{spec}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* License Information */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Medical License Number
            </label>
            <Input
              placeholder="Enter your License Number"
              value={formData.medicalLicenseNumber}
              onChange={(e) => handleInputChange("medicalLicenseNumber", e.target.value)}
              className="h-12"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              License Expiry Date
            </label>
            <Input
              type="date"
              value={formData.licenseExpiryDate}
              onChange={(e) => handleInputChange("licenseExpiryDate", e.target.value)}
              className="h-12"
              placeholder="Aug 29, 2025"
            />
          </div>
        </div>

        {/* Qualifications */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Qualifications
          </label>
          <Textarea
            placeholder="Enter Qualifications (MD, PhD, etc.)"
            value={formData.qualifications}
            onChange={(e) => handleInputChange("qualifications", e.target.value)}
            className="min-h-20"
          />
        </div>

        {/* Years of Experience */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Years of Experience
          </label>
          <Input
            placeholder="Enter Years of Experience"
            value={formData.yearsOfExperience}
            onChange={(e) => handleInputChange("yearsOfExperience", e.target.value)}
            className="h-12"
          />
        </div>

        {/* Education & Training */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">Education & Training</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Education
              </label>
              <Textarea
                placeholder="Enter Education Details"
                value={formData.education}
                onChange={(e) => handleInputChange("education", e.target.value)}
                className="min-h-20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Certifications
              </label>
              <Textarea
                placeholder="Enter Certifications"
                value={formData.certifications}
                onChange={(e) => handleInputChange("certifications", e.target.value)}
                className="min-h-20"
              />
            </div>
          </div>
        </div>

        {/* Department & Position */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">Department & Position</h3>
          
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Department
              </label>
              <Select value={formData.department} onValueChange={(value) => handleInputChange("department", value)}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select Department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept.toLowerCase()}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Position
              </label>
              <Select value={formData.position} onValueChange={(value) => handleInputChange("position", value)}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select Position" />
                </SelectTrigger>
                <SelectContent>
                  {positions.map((pos) => (
                    <SelectItem key={pos} value={pos.toLowerCase()}>{pos}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};