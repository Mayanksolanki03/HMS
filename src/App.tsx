import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"; // ✅ added Navigate
import Index from "./pages/Index";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import DashboardHome from "./pages/DashboardHome";
import AddDoctor from "./pages/AddDoctor";
import DoctorsList from "./pages/DoctorsList";
import EditDoctor from "./pages/EditDoctor";
import DoctorProfile from "./pages/DoctorProfile";
import DoctorSchedule from "./pages/DoctorSchedule";
import Specializations from "./pages/Specializations";
import EditSpecialization from "./pages/EditSpecialization";
import Patients from "./pages/Patients";
import PatientDetails from "./pages/PatientDetails";
import Appointments from "./pages/Appointments";
import TodayAppointments from "./pages/TodayAppointments";
import UpcomingAppointments from "./pages/UpcomingAppointments";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// ✅ ProtectedRoute checks localStorage for userInfo
function ProtectedRoute({ children }: { children: JSX.Element }) {
  const userInfo = localStorage.getItem("userInfo");
  return userInfo ? children : <Navigate to="/" replace />;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* ✅ protect dashboard routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardHome />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-doctor"
            element={
              <ProtectedRoute>
                <AddDoctor />
              </ProtectedRoute>
            }
          />
          <Route
            path="/doctors-list"
            element={
              <ProtectedRoute>
                <DoctorsList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit-doctor/:id"
            element={
              <ProtectedRoute>
                <EditDoctor />
              </ProtectedRoute>
            }
          />
          <Route
            path="/doctor-profile/:id"
            element={
              <ProtectedRoute>
                <DoctorProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/doctor-schedule"
            element={
              <ProtectedRoute>
                <DoctorSchedule />
              </ProtectedRoute>
            }
          />
          <Route
            path="/specializations"
            element={
              <ProtectedRoute>
                <Specializations />
              </ProtectedRoute>
            }
          />
          <Route
            path="/specializations/edit/:id"
            element={
              <ProtectedRoute>
                <EditSpecialization />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patients"
            element={
              <ProtectedRoute>
                <Patients />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patient-details/:id"
            element={
              <ProtectedRoute>
                <PatientDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="/appointments"
            element={
              <ProtectedRoute>
                <Appointments />
              </ProtectedRoute>
            }
          />
          <Route
            path="/appointments/today"
            element={
              <ProtectedRoute>
                <TodayAppointments />
              </ProtectedRoute>
            }
          />
          <Route
            path="/appointments/upcoming"
            element={
              <ProtectedRoute>
                <UpcomingAppointments />
              </ProtectedRoute>
            }
          />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
