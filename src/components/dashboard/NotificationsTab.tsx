import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

export const NotificationsTab = () => {
  return (
    <div>
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-foreground mb-2">Notifications</h3>
        <p className="text-muted-foreground">Stay updated with important alerts and messages</p>
      </div>

      {/* Notification Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-foreground">Unread</h4>
            <Badge variant="secondary" className="bg-muted text-foreground">12</Badge>
          </div>
          <div className="space-y-4">
            <div className="p-3 bg-destructive/10 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-destructive rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">Urgent: Low medication stock</p>
                  <p className="text-xs text-muted-foreground mt-1">Amoxicillin stock is critically low. Please reorder 15 minutes ago</p>
                </div>
              </div>
            </div>
            <div className="p-3 bg-muted/30 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">New patient registration</p>
                  <p className="text-xs text-muted-foreground mt-1">Emily Parker has registered as a new patient. 1 hour ago</p>
                </div>
              </div>
            </div>
            <div className="p-3 bg-muted/30 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-muted-foreground rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">Quarterly Financial Analysis</p>
                  <p className="text-xs text-muted-foreground mt-1">Dr. Rodriguez has requested time off next week. 2 hours ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-foreground">Today</h4>
            <Badge variant="secondary" className="bg-success/20 text-success-foreground">8</Badge>
          </div>
          <div className="space-y-4">
            <div className="p-3 bg-muted/30 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">Appointment confirmed</p>
                  <p className="text-xs text-muted-foreground mt-1">Dr. Chen confirmed appointment with patient #23456. 4 hours ago</p>
                </div>
              </div>
            </div>
            <div className="p-3 bg-muted/30 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">Schedule change</p>
                  <p className="text-xs text-muted-foreground mt-1">Your 2:00 PM appointment has been rescheduled to 3:30 PM. 6 hours ago</p>
                </div>
              </div>
            </div>
            <div className="p-3 bg-muted/30 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">Staff meeting reminder</p>
                  <p className="text-xs text-muted-foreground mt-1">Weekly staff meeting today at 3:00 PM in Conference Room A. 5 hours ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-foreground">Earlier</h4>
            <Badge variant="secondary" className="bg-muted text-foreground">6</Badge>
          </div>
          <div className="space-y-4">
            <div className="p-3 bg-muted/30 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-muted-foreground rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">Appointment cancelled</p>
                  <p className="text-xs text-muted-foreground mt-1">Patient Thomas Brown cancelled his appointment for yesterday. Yesterday</p>
                </div>
              </div>
            </div>
            <div className="p-3 bg-muted/30 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">System maintenance</p>
                  <p className="text-xs text-muted-foreground mt-1">Scheduled system maintenance completed successfully. Yesterday</p>
                </div>
              </div>
            </div>
            <div className="p-3 bg-muted/30 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">New staff onboarding</p>
                  <p className="text-xs text-muted-foreground mt-1">Please welcome Dr. Lisa Wang to the Pediatrics department. 3 days ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <h4 className="font-semibold text-foreground mb-2">Notification Settings</h4>
          <p className="text-sm text-muted-foreground mb-6">Manage how you receive notifications</p>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Appointments</p>
                <p className="text-sm text-muted-foreground">New, cancelled, and rescheduled appointments</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Patient Updates</p>
                <p className="text-sm text-muted-foreground">New registrations and patient status changes</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Staff Alerts</p>
                <p className="text-sm text-muted-foreground">Schedule changes and staff announcements</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Staff Alerts</p>
                <p className="text-sm text-muted-foreground">Schedule changes and staff announcements</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <h4 className="font-semibold text-foreground mb-2">Delivery Methods</h4>
          <p className="text-sm text-muted-foreground mb-6">Manage how you receive notifications</p>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">In-app Notifications</p>
                <p className="text-sm text-muted-foreground">Receive notifications within the dashboard</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Email Notifications</p>
                <p className="text-sm text-muted-foreground">Receive notifications via email</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">SMS Notifications</p>
                <p className="text-sm text-muted-foreground">Receive notifications via text message</p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Push Notifications</p>
                <p className="text-sm text-muted-foreground">Receive notifications on your mobile device</p>
              </div>
              <Switch />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};