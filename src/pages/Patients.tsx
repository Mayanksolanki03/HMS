import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PatientsListComponent } from "@/components/patients/PatientsListComponent";

const Patients = () => {
  return (
    <DashboardLayout>
      <PatientsListComponent />
    </DashboardLayout>
  );
};

export default Patients;