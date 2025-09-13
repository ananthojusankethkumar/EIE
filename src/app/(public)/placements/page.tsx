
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

const placementsData = [
    { sno: 1, name: 'Mr.M.Dinesh', rollno: '17891A1017', company: 'Byjus', pkg: '10LPA' },
    { sno: 2, name: 'Ms.K.Vishnu Priya', rollno: '17891A1048', company: 'PWC', pkg: '6 LPA' },
    { sno: 3, name: 'Ms.D.Sahithi Bharadwaj', rollno: '17891A1017', company: 'Accenture', pkg: '4.5LPA' },
    { sno: 4, name: 'Mr.V.Vinaysai', rollno: '17891A1018', company: 'Accenture', pkg: '4.5LPA' },
    { sno: 5, name: 'Ms.M.Pranathi', rollno: '17891A1037', company: 'Cognizant', pkg: '4.5 LPA' },
    { sno: 6, name: 'Ms.C.Deekshitha', rollno: '17891A1016', company: 'TCS', pkg: '3.6LPA' },
    { sno: 7, name: 'Ms.M.Bhavana Reddy', rollno: '18891A1018', company: 'Wipro', pkg: '6.5LPA' },
    { sno: 8, name: 'PYDIPALLI DHRUVITHA', rollno: '20891A1016', company: 'DEXTERITY EDUTECH PRIVATE LIMITED', pkg: '4LPA' },
    { sno: 9, name: 'SHAIKTHASEEM', rollno: '20891A1020', company: 'DEXTERITY EDUTECH PRIVATE LIMITED', pkg: '4LPA' },
    { sno: 10, name: 'RANKA AJAY KUMAR', rollno: '21895A1001', company: 'DEXTERITY EDUTECH PRIVATE LIMITED', pkg: '4LPA' },
    { sno: 11, name: 'PARLAPELLI VENKATESH', rollno: '20891A1005', company: 'DEXTERITY EDUTECH PRIVATE LIMITED', pkg: '4LPA' },
    { sno: 12, name: 'BOLLOJU VISWA', rollno: '20891A1003', company: 'ACCENTURE', pkg: '4.5LPA' },
    { sno: 13, name: 'BUPANI SHIVAPRASAD', rollno: '20891A1004', company: 'ACCENTURE', pkg: '4.5LPA' },
    { sno: 14, name: 'M.SUSHEEL KUMAR GOUD', rollno: '20891A1011', company: 'ACCENTURE', pkg: '4.5LPA' },
    { sno: 15, name: 'M.MANISHA REDDY', rollno: '20891A1013', company: 'ACCENTURE', pkg: '4.5LPA' },
    { sno: 16, name: 'PARIYADA VAISHNAVI', rollno: '20891A1022', company: 'ACCENTURE', pkg: '4.5LPA' },
    { sno: 17, name: 'ANTHATI SHIVA KUMAR', rollno: '21891A1001', company: 'SPINCO BIOTECH PVT.LTD', pkg: '3.5LPA' },
    { sno: 18, name: 'GUNTOJU SHIVA', rollno: '21891A1010', company: 'SPINCO BIOTECH PVT.LTD', pkg: '3.5LPA' },
    { sno: 19, name: 'K.SHIVA SAI KRISHNA', rollno: '21891A1018', company: 'SPINCO BIOTECH PVT.LTD', pkg: '3.5LPA' },
    { sno: 20, name: 'M.BHARATHPAL REDDY', rollno: '21891A1021', company: 'SPINCO BIOTECH PVT.LTD', pkg: '3.5LPA' },
    { sno: 21, name: 'M.EGNA SAI BHARADWAJ', rollno: '21891A1025', company: 'SPINCO BIOTECH PVT.LTD', pkg: '3.5LPA' },
    { sno: 22, name: 'A.PAVAN KUMAR', rollno: '21891A1007', company: 'SPINCO BIOTECH PVT.LTD', pkg: '3.5LPA' },
    { sno: 23, name: 'JAKKA RITHWIK REDDY', rollno: '21891A1012', company: 'INDIAN CEMENT', pkg: '3.75LPA' },
    { sno: 24, name: 'GUTTULA SATISH', rollno: '21891A1009', company: 'INDIAN CEMENT', pkg: '3.75LPA' },
];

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
                {placementsData.length > 0 ? (
                  placementsData.map((placement) => (
                    <TableRow key={placement.sno}>
                      <TableCell>{placement.sno}</TableCell>
                      <TableCell>{placement.name}</TableCell>
                      <TableCell>{placement.rollno}</TableCell>
                      <TableCell>{placement.company}</TableCell>
                      <TableCell>{placement.pkg}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                      Placement data will be added soon. Please check back later.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
