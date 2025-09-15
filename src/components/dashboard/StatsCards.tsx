import { DollarSign, Calendar, Users, Settings } from "lucide-react";

const stats = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1% from last month",
    icon: DollarSign,
    iconColor: "text-green-600",
    bgColor: "bg-green-50"
  },
  {
    title: "Appointments",
    value: "+2,350",
    change: "+10.1% from last month", 
    icon: Calendar,
    iconColor: "text-blue-600",
    bgColor: "bg-blue-50"
  },
  {
    title: "Patients",
    value: "+12,234",
    change: "+19% from last month",
    icon: Users,
    iconColor: "text-orange-600", 
    bgColor: "bg-orange-50"
  },
  {
    title: "Staff",
    value: "+573",
    change: "+19% from last month",
    icon: Settings,
    iconColor: "text-purple-600",
    bgColor: "bg-purple-50"
  }
];

export const StatsCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">{stat.title}</p>
            <p className="text-2xl font-bold text-foreground mb-2">{stat.value}</p>
            <p className="text-xs text-green-600 font-medium">{stat.change}</p>
          </div>
        </div>
      ))}
    </div>
  );
};