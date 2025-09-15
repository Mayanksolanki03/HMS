import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardTabs } from "@/components/dashboard/DashboardTabs";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { OverviewTab } from "@/components/dashboard/OverviewTab";
import { NotificationsTab } from "@/components/dashboard/NotificationsTab";
import { ReportsTab } from "@/components/dashboard/ReportsTab";
import { Button } from "@/components/ui/button";
import { CalendarRange, Download } from "lucide-react";

const DashboardHome = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const renderTabContent = () => {
    switch (activeTab) {
      case "analytics":
        return <OverviewTab />;
      case "reports":
        return <ReportsTab />;
      case "notifications":
        return <NotificationsTab />;
      case "overview":
      default:
        return <OverviewTab />;
    }
  };

  return (
    <DashboardLayout>
      {/* Dashboard Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-muted px-4 py-2 rounded-lg">
            <CalendarRange className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Aug 27, 2024 – Aug 27, 2025</span>
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <p className="text-lg text-muted-foreground mb-8">
        Welcome back, Dr. Johnson! Here's what's happening today.
      </p>

      <StatsCards />
      <DashboardTabs activeTab={activeTab} onTabChange={setActiveTab} />
      {renderTabContent()}
    </DashboardLayout>
  );
};

export default DashboardHome;