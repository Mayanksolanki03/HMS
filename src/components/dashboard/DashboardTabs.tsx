import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DashboardTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "analytics", label: "Analytics" },
  { id: "reports", label: "Reports" },
  { id: "notifications", label: "Notifications" },
];

export const DashboardTabs = ({ activeTab, onTabChange }: DashboardTabsProps) => {
  return (
    <div className="flex gap-2 mb-8">
      {tabs.map((tab) => (
        <Button
          key={tab.id}
          variant={activeTab === tab.id ? "default" : "ghost"}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            "rounded-lg font-medium",
            activeTab === tab.id 
              ? "bg-white text-foreground shadow-sm border border-border" 
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {tab.label}
        </Button>
      ))}
    </div>
  );
};