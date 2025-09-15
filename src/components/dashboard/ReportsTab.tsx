import { Button } from "@/components/ui/button";
import { FileText, Download } from "lucide-react";

export const ReportsTab = () => {
  return (
    <div>
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-foreground mb-2">Available Reports</h3>
        <p className="text-muted-foreground">Access and generate detailed reports</p>
      </div>

      {/* Report Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <h4 className="font-semibold text-foreground mb-2">Financial Reports</h4>
          <p className="text-sm text-muted-foreground mb-6">Revenue, expenses, and billing</p>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">Monthly Revenue Summary</p>
                  <p className="text-xs text-muted-foreground">Updated: Today</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">Quarterly Financial Analysis</p>
                  <p className="text-xs text-muted-foreground">Updated: Today</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">Quarterly Financial Analysis</p>
                  <p className="text-xs text-muted-foreground">Updated: Today</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <h4 className="font-semibold text-foreground mb-2">Patient Reports</h4>
          <p className="text-sm text-muted-foreground mb-6">Demographics and visit analytics</p>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">New Patient Registrations</p>
                  <p className="text-xs text-muted-foreground">Updated: Today</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">Patient Demographics</p>
                  <p className="text-xs text-muted-foreground">Updated: Today</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">Visit Frequency Analysis</p>
                  <p className="text-xs text-muted-foreground">Updated: Today</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <h4 className="font-semibold text-foreground mb-2">Operational Reports</h4>
          <p className="text-sm text-muted-foreground mb-6">Staff, inventory, and efficiency</p>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">Staff Performance Metrics</p>
                  <p className="text-xs text-muted-foreground">Updated: Today</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">Inventory Status</p>
                  <p className="text-xs text-muted-foreground">Updated: Today</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">Room Utilization</p>
                  <p className="text-xs text-muted-foreground">Updated: Today</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Report Activity */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
        <h4 className="font-semibold text-foreground mb-2">Recent Report Activity</h4>
        <p className="text-sm text-muted-foreground mb-6">Reports generated or viewed recently</p>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-medium">
                J
              </div>
              <div>
                <p className="font-medium text-foreground">Dr. Johnson generated Monthly Revenue Summary</p>
                <p className="text-sm text-muted-foreground">2 hours ago</p>
              </div>
            </div>
            <Button variant="outline" size="sm">View</Button>
          </div>
          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center font-medium">
                S
              </div>
              <div>
                <p className="font-medium text-foreground">Admin Sarah viewed Staff Performance Metrics</p>
                <p className="text-sm text-muted-foreground">Yesterday, 4:30 PM</p>
              </div>
            </div>
            <Button variant="outline" size="sm">View</Button>
          </div>
          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-medium">
                K
              </div>
              <div>
                <p className="font-medium text-foreground">Admin Sarah viewed Staff Performance Metrics</p>
                <p className="text-sm text-muted-foreground">Yesterday, 4:30 PM</p>
              </div>
            </div>
            <Button variant="outline" size="sm">View</Button>
          </div>
        </div>
      </div>
    </div>
  );
};