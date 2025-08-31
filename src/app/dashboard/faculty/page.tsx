import { PageHeader } from "@/components/feature/page-header";
import { FacultyManagement } from "@/components/feature/faculty-management";

export default function FacultyPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Faculty Management"
        description="Add, edit, and remove faculty profiles."
      />
      <FacultyManagement />
    </div>
  );
}
