
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { db, storage } from '@/lib/firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy, updateDoc, Timestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

import { PageHeader } from "@/components/feature/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Briefcase, Loader2, Trash2, Trophy, Edit } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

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
  createdAt: Date;
} & PlacementFormValues;

type Achievement = {
  id: string;
  createdAt: Date;
} & AchievementFormValues;

export default function PlacementsAchievementsPage() {
  const [placements, setPlacements] = useState<Placement[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [isLoadingPlacements, setIsLoadingPlacements] = useState(true);
  const [isLoadingAchievements, setIsLoadingAchievements] = useState(true);
  const [editingPlacement, setEditingPlacement] = useState<Placement | null>(null);
  const [editLogoFile, setEditLogoFile] = useState<File | null>(null);
  const [isPlacementModalOpen, setIsPlacementModalOpen] = useState(false);
  const [editingAchievement, setEditingAchievement] = useState<Achievement | null>(null);
  const [isAchievementModalOpen, setIsAchievementModalOpen] = useState(false);
  const { toast } = useToast();

  const placementForm = useForm<PlacementFormValues>({ resolver: zodResolver(placementSchema), defaultValues: { studentName: '', company: '' }});
  const achievementForm = useForm<AchievementFormValues>({ resolver: zodResolver(achievementSchema), defaultValues: { title: '', description: '' }});
  const editPlacementForm = useForm<PlacementFormValues>({ resolver: zodResolver(placementSchema) });
  const editAchievementForm = useForm<AchievementFormValues>({ resolver: zodResolver(achievementSchema) });


  useEffect(() => {
    let isMounted = true;

    const fetchPlacements = async () => {
      setIsLoadingPlacements(true);
      try {
        const q = query(collection(db, 'placements'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const fetchedPlacements: Placement[] = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), createdAt: (doc.data().createdAt as Timestamp).toDate() } as Placement));
        if(isMounted) {
            setPlacements(fetchedPlacements);
        }
      } catch (error: any) {
        if(isMounted) {
            toast({ variant: 'destructive', title: 'Error fetching placements', description: error.message });
        }
      } finally {
        if(isMounted) {
            setIsLoadingPlacements(false);
        }
      }
    };
    
    const fetchAchievements = async () => {
      setIsLoadingAchievements(true);
      try {
        const q = query(collection(db, 'achievements'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const fetchedAchievements: Achievement[] = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), createdAt: (doc.data().createdAt as Timestamp).toDate() } as Achievement));
        if(isMounted) {
            setAchievements(fetchedAchievements);
        }
      } catch (error: any) {
        if(isMounted) {
            toast({ variant: 'destructive', title: 'Error fetching achievements', description: error.message });
        }
      } finally {
        if(isMounted) {
            setIsLoadingAchievements(false);
        }
      }
    };

    fetchPlacements();
    fetchAchievements();

    return () => {
        isMounted = false;
    }
  }, []);

  // Add Placement
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => { if (e.target.files?.[0]) setLogoFile(e.target.files[0]); };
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
      
      const newPlacement = { ...data, id: docRef.id, logoUrl, logoStoragePath: logoStorageRef.fullPath, createdAt: new Date() };
      setPlacements(prev => [newPlacement, ...prev]);
      toast({ title: 'Placement Added', description: `Placement for ${data.studentName} added.`});
      placementForm.reset();
      setLogoFile(null);

    } catch (error: any) {
      console.error('Error adding placement:', error);
      toast({ variant: 'destructive', title: 'Error adding placement', description: error.message });
    }
  };
  const removePlacement = async (placement: Placement) => {
    try {
      await deleteDoc(doc(db, 'placements', placement.id));
      const logoRef = ref(storage, placement.logoStoragePath);
      await deleteObject(logoRef);
      setPlacements(prev => prev.filter(p => p.id !== placement.id));
      toast({ title: 'Placement Removed' });
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Error removing placement', description: error.message });
    }
  };

  // Edit Placement
  const openEditPlacementModal = (placement: Placement) => {
    setEditingPlacement(placement);
    editPlacementForm.reset(placement);
    setEditLogoFile(null);
    setIsPlacementModalOpen(true);
  }
  const handleEditLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => { if (e.target.files?.[0]) setEditLogoFile(e.target.files[0]); };
  const handleUpdatePlacement = async (data: PlacementFormValues) => {
    if(!editingPlacement) return;

    try {
      let { logoUrl, logoStoragePath } = editingPlacement;

      if(editLogoFile) {
        if(logoStoragePath) await deleteObject(ref(storage, logoStoragePath));
        const newLogoRef = ref(storage, `company-logos/${Date.now()}-${editLogoFile.name}`);
        await uploadBytes(newLogoRef, editLogoFile);
        logoUrl = await getDownloadURL(newLogoRef);
        logoStoragePath = newLogoRef.fullPath;
      }
      
      const docRef = doc(db, 'placements', editingPlacement.id);
      await updateDoc(docRef, { ...data, logoUrl, logoStoragePath });
      
      const updatedPlacement = { ...editingPlacement, ...data, logoUrl, logoStoragePath };
      setPlacements(prev => prev.map(p => p.id === editingPlacement.id ? updatedPlacement : p));
      toast({ title: 'Placement Updated' });
      setIsPlacementModalOpen(false);
      
    } catch (error: any) {
      console.error("Error updating placement:", error);
      toast({ variant: 'destructive', title: 'Error updating placement', description: error.message });
    }
  }


  // Add Achievement
  const handleSaveAchievement = async (data: AchievementFormValues) => {
    try {
      const docRef = await addDoc(collection(db, 'achievements'), { ...data, createdAt: serverTimestamp() });
      const newAchievement = { ...data, id: docRef.id, createdAt: new Date() };
      setAchievements(prev => [newAchievement, ...prev]);
      toast({ title: 'Achievement Added', description: `Achievement "${data.title}" added.`});
      achievementForm.reset();
    } catch (error: any) {
      console.error('Error adding achievement:', error);
      toast({ variant: 'destructive', title: 'Error saving achievement', description: error.message });
    }
  };
  const removeAchievement = async (achievement: Achievement) => {
    try {
      await deleteDoc(doc(db, 'achievements', achievement.id));
      setAchievements(prev => prev.filter(a => a.id !== achievement.id));
      toast({ title: 'Achievement Removed' });
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Error removing achievement', description: error.message });
    }
  };

  // Edit Achievement
  const openEditAchievementModal = (achievement: Achievement) => {
    setEditingAchievement(achievement);
    editAchievementForm.reset(achievement);
    setIsAchievementModalOpen(true);
  }
  const handleUpdateAchievement = async (data: AchievementFormValues) => {
    if(!editingAchievement) return;
    try {
      const docRef = doc(db, 'achievements', editingAchievement.id);
      await updateDoc(docRef, data);
      
      const updatedAchievement = { ...editingAchievement, ...data };
      setAchievements(prev => prev.map(a => a.id === editingAchievement.id ? updatedAchievement : a));
      toast({ title: 'Achievement Updated' });
      setIsAchievementModalOpen(false);
      
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Error updating achievement', description: error.message });
    }
  }

  const isSavingPlacement = placementForm.formState.isSubmitting;
  const isUpdatingPlacement = editPlacementForm.formState.isSubmitting;
  const isSavingAchievement = achievementForm.formState.isSubmitting;
  const isUpdatingAchievement = editAchievementForm.formState.isSubmitting;

  const logoPreview = logoFile ? URL.createObjectURL(logoFile) : null;
  const editLogoPreview = editLogoFile ? URL.createObjectURL(editLogoFile) : editingPlacement?.logoUrl;


  return (
    <>
      <div className="animate-fade-in">
        <PageHeader
          title="Placements & Achievements"
          description="Showcase student placements and department achievements."
        />
        <Tabs defaultValue="placements" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="placements"><Briefcase className="mr-2 h-4 w-4" /> Placements</TabsTrigger>
            <TabsTrigger value="achievements"><Trophy className="mr-2 h-4 w-4" /> Achievements</TabsTrigger>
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
                        {logoPreview && <Image src={logoPreview} alt="Logo preview" width={100} height={100} data-ai-hint="company logo" className="rounded-sm object-contain border p-2" />}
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
                {isLoadingPlacements ? (
                  <div className="flex justify-center items-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground"/>
                  </div>
                ) : placements.length > 0 ? (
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
                          <div className="ml-auto flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="ghost" size="icon" onClick={() => openEditPlacementModal(p)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    This will delete the placement record for {p.studentName}.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => removePlacement(p)}>Delete</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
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
                {isLoadingAchievements ? (
                    <div className="flex justify-center items-center py-12">
                        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground"/>
                    </div>
                ) : achievements.length > 0 ? (
                  <div className="space-y-4">
                    {achievements.map(a => (
                      <Card key={a.id} className="group">
                        <CardHeader className="flex flex-row items-start justify-between">
                          <div>
                            <CardTitle className="text-base font-headline">{a.title}</CardTitle>
                            <CardDescription>{a.description}</CardDescription>
                          </div>
                          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="ghost" size="icon" onClick={() => openEditAchievementModal(a)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the achievement: &quot;{a.title}&quot;.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => removeAchievement(a)}>Delete</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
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

      {/* Edit Placement Dialog */}
      <Dialog open={isPlacementModalOpen} onOpenChange={setIsPlacementModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Placement</DialogTitle>
          </DialogHeader>
          <form onSubmit={editPlacementForm.handleSubmit(handleUpdatePlacement)} className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="student-name-edit">Student Name</Label>
              <Input id="student-name-edit" {...editPlacementForm.register('studentName')} disabled={isUpdatingPlacement} />
              {editPlacementForm.formState.errors.studentName && <p className="text-sm text-destructive">{editPlacementForm.formState.errors.studentName.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="company-name-edit">Company Name</Label>
              <Input id="company-name-edit" {...editPlacementForm.register('company')} disabled={isUpdatingPlacement} />
              {editPlacementForm.formState.errors.company && <p className="text-sm text-destructive">{editPlacementForm.formState.errors.company.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="logo-edit">Company Logo (Leave blank to keep existing)</Label>
              {editLogoPreview && <Image src={editLogoPreview} alt="Logo preview" width={100} height={100} data-ai-hint="company logo" className="rounded-sm object-contain border p-2" />}
              <Input id="logo-edit" type="file" accept="image/*" onChange={handleEditLogoUpload} disabled={isUpdatingPlacement} />
            </div>
            <DialogFooter>
              <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
              <Button type="submit" disabled={isUpdatingPlacement}>
                {isUpdatingPlacement && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Changes
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      
      {/* Edit Achievement Dialog */}
      <Dialog open={isAchievementModalOpen} onOpenChange={setIsAchievementModalOpen}>
        <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Achievement</DialogTitle>
            </DialogHeader>
            <form onSubmit={editAchievementForm.handleSubmit(handleUpdateAchievement)} className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="ach-title-edit">Title</Label>
                  <Input id="ach-title-edit" {...editAchievementForm.register('title')} disabled={isUpdatingAchievement} />
                  {editAchievementForm.formState.errors.title && <p className="text-sm text-destructive">{editAchievementForm.formState.errors.title.message}</p>}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="ach-desc-edit">Description</Label>
                  <Textarea id="ach-desc-edit" {...editAchievementForm.register('description')} disabled={isUpdatingAchievement} />
                  {editAchievementForm.formState.errors.description && <p className="text-sm text-destructive">{editAchievementForm.formState.errors.description.message}</p>}
                </div>
              <DialogFooter>
                <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                <Button type="submit" disabled={isUpdatingAchievement}>
                  {isUpdatingAchievement && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Changes
                </Button>
              </DialogFooter>
            </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
