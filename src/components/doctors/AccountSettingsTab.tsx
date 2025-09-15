import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

export const AccountSettingsTab = () => {
  const [formData, setFormData] = useState({
    username: "",
    temporaryPassword: "",
    emailAddress: "",
  });

  const [systemAccess, setSystemAccess] = useState({
    patientRecords: true,
    prescriptions: true,
    billing: true,
    reports: true,
  });

  const [notifications, setNotifications] = useState({
    appointmentNotifications: false,
    patientUpdates: false,
    systemNotifications: false,
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSystemAccessChange = (field: string, value: boolean) => {
    setSystemAccess(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationChange = (field: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-2">Account Settings</h2>
        <p className="text-muted-foreground">Configure the doctor's account and system access.</p>
      </div>

      <div className="space-y-8">
        {/* Account Credentials */}
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Username
              </label>
              <Input
                placeholder="Enter Username"
                value={formData.username}
                onChange={(e) => handleInputChange("username", e.target.value)}
                className="h-12"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Temporary Password
              </label>
              <Input
                type="password"
                placeholder="Enter Password"
                value={formData.temporaryPassword}
                onChange={(e) => handleInputChange("temporaryPassword", e.target.value)}
                className="h-12"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Email Address
            </label>
            <Input
              type="email"
              placeholder="Enter your License Number"
              value={formData.emailAddress}
              onChange={(e) => handleInputChange("emailAddress", e.target.value)}
              className="h-12"
            />
            <p className="text-sm text-muted-foreground mt-2">
              This will be used for login and notifications.
            </p>
          </div>
        </div>

        {/* System Access */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-6">System Access</h3>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-foreground">Patient Records</p>
                <p className="text-sm text-muted-foreground">Allow access to patient records</p>
              </div>
              <Switch
                checked={systemAccess.patientRecords}
                onCheckedChange={(checked) => handleSystemAccessChange("patientRecords", checked)}
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-foreground">Prescriptions</p>
                <p className="text-sm text-muted-foreground">Allow creating and managing prescriptions</p>
              </div>
              <Switch
                checked={systemAccess.prescriptions}
                onCheckedChange={(checked) => handleSystemAccessChange("prescriptions", checked)}
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-foreground">Billing</p>
                <p className="text-sm text-muted-foreground">Allow access to billing information</p>
              </div>
              <Switch
                checked={systemAccess.billing}
                onCheckedChange={(checked) => handleSystemAccessChange("billing", checked)}
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-foreground">Reports</p>
                <p className="text-sm text-muted-foreground">Allow access to reports and analytics</p>
              </div>
              <Switch
                checked={systemAccess.reports}
                onCheckedChange={(checked) => handleSystemAccessChange("reports", checked)}
              />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-6">Notifications</h3>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-foreground">Appointment Notifications</p>
                <p className="text-sm text-muted-foreground">Receive notifications for new appointments</p>
              </div>
              <Switch
                checked={notifications.appointmentNotifications}
                onCheckedChange={(checked) => handleNotificationChange("appointmentNotifications", checked)}
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-foreground">Patient Updates</p>
                <p className="text-sm text-muted-foreground">Receive notifications for patient updates</p>
              </div>
              <Switch
                checked={notifications.patientUpdates}
                onCheckedChange={(checked) => handleNotificationChange("patientUpdates", checked)}
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-foreground">System Notifications</p>
                <p className="text-sm text-muted-foreground">Receive system and administrative notifications</p>
              </div>
              <Switch
                checked={notifications.systemNotifications}
                onCheckedChange={(checked) => handleNotificationChange("systemNotifications", checked)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};