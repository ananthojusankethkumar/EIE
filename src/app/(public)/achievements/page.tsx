
import { PageHeader } from "@/components/feature/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Medal, Star } from "lucide-react";
import Image from "next/image";

const goldMedalWinner = {
  name: "Ms. K. Vishnu Priya",
  id: "17891A1048",
  achievement: "A.Y. of 2020-21 with 8.5 CGPA",
  imageUrl: "https://picsum.photos/seed/achieve1/200/200",
  award: "JNTUH University Gold Medal",
  description: "Topper among all affiliated engineering colleges of JNTU-Hyderabad."
};

const academicAchievers = [
  {
    name: "Mr. ALUKA SUNNY",
    id: "19895A1001 (2018-22)",
    score: "7.50 CGPA",
    imageUrl: "https://picsum.photos/seed/achieve2/200/200"
  },
  {
    name: "Mr. AVULA RAKESH",
    id: "18895A1006 (2017-21)",
    score: "81.22%",
    imageUrl: "https://picsum.photos/seed/achieve3/200/200"
  },
  {
    name: "Ms. PAGIDI NIKHITHA",
    id: "18895A1003",
    score: "79.8% (2017-21)",
    imageUrl: "https://picsum.photos/seed/achieve4/200/200"
  },
  {
    name: "Ms. NUNE KAVYA",
    id: "17895A1001 (2016-20)",
    score: "77.5%",
    imageUrl: "https://picsum.photos/seed/achieve5/200/200"
  },
  {
    name: "Ms. T. SRINIDHI",
    id: "15891A1027 (2015-19)",
    score: "79.64%",
    imageUrl: "https://picsum.photos/seed/achieve6/200/200"
  },
  {
    name: "Mr. K M A RAHMAN KHAN",
    id: "14891A1002 (2014-18)",
    score: "79.77%",
    imageUrl: "https://picsum.photos/seed/achieve7/200/200"
  },
];


export default function AchievementsPage() {
  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8 animate-fade-in">
      <PageHeader title="Student Academic Achievements" description="Celebrating the outstanding accomplishments of our students." />
      
      {/* Gold Medal Winner Section */}
      <div className="mb-12 animate-slide-in-from-bottom" style={{animationDelay: '100ms'}}>
        <Card className="bg-primary/10 border-primary/50 overflow-hidden">
          <div className="grid md:grid-cols-2 items-center">
            <div className="p-8">
              <h2 className="text-2xl font-bold font-headline text-primary flex items-center gap-2 mb-2">
                <Medal className="h-8 w-8" />
                {goldMedalWinner.award}
              </h2>
              <p className="text-muted-foreground mb-6">{goldMedalWinner.description}</p>
              <div className="flex items-center gap-4">
                 <Avatar className="h-24 w-24 border-4 border-primary/20">
                    <AvatarImage src={goldMedalWinner.imageUrl} data-ai-hint="person portrait" alt={goldMedalWinner.name} />
                    <AvatarFallback>{goldMedalWinner.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                    <h3 className="text-xl font-bold font-headline">{goldMedalWinner.name}</h3>
                    <p className="text-muted-foreground">{goldMedalWinner.id}</p>
                    <p className="text-lg font-semibold text-primary mt-1">{goldMedalWinner.achievement}</p>
                </div>
              </div>
            </div>
             <div className="relative h-64 md:h-full">
                <Image src="https://picsum.photos/seed/medal/600/400" alt="Gold Medal" fill data-ai-hint="gold medal" className="object-cover" />
            </div>
          </div>
        </Card>
      </div>

      {/* Other Achievers Section */}
       <div className="animate-slide-in-from-bottom" style={{animationDelay: '200ms'}}>
        <h2 className="text-2xl font-bold font-headline text-center mb-8">Academic Toppers</h2>
         {academicAchievers.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {academicAchievers.map((student, index) => (
              <Card key={index} className="text-center transition-transform transform hover:scale-105 hover:shadow-xl">
                <CardContent className="pt-8 flex flex-col items-center">
                  <Avatar className="h-32 w-32 mb-4 border-4 border-primary/20">
                    <AvatarImage src={student.imageUrl} data-ai-hint="person portrait" alt={student.name} />
                    <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <h3 className="text-lg font-bold font-headline">{student.name}</h3>
                  <p className="text-sm text-muted-foreground">{student.id}</p>
                   <p className="text-md font-semibold text-primary mt-1">{student.score}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
           <Card>
              <CardContent className="flex flex-col items-center justify-center py-20 text-center">
                  <Star className="h-16 w-16 text-muted-foreground" />
                  <p className="mt-4 text-xl font-medium text-muted-foreground">No Achievements Available</p>
                  <p className="text-sm text-muted-foreground">Please check back later for updates on student achievements.</p>
              </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
