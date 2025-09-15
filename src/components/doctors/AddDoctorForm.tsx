import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PersonalInformationTab } from "./PersonalInformationTab";
import { ProfessionalDetailsTab } from "./ProfessionalDetailsTab";
import { AccountSettingsTab } from "./AccountSettingsTab";

export const AddDoctorForm = () => {
  const [activeTab, setActiveTab] = useState("personal");

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link to="/doctors-list">
          <Button variant="ghost" size="sm" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Add Doctor</h1>
          <p className="text-muted-foreground">Add a new doctor to your clinic.</p>
        </div>
      </div>

      {/* Form Container */}
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-muted/30">
            <TabsTrigger 
              value="personal" 
              className="data-[state=active]:bg-white data-[state=active]:text-foreground"
            >
              Personal Information
            </TabsTrigger>
            <TabsTrigger 
              value="professional" 
              className="data-[state=active]:bg-white data-[state=active]:text-foreground"
            >
              Professional Details
            </TabsTrigger>
            <TabsTrigger 
              value="account" 
              className="data-[state=active]:bg-white data-[state=active]:text-foreground"
            >
              Account Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="personal" className="space-y-6">
            <PersonalInformationTab />
          </TabsContent>

          <TabsContent value="professional" className="space-y-6">
            <ProfessionalDetailsTab />
          </TabsContent>

          <TabsContent value="account" className="space-y-6">
            <AccountSettingsTab />
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 mt-8 pt-6 border-t">
          <Button variant="outline" className="px-8">
            Cancel
          </Button>
          <Button className="px-8 bg-healthcare-primary hover:bg-healthcare-primary/90">
            Save Doctor
          </Button>
        </div>
      </div>
    </div>
  );
};