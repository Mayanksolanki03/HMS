import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { DashboardTabs } from "@/components/dashboard/DashboardTabs";
import { OverviewTab } from "@/components/dashboard/OverviewTab";
import { NotificationsTab } from "@/components/dashboard/NotificationsTab";
import { ReportsTab } from "@/components/dashboard/ReportsTab";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewTab />;
      case "analytics":
        return (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-border text-center">
            <h3 className="text-xl font-semibold text-foreground mb-2">Analytics</h3>
            <p className="text-muted-foreground">Advanced analytics coming soon...</p>
          </div>
        );
      case "reports":
        return <ReportsTab />;
      case "notifications":
        return <NotificationsTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
      <StatsCards />
      <DashboardTabs activeTab={activeTab} onTabChange={setActiveTab} />
      {renderTabContent()}
    </DashboardLayout>
  );
};

export default Dashboard;