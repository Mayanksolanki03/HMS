import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { UpcomingAppointmentsComponent } from "@/components/appointments/UpcomingAppointmentsComponent";

const UpcomingAppointments = () => {
  return (
    <DashboardLayout>
      <UpcomingAppointmentsComponent />
    </DashboardLayout>
  );
};

export default UpcomingAppointments;