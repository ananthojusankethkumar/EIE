
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateCircularProfilePicture } from '@/ai/flows/generate-circular-profile-picture';
import { db, storage } from '@/lib/firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc, query, orderBy } from 'firebase/firestore';
import { ref, uploadString, getDownloadURL, deleteObject } from 'firebase/storage';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Trash2, User, UserPlus, Edit } from 'lucide-react';


const facultySchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters.'),
  position: z.string().min(3, 'Position must be at least 3 characters.'),
  profilePictureUrl: z.string().min(1, 'Profile picture is required.'), 
});

type FacultyFormValues = z.infer<typeof facultySchema>;

type FacultyMember = {
  id: string;
  profilePictureStoragePath?: string;
} & FacultyFormValues;

export function FacultyManagement() {
  const [facultyList, setFacultyList] = useState<FacultyMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState<FacultyMember | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<FacultyFormValues>({
    resolver: zodResolver(facultySchema),
    defaultValues: {
      fullName: '',
      position: '',
      profilePictureUrl: '',
    },
  });
  
  const editForm = useForm<FacultyFormValues>({
    resolver: zodResolver(facultySchema),
  });

  useEffect(() => {
    let isMounted = true;
    const fetchFaculty = async () => {
      try {
        const q = query(collection(db, 'faculty'), orderBy('fullName', 'asc'));
        const querySnapshot = await getDocs(q);
        const faculty: FacultyMember[] = [];
        querySnapshot.forEach((doc) => {
          faculty.push({ id: doc.id, ...(doc.data() as Omit<FacultyMember, 'id'>) });
        });
        if(isMounted) {
            setFacultyList(faculty);
        }
      } catch (error: any) {
        console.error('Error fetching faculty:', error);
        if(isMounted) {
            toast({
              variant: 'destructive',
              title: 'Error fetching faculty',
              description: error.message,
            });
        }
      } finally {
        if(isMounted) {
            setIsLoading(false);
        }
      }
    };
    fetchFaculty();
    return () => {
        isMounted = false;
    };
  }, [toast]);

  const profilePictureUrl = form.watch('profilePictureUrl');
  const editProfilePictureUrl = editForm.watch('profilePictureUrl');

  const handlePhotoUpload = async (event: React.ChangeEvent<HTMLInputElement>, targetForm: typeof form | typeof editForm) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsGenerating(true);
    targetForm.setValue('profilePictureUrl', '');

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      try {
        const photoDataUri = reader.result as string;
        const result = await generateCircularProfilePicture({ photoDataUri });
        targetForm.setValue('profilePictureUrl', result.circularPhotoDataUri, { shouldValidate: true });
        toast({ title: 'Success', description: 'Circular profile picture generated.' });
      } catch (error: any) {
        console.error('Error generating profile picture:', error);
        toast({ variant: 'destructive', title: 'Error generating profile picture', description: error.message });
      } finally {
        setIsGenerating(false);
      }
    };
  };

  const onSubmit = async (data: FacultyFormValues) => {
    try {
      const isDataUrl = data.profilePictureUrl.startsWith('data:image');
      let finalImageUrl = data.profilePictureUrl;
      let storagePath = '';

      if (isDataUrl) {
        const storageRef = ref(storage, `faculty-pictures/${Date.now()}-${data.fullName.replace(/\s+/g, '-')}`);
        storagePath = storageRef.fullPath;
        const uploadResult = await uploadString(storageRef, data.profilePictureUrl, 'data_url');
        finalImageUrl = await getDownloadURL(uploadResult.ref);
      }

      const docRef = await addDoc(collection(db, 'faculty'), {
        fullName: data.fullName,
        position: data.position,
        profilePictureUrl: finalImageUrl,
        profilePictureStoragePath: storagePath,
      });
      
      const newFaculty = { ...data, id: docRef.id, profilePictureUrl: finalImageUrl, profilePictureStoragePath: storagePath };

      setFacultyList((prev) => [newFaculty, ...prev].sort((a,b) => a.fullName.localeCompare(b.fullName)));
      toast({ title: 'Faculty Added', description: `${data.fullName} has been added.` });
      form.reset();
      form.setValue('profilePictureUrl', '');
    } catch (error: any) {
      console.error('Error adding faculty:', error);
      toast({ variant: 'destructive', title: 'Error adding faculty', description: error.message });
    }
  };
  
  const onEditSubmit = async (data: FacultyFormValues) => {
    if (!editingFaculty) return;
    try {
      let finalImageUrl = data.profilePictureUrl;
      let storagePath = editingFaculty.profilePictureStoragePath || '';

      const isNewImage = data.profilePictureUrl.startsWith('data:image');

      if (isNewImage) {
        // if there was an old image, delete it
        if(editingFaculty.profilePictureStoragePath) {
          const oldImageRef = ref(storage, editingFaculty.profilePictureStoragePath);
          await deleteObject(oldImageRef).catch(err => console.warn("Old image not found, skipping deletion.", err));
        }

        const newStorageRef = ref(storage, `faculty-pictures/${Date.now()}-${data.fullName.replace(/\s+/g, '-')}`);
        storagePath = newStorageRef.fullPath;
        const uploadResult = await uploadString(newStorageRef, data.profilePictureUrl, 'data_url');
        finalImageUrl = await getDownloadURL(uploadResult.ref);
      }
      
      const docRef = doc(db, 'faculty', editingFaculty.id);
      await updateDoc(docRef, {
        fullName: data.fullName,
        position: data.position,
        profilePictureUrl: finalImageUrl,
        profilePictureStoragePath: storagePath,
      });

      setFacultyList(prev => prev.map(f => f.id === editingFaculty.id ? { ...editingFaculty, ...data, profilePictureUrl: finalImageUrl, profilePictureStoragePath: storagePath } : f).sort((a,b) => a.fullName.localeCompare(b.fullName)));
      toast({ title: 'Faculty Updated', description: `${data.fullName}'s profile has been updated.` });
      setIsEditModalOpen(false);
      setEditingFaculty(null);

    } catch (error: any) {
       console.error('Error updating faculty:', error);
       toast({ variant: 'destructive', title: 'Error updating faculty', description: error.message });
    }
  };

  const removeFaculty = async (faculty: FacultyMember) => {
    try {
      await deleteDoc(doc(db, 'faculty', faculty.id));
      if (faculty.profilePictureStoragePath) {
        const imageRef = ref(storage, faculty.profilePictureStoragePath);
        await deleteObject(imageRef);
      }
      setFacultyList((prev) => prev.filter((f) => f.id !== faculty.id));
      toast({ title: 'Faculty Removed', description: `${faculty.fullName} was removed.` });
    } catch (error: any) {
      console.error('Error removing faculty:', error);
      toast({ variant: 'destructive', title: 'Error removing faculty', description: error.message });
    }
  };

  const openEditModal = (faculty: FacultyMember) => {
    setEditingFaculty(faculty);
    editForm.reset({
      fullName: faculty.fullName,
      position: faculty.position,
      profilePictureUrl: faculty.profilePictureUrl,
    });
    setIsEditModalOpen(true);
  }

  const isSubmitting = form.formState.isSubmitting;
  const isEditing = editForm.formState.isSubmitting;


  return (
    <>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1 animate-slide-in-from-bottom" style={{animationDelay: '100ms'}}>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Add New Faculty</CardTitle>
                  <CardDescription>Fill out the form to add a new faculty member.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <FormField
                    control={form.control}
                    name="profilePictureUrl"
                    render={() => (
                      <FormItem>
                        <FormLabel>Profile Picture</FormLabel>
                        <FormControl>
                          <div className="flex items-center gap-4">
                            <Avatar className="h-20 w-20">
                              {profilePictureUrl && <AvatarImage src={profilePictureUrl} data-ai-hint="person portrait" />}
                              <AvatarFallback>
                                {isGenerating ? <Loader2 className="animate-spin" /> : <UserPlus />}
                              </AvatarFallback>
                            </Avatar>
                            <Input id="picture" type="file" accept="image/*" onChange={(e) => handlePhotoUpload(e, form)} className="max-w-xs" disabled={isGenerating || isSubmitting} />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Dr. John Doe" {...field} disabled={isSubmitting} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="position"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Position</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Professor" {...field} disabled={isSubmitting} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
                <CardFooter>
                  <Button type="submit" disabled={isGenerating || isSubmitting}>
                    {(isGenerating || isSubmitting) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isGenerating ? 'Generating...' : isSubmitting ? 'Saving...' : 'Save Faculty'}
                  </Button>
                </CardFooter>
              </Card>
            </form>
          </Form>
        </div>
        <div className="lg:col-span-2 animate-slide-in-from-bottom" style={{animationDelay: '200ms'}}>
          <h2 className="text-xl font-bold mb-4 font-headline">Current Faculty</h2>
          {isLoading ? (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {[...Array(3)].map((_, i) => (
                      <Card key={i}>
                          <CardContent className="pt-6 flex flex-col items-center text-center">
                              <Avatar className="h-24 w-24 mb-4 bg-muted" />
                              <div className="h-5 w-3/4 mb-2 bg-muted rounded-md" />
                              <div className="h-4 w-1/2 bg-muted rounded-md" />
                          </CardContent>
                      </Card>
                  ))}
              </div>
          ) : facultyList.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {facultyList.map((faculty) => (
                <Card key={faculty.id} className="group">
                  <CardContent className="pt-6 flex flex-col items-center text-center">
                    <Avatar className="h-24 w-24 mb-4">
                      <AvatarImage src={faculty.profilePictureUrl} data-ai-hint="person portrait" />
                      <AvatarFallback>{faculty.fullName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <p className="font-semibold">{faculty.fullName}</p>
                    <p className="text-sm text-muted-foreground">{faculty.position}</p>
                  </CardContent>
                  <CardFooter className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                     <Button variant="outline" size="icon" onClick={() => openEditModal(faculty)}>
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Edit</span>
                      </Button>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="destructive" size="icon">
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Delete</span>
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete {faculty.fullName}&apos;s profile.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => removeFaculty(faculty)}>Delete</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
                <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                    <User className="h-12 w-12 text-muted-foreground" />
                    <p className="mt-4 text-lg font-medium text-muted-foreground">No faculty members added yet.</p>
                    <p className="text-sm text-muted-foreground">Use the form on the left to add your first faculty member.</p>
                </CardContent>
            </Card>
          )}
        </div>
      </div>
      
      {/* Edit Dialog */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Faculty Member</DialogTitle>
            <DialogDescription>
              Update the details for {editingFaculty?.fullName}.
            </DialogDescription>
          </DialogHeader>
          <Form {...editForm}>
            <form onSubmit={editForm.handleSubmit(onEditSubmit)} className="grid gap-4 py-4">
              <FormField
                  control={editForm.control}
                  name="profilePictureUrl"
                  render={() => (
                    <FormItem>
                      <FormLabel>Profile Picture</FormLabel>
                      <FormControl>
                        <div className="flex items-center gap-4">
                          <Avatar className="h-20 w-20">
                            {editProfilePictureUrl && <AvatarImage src={editProfilePictureUrl} data-ai-hint="person portrait" />}
                            <AvatarFallback>
                              {isGenerating ? <Loader2 className="animate-spin" /> : <UserPlus />}
                            </AvatarFallback>
                          </Avatar>
                          <Input id="picture-edit" type="file" accept="image/*" onChange={(e) => handlePhotoUpload(e, editForm)} className="max-w-xs" disabled={isGenerating || isEditing} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={editForm.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input {...field} disabled={isEditing} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={editForm.control}
                  name="position"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Position</FormLabel>
                      <FormControl>
                        <Input {...field} disabled={isEditing} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter>
                  <DialogClose asChild>
                     <Button type="button" variant="outline">Cancel</Button>
                  </DialogClose>
                  <Button type="submit" disabled={isGenerating || isEditing}>
                    {(isGenerating || isEditing) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isGenerating ? 'Generating...' : isEditing ? 'Saving...' : 'Save Changes'}
                  </Button>
                </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
}
