'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PageHeader } from "@/components/feature/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Briefcase, Trophy } from 'lucide-react';

const initialPlacements = [
  { id: 1, studentName: 'Rohan Sharma', company: 'TechCorp', logoUrl: 'https://picsum.photos/seed/1/100/50' },
  { id: 2, studentName: 'Priya Patel', company: 'InnovateIO', logoUrl: 'https://picsum.photos/seed/2/100/50' },
  { id: 3, studentName: 'Ankit Singh', company: 'DataWave', logoUrl: 'https://picsum.photos/seed/3/100/50' },
];

const initialAchievements = [
    { id: 1, title: 'National Robotics Contest Winner', description: 'Our 3rd year students won the first prize at the National Level Robotics Competition.'},
    { id: 2, title: 'Research Paper Published in IEEE', description: 'Dr. Marcus Chen published a paper on "Next-Gen Wireless Networks".'},
]

export default function PlacementsAchievementsPage() {
  const [placements, setPlacements] = useState(initialPlacements);
  const [achievements, setAchievements] = useState(initialAchievements);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Placements & Achievements"
        description="Showcase student placements and department achievements."
      />
      <Tabs defaultValue="placements" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="placements"><Briefcase className="mr-2" /> Placements</TabsTrigger>
          <TabsTrigger value="achievements"><Trophy className="mr-2" /> Achievements</TabsTrigger>
        </TabsList>
        <TabsContent value="placements" className="mt-6 animate-slide-in-from-bottom">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Add New Placement</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="student-name">Student Name</Label>
                    <Input id="student-name" placeholder="e.g., Jane Doe" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="company-name">Company Name</Label>
                    <Input id="company-name" placeholder="e.g., Acme Inc." />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="logo">Company Logos</Label>
                    <Input id="logo" type="file" accept="image/*" multiple />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button>Save Placement</Button>
                </CardFooter>
              </Card>
            </div>
            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold mb-4 font-headline">Recent Placements</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {placements.map(p => (
                  <Card key={p.id}>
                    <CardContent className="pt-6 flex items-center gap-4">
                      <Avatar className="h-12 w-12 rounded-sm">
                        <AvatarImage src={p.logoUrl} data-ai-hint="company logo" alt={p.company} className="object-contain" />
                        <AvatarFallback>{p.company.slice(0,2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{p.studentName}</p>
                        <p className="text-sm text-muted-foreground">{p.company}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="achievements" className="mt-6 animate-slide-in-from-bottom">
           <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Add New Achievement</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="ach-title">Title</Label>
                    <Input id="ach-title" placeholder="e.g., Hackathon Winners" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="ach-desc">Description</Label>
                    <Textarea id="ach-desc" placeholder="Detail the achievement..." />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button>Save Achievement</Button>
                </CardFooter>
              </Card>
            </div>
            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold mb-4 font-headline">Department Achievements</h2>
              <div className="space-y-4">
                {achievements.map(a => (
                  <Card key={a.id}>
                    <CardHeader>
                      <CardTitle className="text-lg font-headline">{a.title}</CardTitle>
                      <CardDescription>{a.description}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
