import { useState } from "react";
import { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  Users, 
  UserCheck, 
  Calendar, 
  Pill, 
  Truck, 
  Droplets, 
  CreditCard, 
  Building2, 
  Package, 
  ChevronDown,
  Menu,
  Moon,
  Bell,
  User
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardLayoutProps {
  children: ReactNode;
}

const menuItems = [
  { 
    id: "dashboard", 
    label: "Dashboard", 
    icon: LayoutDashboard, 
    hasSubmenu: true,
    submenu: ["Admin Dashboard", "Doctor Dashboard", "Patient Dashboard"]
  },
  { 
    id: "doctors", 
    label: "Doctors", 
    icon: Users, 
    hasSubmenu: true,
    submenu: ["Doctor list", "Add Doctor", "Doctor Schedule", "Specializations"]
  },
  { 
    id: "patients", 
    label: "Patients", 
    icon: UserCheck, 
    hasSubmenu: true,
    submenu: ["Patients List", "Add Patient"]
  },
  { 
    id: "appointments", 
    label: "Appointments", 
    icon: Calendar, 
    hasSubmenu: true,
    submenu: ["All Appointments", "Today's Appointments", "Upcoming Appointments", "Schedule New"]
  },
  { id: "prescription", label: "Prescription", icon: Pill, hasSubmenu: true },
  { id: "ambulance", label: "Ambulance", icon: Truck, hasSubmenu: true },
  { id: "pharmacy", label: "Pharmacy", icon: Pill, hasSubmenu: true },
  { id: "blood-bank", label: "Blood Bank", icon: Droplets, hasSubmenu: true },
  { id: "billing", label: "Billing", icon: CreditCard, hasSubmenu: true },
  { id: "departments", label: "Departments", icon: Building2, hasSubmenu: true },
  { id: "inventory", label: "Inventory", icon: Package, hasSubmenu: true },
];

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const [expandedItems, setExpandedItems] = useState<string[]>(["dashboard"]);
  const [selectedSubmenu, setSelectedSubmenu] = useState("Admin Dashboard");
  const navigate = useNavigate();

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  return (
    <div className="min-h-screen bg-healthcare-light">
      {/* Header */}
      <header className="bg-healthcare-primary h-16 flex items-center justify-between px-6 text-white">
        <div className="flex items-center gap-4">
          <div className="bg-white/20 p-2 rounded-lg">
            <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
              <div className="w-4 h-4 bg-healthcare-primary rounded-sm flex items-center justify-center">
                <div className="w-2 h-3 bg-white"></div>
                <div className="w-2 h-1 bg-white ml-0.5"></div>
              </div>
            </div>
          </div>
          <h1 className="text-xl font-semibold">MedixPro</h1>
          <Menu className="h-5 w-5 ml-4" />
        </div>
        
        <div className="flex items-center gap-4">
          <Moon className="h-5 w-5" />
          <Bell className="h-5 w-5" />
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <User className="h-4 w-4" />
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white min-h-screen shadow-sm">
          <nav className="p-4">
            {menuItems.map((item) => (
              <div key={item.id} className="mb-2">
                <button
                  onClick={() => item.hasSubmenu && toggleExpanded(item.id)}
                  className={cn(
                    "w-full flex items-center justify-between p-3 rounded-lg text-left hover:bg-healthcare-light transition-colors",
                    (item.id === "dashboard" && expandedItems.includes("dashboard")) ||
                    (item.id === "appointments" && expandedItems.includes("appointments"))
                      ? "bg-healthcare-light text-healthcare-primary" 
                      : "text-foreground"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </div>
                  {item.hasSubmenu && (
                    <ChevronDown 
                      className={cn(
                        "h-4 w-4 transition-transform",
                        expandedItems.includes(item.id) ? "rotate-180" : ""
                      )}
                    />
                  )}
                </button>
                
                {item.hasSubmenu && expandedItems.includes(item.id) && item.submenu && (
                  <div className="ml-8 mt-2 space-y-1">
                    {item.submenu.map((subitem) => {
                      const handleSubmenuClick = () => {
                        setSelectedSubmenu(subitem);
                        if (item.id === "doctors") {
                          if (subitem === "Doctor list") {
                            navigate("/doctors-list");
                          } else if (subitem === "Add Doctor") {
                            navigate("/add-doctor");
                          } else if (subitem === "Doctor Schedule") {
                            navigate("/doctor-schedule");
                          } else if (subitem === "Specializations") {
                            navigate("/specializations");
                          }
                        } else if (item.id === "patients") {
                          if (subitem === "Patients List") {
                            navigate("/patients");
                          } else if (subitem === "Add Patient") {
                            navigate("/add-patient");
                          }
                        } else if (item.id === "appointments") {
                          if (subitem === "All Appointments") {
                            navigate("/appointments");
                          } else if (subitem === "Today's Appointments") {
                            navigate("/appointments/today");
                          } else if (subitem === "Upcoming Appointments") {
                            navigate("/appointments/upcoming");
                          } else if (subitem === "Schedule New") {
                            navigate("/appointments/new");
                          }
                        }
                      };
                      
                      return (
                        <button
                          key={subitem}
                          onClick={handleSubmenuClick}
                          className={cn(
                            "block w-full text-left p-2 rounded text-sm transition-colors",
                            subitem === selectedSubmenu 
                              ? "bg-healthcare-primary text-white" 
                              : "text-muted-foreground hover:text-foreground hover:bg-healthcare-light"
                          )}
                        >
                          {subitem}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
};