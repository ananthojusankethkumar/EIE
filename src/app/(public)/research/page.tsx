
import { PageHeader } from "@/components/feature/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BookMarked, Users, GraduationCap, Link as LinkIcon } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const facultyPublications = [
    {
        name: "Dr.M Vasu babu",
        title: "Design and Analysis of Piezoelectric MEMS Resonator",
        journal: "International Journal for Research in Applied Science & Engineering Technology (IJRASET)",
        issn: "2321-9653",
        volume: "pg 2881",
        year: "June 2025",
        indexing: "UGC",
        link: "#",
    },
    {
        name: "Dr.M Vasu babu",
        title: "Automated Food Grain Monitoring System Using IOT",
        journal: "International Journal for Research in Applied Science & Engineering Technology (IJRASET)",
        issn: "2321-9653",
        volume: "pg 2912",
        year: "June 2025",
        indexing: "UGC",
        link: "https://doi.org/10.22214/ijraset.2025.714",
    },
    {
        name: "Mr. P Srinivas",
        title: "SCADA-Based Waste Management & Recycling System",
        journal: "International Journal for Research in Applied Science & Engineering Technology (IJRASET)",
        issn: "2321-9653",
        volume: "pg 2912",
        year: "June 2025",
        indexing: "UGC",
        link: "https://doi.org/10.22214/ijraset.2025.72729",
    },
    {
        name: "Mrs. C. Chitra",
        title: "Automatic PCB Verification System through Image Processing using LabVIEW",
        journal: "International Journal for Research in Applied Science & Engineering Technology (IJRASET)",
        issn: "2321-9653",
        volume: "pg 3498",
        year: "June 2025",
        indexing: "UGC",
        link: "https://doi.org/10.22214/ijraset.2025.72809",
    },
    {
        name: "Mr.B. Vasu Naik",
        title: "Integration of Wireless Charging Into Road Networks for Electrical Vehicles",
        journal: "International Journal for Research in Applied Science & Engineering Technology (IJRASET)",
        issn: "2321-9653",
        volume: "pg 3338",
        year: "June 2025",
        indexing: "UGC",
        link: "https://doi.org/10.22214/ijraset.2025.7281",
    },
    {
        name: "Mrs. K Bhavani",
        title: "Design and implementation of Real Time Patient Monitoring System",
        journal: "International Journal for Research in Applied Science & Engineering Technology (IJRASET)",
        issn: "2321-9653",
        volume: "pg 2869",
        year: "June 2025",
        indexing: "UGC",
        link: "https://doi.org/10.22214/ijraset.2025.73106",
    },
];

const studentPublications = [
    {
        authors: "N. Vishwateja, S. Ankitha, Najmin Begum",
        title: "Automatic PCB Verification System through Image Processing using LabVIEW",
        journal: "International Journal for Research in Applied Science & Engineering Technology (IJRASET)",
        issn: "2321-9653",
        volume: "13",
        indexing: "Journal",
        year: "2024-25",
        link: "#",
    },
    {
        authors: "E. Bhavana, P. Manideep, S. Dinesh Kumar",
        title: "Integration of Wireless Charging Into Road Networks for Electrical Vehicles",
        journal: "International Journal for Research in Applied Science & Engineering Technology (IJRASET)",
        issn: "2321-9653",
        volume: "13",
        indexing: "Journal",
        year: "2024-25",
        link: "#",
    },
    {
        authors: "G. Dinesh, M. Hema Varshini, P. Chandrika",
        title: "Design and implementation of Real Time Patient Monitoring System",
        journal: "International Journal for Research in Applied Science & Engineering Technology (IJRASET)",
        issn: "2321-9653",
        volume: "13",
        indexing: "Journal",
        year: "2024-25",
        link: "#",
    },
    {
        authors: "P. Rakesh, T. Sai Sumanth, B. Harsha Vardhan, G. Yeshwanth",
        title: "Automated Food Grain Monitoring System Using IOT",
        journal: "International Journal for Research in Applied Science & Engineering Technology (IJRASET)",
        issn: "2321-9653",
        volume: "13",
        indexing: "Journal",
        year: "2024-25",
        link: "#",
    },
    {
        authors: "CH. Hemanth, V. Lokesh, R. Sai Kiran",
        title: "Design and Analysis of Piezoelectric MEMS Resonator",
        journal: "International Journal for Research in Applied Science & Engineering Technology (IJRASET)",
        issn: "2321-9653",
        volume: "13",
        indexing: "Journal",
        year: "2024-25",
        link: "#",
    },
    {
        authors: "N. Akhil, M. Akhila, Y. Akhila",
        title: "SCADA-Based Waste Management & Recycling System",
        journal: "International Journal for Research in Applied Science & Engineering Technology (IJRASET)",
        issn: "2321-9653",
        volume: "13",
        indexing: "Journal",
        year: "2024-25",
        link: "#",
    },
    {
        authors: "G. Dinesh, M. Hema Varshini, P. Chandrika",
        title: "Design and implementation of Real Time Patient Monitoring System",
        journal: "International Journal for Research in Applied Science & Engineering Technology (IJRASET)",
        issn: "2321-9653",
        volume: "13",
        indexing: "Journal",
        year: "2024-25",
        link: "#",
    }
];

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
                    <TableHead>Article Link</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {facultyPublications.length > 0 ? (
                    facultyPublications.map((pub, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{pub.name}</TableCell>
                        <TableCell>{pub.title}</TableCell>
                        <TableCell>{pub.journal}</TableCell>
                        <TableCell>{pub.issn}</TableCell>
                        <TableCell>{pub.volume}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{pub.indexing}</Badge>
                        </TableCell>
                        <TableCell>{pub.year}</TableCell>
                        <TableCell>
                          {pub.link !== "#" ? (
                            <Button variant="ghost" size="icon" asChild>
                              <a href={pub.link} target="_blank" rel="noopener noreferrer">
                                <LinkIcon className="h-4 w-4" />
                              </a>
                            </Button>
                          ) : (
                            <span>N/A</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center h-24 text-muted-foreground">
                        No faculty publications have been added yet. Data will be populated soon.
                      </TableCell>
                    </TableRow>
                  )}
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
                    <TableHead>Article Link</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                   {studentPublications.length > 0 ? (
                    studentPublications.map((pub, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{pub.authors}</TableCell>
                        <TableCell>{pub.title}</TableCell>
                        <TableCell>{pub.journal}</TableCell>
                        <TableCell>{pub.issn}</TableCell>
                        <TableCell>{pub.volume}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{pub.indexing}</Badge>
                        </TableCell>
                        <TableCell>{pub.year}</TableCell>
                        <TableCell>
                          {pub.link !== "#" ? (
                            <Button variant="ghost" size="icon" asChild>
                              <a href={pub.link} target="_blank" rel="noopener noreferrer">
                                <LinkIcon className="h-4 w-4" />
                              </a>
                            </Button>
                          ) : (
                            <span>N/A</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center h-24 text-muted-foreground">
                        No student publications have been added yet. Data will be populated soon.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
