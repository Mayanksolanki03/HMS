import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { EditDoctorForm } from "@/components/doctors/EditDoctorForm";

const EditDoctor = () => {
  return (
    <DashboardLayout>
      <EditDoctorForm />
    </DashboardLayout>
  );
};

export default EditDoctor;