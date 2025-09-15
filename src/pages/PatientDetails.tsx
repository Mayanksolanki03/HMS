import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PatientDetailsComponent } from "@/components/patients/PatientDetailsComponent";

const PatientDetails = () => {
  return (
    <DashboardLayout>
      <PatientDetailsComponent />
    </DashboardLayout>
  );
};

export default PatientDetails;