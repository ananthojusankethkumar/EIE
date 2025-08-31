
'use client';

import { useState } from 'react';
import { PageHeader } from "@/components/feature/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Briefcase, Loader2, Trophy } from 'lucide-react';

const initialPlacements: { id: number; studentName: string; company: string; logoUrl: string; }[] = [];

const initialAchievements: { id: number; title: string; description: string; }[] = [];

export default function PlacementsAchievementsPage() {
  const [placements, setPlacements] = useState(initialPlacements);
  const [achievements, setAchievements] = useState(initialAchievements);
  const [isSavingPlacement, setIsSavingPlacement] = useState(false);
  const [isSavingAchievement, setIsSavingAchievement] = useState(false);

  const handleSavePlacement = () => {
    setIsSavingPlacement(true);
    setTimeout(() => {
      setIsSavingPlacement(false);
      // Reset form fields
    }, 1500);
  };

  const handleSaveAchievement = () => {
    setIsSavingAchievement(true);
    setTimeout(() => {
      setIsSavingAchievement(false);
      // Reset form fields
    }, 1500);
  };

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
                    <Input id="student-name" placeholder="e.g., Jane Doe" disabled={isSavingPlacement} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="company-name">Company Name</Label>
                    <Input id="company-name" placeholder="e.g., Acme Inc." disabled={isSavingPlacement} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="logo">Company Logos</Label>
                    <Input id="logo" type="file" accept="image/*" multiple disabled={isSavingPlacement} />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button onClick={handleSavePlacement} disabled={isSavingPlacement}>
                    {isSavingPlacement && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isSavingPlacement ? 'Saving...' : 'Save Placement'}
                  </Button>
                </CardFooter>
              </Card>
            </div>
            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold mb-4 font-headline">Recent Placements</h2>
              {placements.length > 0 ? (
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
              ) : (
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                        <Briefcase className="h-12 w-12 text-muted-foreground" />
                        <p className="mt-4 text-lg font-medium text-muted-foreground">No placements to show yet.</p>
                        <p className="text-sm text-muted-foreground">Use the form on the left to add one.</p>
                    </CardContent>
                </Card>
              )}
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
                    <Input id="ach-title" placeholder="e.g., Hackathon Winners" disabled={isSavingAchievement} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="ach-desc">Description</Label>
                    <Textarea id="ach-desc" placeholder="Detail the achievement..." disabled={isSavingAchievement} />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button onClick={handleSaveAchievement} disabled={isSavingAchievement}>
                    {isSavingAchievement && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isSavingAchievement ? 'Saving...' : 'Save Achievement'}
                  </Button>
                </CardFooter>
              </Card>
            </div>
            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold mb-4 font-headline">Department Achievements</h2>
              {achievements.length > 0 ? (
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
              ) : (
                 <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                        <Trophy className="h-12 w-12 text-muted-foreground" />
                        <p className="mt-4 text-lg font-medium text-muted-foreground">No achievements posted yet.</p>
                        <p className="text-sm text-muted-foreground">Use the form on the left to add one.</p>
                    </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
