
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { db, storage } from '@/lib/firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

import { PageHeader } from "@/components/feature/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Briefcase, Loader2, Trash2, Trophy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const placementSchema = z.object({
  studentName: z.string().min(3, 'Student name is required.'),
  company: z.string().min(2, 'Company name is required.'),
});
type PlacementFormValues = z.infer<typeof placementSchema>;

const achievementSchema = z.object({
  title: z.string().min(5, 'Title is required.'),
  description: z.string().min(10, 'Description is required.'),
});
type AchievementFormValues = z.infer<typeof achievementSchema>;

type Placement = {
  id: string;
  logoUrl: string;
  logoStoragePath: string;
} & PlacementFormValues;

type Achievement = {
  id: string;
} & AchievementFormValues;

export default function PlacementsAchievementsPage() {
  const [placements, setPlacements] = useState<Placement[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [isLoadingPlacements, setIsLoadingPlacements] = useState(true);
  const [isLoadingAchievements, setIsLoadingAchievements] = useState(true);
  const { toast } = useToast();

  const placementForm = useForm<PlacementFormValues>({ resolver: zodResolver(placementSchema), defaultValues: { studentName: '', company: '' }});
  const achievementForm = useForm<AchievementFormValues>({ resolver: zodResolver(achievementSchema), defaultValues: { title: '', description: '' }});

  useEffect(() => {
    const fetchPlacements = async () => {
      try {
        const q = query(collection(db, 'placements'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const fetchedPlacements: Placement[] = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Placement));
        setPlacements(fetchedPlacements);
      } catch (error) {
        toast({ variant: 'destructive', title: 'Error', description: 'Failed to fetch placements.' });
      } finally {
        setIsLoadingPlacements(false);
      }
    };
    
    const fetchAchievements = async () => {
      try {
        const q = query(collection(db, 'achievements'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const fetchedAchievements: Achievement[] = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Achievement));
        setAchievements(fetchedAchievements);
      } catch (error) {
        toast({ variant: 'destructive', title: 'Error', description: 'Failed to fetch achievements.' });
      } finally {
        setIsLoadingAchievements(false);
      }
    };

    fetchPlacements();
    fetchAchievements();
  }, [toast]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setLogoFile(e.target.files[0]);
  };
  
  const handleSavePlacement = async (data: PlacementFormValues) => {
    if (!logoFile) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please upload a company logo.' });
      return;
    }
    
    try {
      const logoStorageRef = ref(storage, `company-logos/${Date.now()}-${logoFile.name}`);
      await uploadBytes(logoStorageRef, logoFile);
      const logoUrl = await getDownloadURL(logoStorageRef);

      const docRef = await addDoc(collection(db, 'placements'), {
        ...data,
        logoUrl,
        logoStoragePath: logoStorageRef.fullPath,
        createdAt: serverTimestamp(),
      });
      
      const newPlacement = { ...data, id: docRef.id, logoUrl, logoStoragePath: logoStorageRef.fullPath };
      // @ts-ignore
      setPlacements(prev => [newPlacement, ...prev]);
      toast({ title: 'Placement Added', description: `Placement for ${data.studentName} added.`});
      placementForm.reset();
      setLogoFile(null);

    } catch (error) {
      console.error('Error adding placement:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to save placement.' });
    }
  };
  
  const handleSaveAchievement = async (data: AchievementFormValues) => {
    try {
      const docRef = await addDoc(collection(db, 'achievements'), { ...data, createdAt: serverTimestamp() });
      // @ts-ignore
      setAchievements(prev => [{...data, id: docRef.id }, ...prev]);
      toast({ title: 'Achievement Added', description: `Achievement "${data.title}" added.`});
      achievementForm.reset();
    } catch (error) {
      console.error('Error adding achievement:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to save achievement.' });
    }
  };

  const removePlacement = async (placement: Placement) => {
    try {
      await deleteDoc(doc(db, 'placements', placement.id));
      const logoRef = ref(storage, placement.logoStoragePath);
      await deleteObject(logoRef);
      setPlacements(prev => prev.filter(p => p.id !== placement.id));
      toast({ title: 'Placement Removed' });
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to remove placement.' });
    }
  };

  const removeAchievement = async (achievement: Achievement) => {
    try {
      await deleteDoc(doc(db, 'achievements', achievement.id));
      setAchievements(prev => prev.filter(a => a.id !== achievement.id));
      toast({ title: 'Achievement Removed' });
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to remove achievement.' });
    }
  };

  const isSavingPlacement = placementForm.formState.isSubmitting;
  const isSavingAchievement = achievementForm.formState.isSubmitting;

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
              <form onSubmit={placementForm.handleSubmit(handleSavePlacement)}>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline">Add New Placement</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="student-name">Student Name</Label>
                      <Input id="student-name" placeholder="e.g., Jane Doe" {...placementForm.register('studentName')} disabled={isSavingPlacement} />
                      {placementForm.formState.errors.studentName && <p className="text-sm text-destructive">{placementForm.formState.errors.studentName.message}</p>}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="company-name">Company Name</Label>
                      <Input id="company-name" placeholder="e.g., Acme Inc." {...placementForm.register('company')} disabled={isSavingPlacement} />
                      {placementForm.formState.errors.company && <p className="text-sm text-destructive">{placementForm.formState.errors.company.message}</p>}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="logo">Company Logo</Label>
                      <Input id="logo" type="file" accept="image/*" onChange={handleLogoUpload} disabled={isSavingPlacement} />
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button type="submit" disabled={isSavingPlacement}>
                      {isSavingPlacement && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {isSavingPlacement ? 'Saving...' : 'Save Placement'}
                    </Button>
                  </CardFooter>
                </Card>
              </form>
            </div>
            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold mb-4 font-headline">Recent Placements</h2>
              {isLoadingPlacements ? <p>Loading placements...</p> : placements.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {placements.map(p => (
                    <Card key={p.id} className="group">
                      <CardContent className="pt-6 flex items-center gap-4">
                        <Avatar className="h-12 w-12 rounded-sm">
                          <AvatarImage src={p.logoUrl} data-ai-hint="company logo" alt={p.company} className="object-contain" />
                          <AvatarFallback>{p.company.slice(0,2)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{p.studentName}</p>
                          <p className="text-sm text-muted-foreground">{p.company}</p>
                        </div>
                         <Button variant="ghost" size="icon" className="ml-auto text-destructive opacity-0 group-hover:opacity-100" onClick={() => removePlacement(p)}>
                           <Trash2 className="h-4 w-4" />
                         </Button>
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
              <form onSubmit={achievementForm.handleSubmit(handleSaveAchievement)}>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline">Add New Achievement</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="ach-title">Title</Label>
                      <Input id="ach-title" placeholder="e.g., Hackathon Winners" {...achievementForm.register('title')} disabled={isSavingAchievement} />
                      {achievementForm.formState.errors.title && <p className="text-sm text-destructive">{achievementForm.formState.errors.title.message}</p>}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="ach-desc">Description</Label>
                      <Textarea id="ach-desc" placeholder="Detail the achievement..." {...achievementForm.register('description')} disabled={isSavingAchievement} />
                      {achievementForm.formState.errors.description && <p className="text-sm text-destructive">{achievementForm.formState.errors.description.message}</p>}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button type="submit" disabled={isSavingAchievement}>
                      {isSavingAchievement && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {isSavingAchievement ? 'Saving...' : 'Save Achievement'}
                    </Button>
                  </CardFooter>
                </Card>
              </form>
            </div>
            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold mb-4 font-headline">Department Achievements</h2>
              {isLoadingAchievements ? <p>Loading achievements...</p> : achievements.length > 0 ? (
                <div className="space-y-4">
                  {achievements.map(a => (
                    <Card key={a.id} className="group">
                      <CardHeader className="flex flex-row items-start justify-between">
                        <div>
                          <CardTitle className="text-lg font-headline">{a.title}</CardTitle>
                          <CardDescription>{a.description}</CardDescription>
                        </div>
                        <Button variant="ghost" size="icon" className="text-destructive opacity-0 group-hover:opacity-100" onClick={() => removeAchievement(a)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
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
