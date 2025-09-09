
import { PageHeader } from "@/components/feature/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BookMarked, Users, GraduationCap } from "lucide-react";

export default function ResearchPage() {
  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8 animate-fade-in">
      <PageHeader 
        title="Research & Publications" 
        description="Explore the research activities and publications from our faculty and students." 
      />

      <div className="space-y-12">
        {/* Faculty Publications */}
        <Card className="animate-slide-in-from-bottom" style={{animationDelay: '100ms'}}>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Users className="h-6 w-6 text-primary" />
              Faculty Publications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Faculty Name</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Journal/Conference Name</TableHead>
                    <TableHead>ISSN Number</TableHead>
                    <TableHead>Page/Volume/Issue</TableHead>
                    <TableHead>Indexing</TableHead>
                    <TableHead>Published Year & Month</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={7} className="text-center h-24 text-muted-foreground">
                      No faculty publications have been added yet. Data will be populated soon.
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Student Publications */}
        <Card className="animate-slide-in-from-bottom" style={{animationDelay: '200ms'}}>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              Student Publications
            </CardTitle>
          </CardHeader>
          <CardContent>
             <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student Name(s) / Author(s)</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Journal/Conference Name</TableHead>
                    <TableHead>ISSN Number</TableHead>
                    <TableHead>Page/Volume/Issue</TableHead>
                    <TableHead>Indexing</TableHead>
                    <TableHead>Published Year & Month</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={7} className="text-center h-24 text-muted-foreground">
                      No student publications have been added yet. Data will be populated soon.
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
