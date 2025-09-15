import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DoctorProfileComponent } from "@/components/doctors/DoctorProfileComponent";

const DoctorProfile = () => {
  return (
    <DashboardLayout>
      <DoctorProfileComponent />
    </DashboardLayout>
  );
};

export default DoctorProfile;