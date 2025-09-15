import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { TodayAppointmentsComponent } from "@/components/appointments/TodayAppointmentsComponent";

const TodayAppointments = () => {
  return (
    <DashboardLayout>
      <TodayAppointmentsComponent />
    </DashboardLayout>
  );
};

export default TodayAppointments;