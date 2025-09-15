import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DoctorsListComponent } from "@/components/doctors/DoctorsListComponent";

const DoctorsList = () => {
  return (
    <DashboardLayout>
      <DoctorsListComponent />
    </DashboardLayout>
  );
};

export default DoctorsList;