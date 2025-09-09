
'use client';

import { PageHeader } from "@/components/feature/page-header";
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User } from 'lucide-react';

const facultyList = [
  { id: '1', fullName: 'Mr.P.Srinivas', position: 'Head of the Department(HOD)', profilePictureUrl: '' },
  { id: '2', fullName: 'Prof.Ch.V.Aditya kumar', position: 'Professor, Dean of Training and Corporate Relations', profilePictureUrl: '' },
  { id: '3', fullName: 'Dr.M.Vasu Babu', position: 'Associate Professor', profilePictureUrl: '' },
  { id: '4', fullName: 'Mr.B.Vasu Naik', position: 'Assistant Professor', profilePictureUrl: '' },
  { id: '5', fullName: 'Mrs.K.Bhavani', position: 'Assistant Professor', profilePictureUrl: '' },
  { id: '6', fullName: 'Mrs.C.Chitra', position: 'Assistant Professor', profilePictureUrl: '' },
  { id: '7', fullName: 'Mrs.G.Vijyalaxmi', position: 'Assistant Professor', profilePictureUrl: '' },
  { id: '8', fullName: 'Mrs.N.Roja', position: 'Assistant Professor', profilePictureUrl: '' },
];


export default function FacultyPage() {

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <PageHeader 
        title="Our Faculty" 
        description="Meet the dedicated and experienced professors and staff who are the backbone of our department." 
      />
      <div className="animate-fade-in">
        {facultyList.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {facultyList.map((faculty) => (
              <Card key={faculty.id} className="text-center transition-transform transform hover:scale-105 hover:shadow-xl">
                <CardContent className="pt-8 flex flex-col items-center">
                  <Avatar className="h-32 w-32 mb-4 border-4 border-primary/20">
                    {faculty.profilePictureUrl && <AvatarImage src={faculty.profilePictureUrl} data-ai-hint="person portrait" alt={faculty.fullName} />}
                    <AvatarFallback>{faculty.fullName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <h3 className="text-lg font-bold font-headline">{faculty.fullName}</h3>
                  <p className="text-sm text-muted-foreground">{faculty.position}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
           <Card>
              <CardContent className="flex flex-col items-center justify-center py-20 text-center">
                  <User className="h-16 w-16 text-muted-foreground" />
                  <p className="mt-4 text-xl font-medium text-muted-foreground">No Faculty Information Available</p>
                  <p className="text-sm text-muted-foreground">Please check back later for updates on our faculty members.</p>
              </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
