import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AddDoctorForm } from "@/components/doctors/AddDoctorForm";

const AddDoctor = () => {
  return (
    <DashboardLayout>
      <AddDoctorForm />
    </DashboardLayout>
  );
};

export default AddDoctor;