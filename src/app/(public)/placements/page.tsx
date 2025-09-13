
import { PageHeader } from "@/components/feature/page-header";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Briefcase } from "lucide-react";

export default function PlacementsPage() {
  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8 animate-fade-in">
      <PageHeader 
        title="Placements" 
        description="Learn about the career success of our graduates." 
      />
      <Card className="animate-slide-in-from-bottom">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Briefcase className="h-6 w-6 text-primary" />
            Placement Records
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>S.NO</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Roll no</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Package</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    Placement data will be added soon. Please check back later.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
