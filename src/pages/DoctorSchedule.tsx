import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DoctorScheduleComponent } from "@/components/schedule/DoctorScheduleComponent";

const DoctorSchedule = () => {
  return (
    <DashboardLayout>
      <DoctorScheduleComponent />
    </DashboardLayout>
  );
};

export default DoctorSchedule;