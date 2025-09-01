
'use client';

import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

import { PageHeader } from "@/components/feature/page-header";
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { User } from 'lucide-react';

type FacultyMember = {
  id: string;
  fullName: string;
  position: string;
  profilePictureUrl: string;
};

export default function FacultyPage() {
  const [facultyList, setFacultyList] = useState<FacultyMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        const q = query(collection(db, 'faculty'), orderBy('fullName', 'asc'));
        const querySnapshot = await getDocs(q);
        const faculty: FacultyMember[] = [];
        querySnapshot.forEach((doc) => {
          faculty.push({ id: doc.id, ...(doc.data() as Omit<FacultyMember, 'id'>) });
        });
        setFacultyList(faculty);
      } catch (error) {
        console.error('Error fetching faculty:', error);
        // Optionally, add toast notifications for errors
      } finally {
        setIsLoading(false);
      }
    };
    fetchFaculty();
  }, []);

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <PageHeader 
        title="Our Faculty" 
        description="Meet the dedicated and experienced professors and staff who are the backbone of our department." 
      />
      <div className="animate-fade-in">
        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <Card key={i}>
                <CardContent className="pt-6 flex flex-col items-center text-center">
                  <Skeleton className="h-32 w-32 rounded-full mb-4" />
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : facultyList.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {facultyList.map((faculty) => (
              <Card key={faculty.id} className="text-center transition-transform transform hover:scale-105 hover:shadow-xl">
                <CardContent className="pt-8 flex flex-col items-center">
                  <Avatar className="h-32 w-32 mb-4 border-4 border-primary/20">
                    <AvatarImage src={faculty.profilePictureUrl} data-ai-hint="person portrait" alt={faculty.fullName} />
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
