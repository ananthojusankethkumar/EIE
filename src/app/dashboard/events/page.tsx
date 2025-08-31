
'use client';

import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { db, storage } from '@/lib/firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy, updateDoc, Timestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/feature/page-header";
import { Calendar as CalendarIconLucide, Clock, GalleryHorizontal, MapPin, ImagePlus, X, Loader2, Trash2, Edit } from "lucide-react";
import { format } from "date-fns";
import Image from "next/image";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { useToast } from '@/hooks/use-toast';

const eventSchema = z.object({
  title: z.string().min(3, 'Title is required.'),
  date: z.date({ required_error: 'Date is required.' }),
  time: z.string().min(1, 'Time is required.'),
  venue: z.string().min(3, 'Venue is required.'),
  description: z.string().optional(),
});

type EventFormValues = z.infer<typeof eventSchema>;

type Event = {
  id: string;
  posterUrl: string;
  posterStoragePath: string;
  galleryUrls: string[];
  galleryStoragePaths: string[];
} & EventFormValues;

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [posterFile, setPosterFile] = useState<File | null>(null);
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editPosterFile, setEditPosterFile] = useState<File | null>(null);
  const [editGalleryFiles, setEditGalleryFiles] = useState<File[]>([]);

  const { toast } = useToast();

  const form = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),
    defaultValues: { title: '', time: '', venue: '', description: '' },
  });

  const editForm = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),
  });

  useEffect(() => {
    let isMounted = true;
    const fetchEvents = async () => {
      try {
        const q = query(collection(db, 'events'), orderBy('date', 'desc'));
        const querySnapshot = await getDocs(q);
        const fetchedEvents = querySnapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                ...data,
                date: (data.date as Timestamp).toDate(),
            } as Event;
        });

        if (isMounted) {
            setEvents(fetchedEvents);
        }
      } catch (error: any) {
        console.error('Error fetching events:', error);
        if (isMounted) {
            toast({ variant: 'destructive', title: 'Error fetching events', description: error.message });
        }
      } finally {
        if (isMounted) {
            setIsLoading(false);
        }
      }
    };
    fetchEvents();

    return () => {
        isMounted = false;
    }
  }, []);

  // ADD FORM handlers
  const handlePosterUpload = (e: React.ChangeEvent<HTMLInputElement>) => e.target.files?.[0] && setPosterFile(e.target.files[0]);
  const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => e.target.files && setGalleryFiles(prev => [...prev, ...Array.from(e.target.files!)]);
  const removeGalleryImage = (index: number) => setGalleryFiles(prev => prev.filter((_, i) => i !== index));

  // EDIT FORM handlers
  const handleEditPosterUpload = (e: React.ChangeEvent<HTMLInputElement>) => e.target.files?.[0] && setEditPosterFile(e.target.files[0]);
  const handleEditGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => e.target.files && setEditGalleryFiles(prev => [...prev, ...Array.from(e.target.files!)]);
  const removeEditGalleryImage = (index: number) => setEditGalleryFiles(prev => prev.filter((_, i) => i !== index));
  const removeExistingGalleryImage = async (index: number) => {
    if (!editingEvent) return;
    const pathToRemove = editingEvent.galleryStoragePaths[index];
    const urlToRemove = editingEvent.galleryUrls[index];

    try {
        const imageRef = ref(storage, pathToRemove);
        await deleteObject(imageRef);

        const updatedEvent = {
            ...editingEvent,
            galleryUrls: editingEvent.galleryUrls.filter(url => url !== urlToRemove),
            galleryStoragePaths: editingEvent.galleryStoragePaths.filter(path => path !== pathToRemove),
        };

        const docRef = doc(db, 'events', editingEvent.id);
        await updateDoc(docRef, {
            galleryUrls: updatedEvent.galleryUrls,
            galleryStoragePaths: updatedEvent.galleryStoragePaths
        });

        setEditingEvent(updatedEvent);
        setEvents(prev => prev.map(e => e.id === editingEvent.id ? updatedEvent : e));
        toast({ title: 'Image Removed' });
    } catch (error: any) {
        console.error("Error removing existing gallery image: ", error);
        toast({ variant: 'destructive', title: 'Error removing image', description: error.message });
    }
  }

  const openEditModal = (event: Event) => {
    setEditingEvent(event);
    editForm.reset({
        title: event.title,
        date: event.date,
        time: event.time,
        venue: event.venue,
        description: event.description
    });
    setEditPosterFile(null);
    setEditGalleryFiles([]);
    setIsEditModalOpen(true);
  }
  
  const onSubmit = async (data: EventFormValues) => {
    if (!posterFile) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please upload an event poster.' });
      return;
    }

    try {
      // 1. Upload Poster
      const posterStorageRef = ref(storage, `event-posters/${Date.now()}-${posterFile.name}`);
      await uploadBytes(posterStorageRef, posterFile);
      const posterUrl = await getDownloadURL(posterStorageRef);

      // 2. Upload Gallery Images
      const galleryUrls: string[] = [];
      const galleryStoragePaths: string[] = [];
      for (const file of galleryFiles) {
        const galleryStorageRef = ref(storage, `event-galleries/${data.title}/${Date.now()}-${file.name}`);
        await uploadBytes(galleryStorageRef, file);
        const url = await getDownloadURL(galleryStorageRef);
        galleryUrls.push(url);
        galleryStoragePaths.push(galleryStorageRef.fullPath);
      }

      // 3. Save Event to Firestore
      const docRef = await addDoc(collection(db, 'events'), {
        ...data,
        posterUrl,
        posterStoragePath: posterStorageRef.fullPath,
        galleryUrls,
        galleryStoragePaths,
        createdAt: serverTimestamp(),
      });
      
      const newEvent: Event = {
        ...data,
        id: docRef.id,
        posterUrl,
        galleryUrls,
        posterStoragePath: posterStorageRef.fullPath,
        galleryStoragePaths,
      };
      
      setEvents(prev => [newEvent, ...prev].sort((a,b) => b.date.getTime() - a.date.getTime()));
      toast({ title: 'Event Added', description: `${data.title} has been created.` });
      form.reset();
      setPosterFile(null);
      setGalleryFiles([]);

    } catch (error: any) {
      console.error('Error adding event:', error);
      toast({ variant: 'destructive', title: 'Error adding event', description: error.message });
    }
  };

  const onEditSubmit = async (data: EventFormValues) => {
    if (!editingEvent) return;

    try {
        let { posterUrl, posterStoragePath, galleryUrls, galleryStoragePaths } = editingEvent;

        // 1. Upload new poster if provided
        if (editPosterFile) {
            if(posterStoragePath) {
                const oldPosterRef = ref(storage, posterStoragePath);
                await deleteObject(oldPosterRef);
            }
            const newPosterRef = ref(storage, `event-posters/${Date.now()}-${editPosterFile.name}`);
            await uploadBytes(newPosterRef, editPosterFile);
            posterUrl = await getDownloadURL(newPosterRef);
            posterStoragePath = newPosterRef.fullPath;
        }
        
        // 2. Upload new gallery images
        for (const file of editGalleryFiles) {
            const galleryRef = ref(storage, `event-galleries/${data.title}/${Date.now()}-${file.name}`);
            await uploadBytes(galleryRef, file);
            const url = await getDownloadURL(galleryRef);
            galleryUrls.push(url);
            galleryStoragePaths.push(galleryRef.fullPath);
        }
        
        // 3. Update Firestore
        const eventRef = doc(db, "events", editingEvent.id);
        const updatedData = {
            ...data,
            posterUrl,
            posterStoragePath,
            galleryUrls,
            galleryStoragePaths,
        }
        await updateDoc(eventRef, updatedData);

        const updatedEvent = { ...editingEvent, ...updatedData };

        setEvents(prev => prev.map(e => e.id === editingEvent.id ? updatedEvent : e).sort((a, b) => b.date.getTime() - a.date.getTime()));
        toast({ title: 'Event Updated', description: `${data.title} has been updated successfully.` });
        setIsEditModalOpen(false);
        setEditingEvent(null);

    } catch(error: any) {
        console.error("Error updating event: ", error);
        toast({ variant: "destructive", title: "Update Failed", description: error.message });
    }
  };
  
  const removeEvent = async (event: Event) => {
    try {
      // Delete from firestore
      await deleteDoc(doc(db, 'events', event.id));

      // Delete poster from storage
      const posterRef = ref(storage, event.posterStoragePath);
      await deleteObject(posterRef);

      // Delete gallery images from storage
      for (const path of event.galleryStoragePaths) {
        const galleryRef = ref(storage, path);
        await deleteObject(galleryRef);
      }
      
      setEvents(prev => prev.filter(e => e.id !== event.id));
      toast({ title: 'Event Removed', description: `${event.title} has been deleted.` });
    } catch (error: any) {
       console.error('Error removing event:', error);
       toast({ variant: 'destructive', title: 'Error removing event', description: error.message });
    }
  };

  const galleryPreviews = galleryFiles.map(file => URL.createObjectURL(file));
  const posterPreview = posterFile ? URL.createObjectURL(posterFile) : null;
  const editGalleryPreviews = editGalleryFiles.map(file => URL.createObjectURL(file));
  const editPosterPreview = editPosterFile ? URL.createObjectURL(editPosterFile) : editingEvent?.posterUrl;
  
  const isSubmitting = form.formState.isSubmitting;
  const isEditing = editForm.formState.isSubmitting;


  return (
    <>
      <div className="animate-fade-in">
        <PageHeader
          title="Events & Announcements"
          description="Add new events, workshops, and seminars."
        />
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1 animate-slide-in-from-bottom" style={{animationDelay: '100ms'}}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Add New Event</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="title">Event Title</Label>
                    <Input id="title" placeholder="e.g., Guest Lecture Series" {...form.register('title')} disabled={isSubmitting} />
                    {form.formState.errors.title && <p className="text-sm text-destructive">{form.formState.errors.title.message}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="date">Date</Label>
                      <Controller
                          name="date"
                          control={form.control}
                          render={({ field }) => (
                            <Popover>
                              <PopoverTrigger asChild>
                                <Button
                                  variant={"outline"}
                                  className="justify-start text-left font-normal"
                                  disabled={isSubmitting}
                                >
                                  <CalendarIconLucide className="mr-2 h-4 w-4" />
                                  {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0">
                                <Calendar
                                  mode="single"
                                  selected={field.value}
                                  onSelect={field.onChange}
                                  initialFocus
                                />
                              </PopoverContent>
                            </Popover>
                          )}
                        />
                      {form.formState.errors.date && <p className="text-sm text-destructive">{form.formState.errors.date.message}</p>}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="time">Time</Label>
                      <Input id="time" type="time" {...form.register('time')} disabled={isSubmitting} />
                      {form.formState.errors.time && <p className="text-sm text-destructive">{form.formState.errors.time.message}</p>}
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="venue">Venue</Label>
                    <Input id="venue" placeholder="e.g., Seminar Hall B" {...form.register('venue')} disabled={isSubmitting} />
                    {form.formState.errors.venue && <p className="text-sm text-destructive">{form.formState.errors.venue.message}</p>}
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" placeholder="Describe the event..." {...form.register('description')} disabled={isSubmitting} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="poster">Event Poster</Label>
                    {posterPreview && <Image src={posterPreview} alt="Poster preview" width={200} height={150} data-ai-hint="event poster" className="rounded-md object-cover"/>}
                    <Input id="poster" type="file" accept="image/*" onChange={handlePosterUpload} disabled={isSubmitting} />
                  </div>
                  <div className="grid gap-2">
                    <Label>Photo Gallery (Optional)</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {galleryPreviews.map((src, index) => (
                        <div key={src} className="relative group">
                          <Image src={src} alt={`New gallery image ${index + 1}`} width={100} height={100} data-ai-hint="event photo" className="rounded-md object-cover aspect-square" />
                          <Button variant="destructive" size="icon" className="absolute top-1 right-1 h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeGalleryImage(index)}>
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                      <Label htmlFor="gallery-upload" className="flex flex-col items-center justify-center border-2 border-dashed rounded-md cursor-pointer aspect-square text-muted-foreground hover:bg-accent">
                        <ImagePlus className="h-6 w-6" />
                      </Label>
                      <Input id="gallery-upload" type="file" multiple accept="image/*" className="hidden" onChange={handleGalleryUpload} disabled={isSubmitting}/>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isSubmitting ? 'Saving...' : 'Save Event'}
                  </Button>
                </CardFooter>
              </Card>
            </form>
          </div>
          <div className="lg:col-span-2 animate-slide-in-from-bottom" style={{animationDelay: '200ms'}}>
            <h2 className="text-xl font-bold mb-4 font-headline">Upcoming Events</h2>
            {isLoading ? (
              <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                      <Loader2 className="h-12 w-12 text-muted-foreground animate-spin" />
                      <p className="mt-4 text-lg font-medium text-muted-foreground">Loading Events...</p>
                  </CardContent>
              </Card>
            ) : events.length > 0 ? (
              <div className="grid gap-6">
                {events.map((event) => (
                  <Card key={event.id} className="overflow-hidden group relative">
                     <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                        <Button variant="outline" size="icon" onClick={() => openEditModal(event)}>
                            <Edit className="h-4 w-4" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="destructive" size="icon">
                                <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete the event &quot;{event.title}&quot; and all its associated data.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => removeEvent(event)}>Delete</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                    </div>
                    <div className="grid md:grid-cols-3">
                      <div className="md:col-span-1">
                        <Image
                          src={event.posterUrl}
                          alt={event.title}
                          width={800}
                          height={600}
                          data-ai-hint="event poster"
                          className="object-cover h-full w-full"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <CardHeader>
                          <CardTitle className="font-headline">{event.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-2 text-sm">
                          <div className="flex items-center gap-2">
                            <CalendarIconLucide className="h-4 w-4 text-muted-foreground" />
                            <span>{format(event.date, "MMMM d, yyyy")}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span>{event.venue}</span>
                          </div>
                          <p className="text-muted-foreground mt-2">{event.description}</p>
                        </CardContent>
                        <CardFooter className="gap-2">
                            {event.galleryUrls && event.galleryUrls.length > 0 && (
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="secondary" size="sm">
                                    <GalleryHorizontal className="mr-2 h-4 w-4" />
                                    View Gallery
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-3xl">
                                  <DialogHeader>
                                    <DialogTitle>{event.title} - Photo Gallery</DialogTitle>
                                  </DialogHeader>
                                  <Carousel className="w-full">
                                    <CarouselContent>
                                      {event.galleryUrls.map((url, index) => (
                                        <CarouselItem key={index}>
                                          <Image src={url} alt={`Gallery image ${index + 1}`} width={1200} height={800} data-ai-hint="event photo" className="rounded-md object-contain" />
                                        </CarouselItem>
                                      ))}
                                    </CarouselContent>
                                    <CarouselPrevious />
                                    <CarouselNext />
                                  </Carousel>
                                </DialogContent>
                              </Dialog>
                            )}
                        </CardFooter>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                      <CalendarIconLucide className="h-12 w-12 text-muted-foreground" />
                      <p className="mt-4 text-lg font-medium text-muted-foreground">No upcoming events.</p>
                      <p className="text-sm text-muted-foreground">Use the form on the left to add a new event.</p>
                  </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditModalOpen} onOpenChange={(isOpen) => { if (!isOpen) setEditingEvent(null); setIsEditModalOpen(isOpen);}}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
            <DialogHeader>
                <DialogTitle>Edit Event</DialogTitle>
                <DialogDescription>Update the details for &quot;{editingEvent?.title}&quot;.</DialogDescription>
            </DialogHeader>
            <form onSubmit={editForm.handleSubmit(onEditSubmit)} className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title-edit">Event Title</Label>
                  <Input id="title-edit" {...editForm.register('title')} disabled={isEditing} />
                  {editForm.formState.errors.title && <p className="text-sm text-destructive">{editForm.formState.errors.title.message}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="date-edit">Date</Label>
                    <Controller
                        name="date"
                        control={editForm.control}
                        render={({ field }) => (
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button variant={"outline"} className="justify-start text-left font-normal" disabled={isEditing}>
                                <CalendarIconLucide className="mr-2 h-4 w-4" />
                                {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus />
                            </PopoverContent>
                          </Popover>
                        )}
                      />
                    {editForm.formState.errors.date && <p className="text-sm text-destructive">{editForm.formState.errors.date.message}</p>}
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="time-edit">Time</Label>
                    <Input id="time-edit" type="time" {...editForm.register('time')} disabled={isEditing} />
                    {editForm.formState.errors.time && <p className="text-sm text-destructive">{editForm.formState.errors.time.message}</p>}
                  </div>
                </div>
                 <div className="grid gap-2">
                  <Label htmlFor="venue-edit">Venue</Label>
                  <Input id="venue-edit" {...editForm.register('venue')} disabled={isEditing} />
                  {editForm.formState.errors.venue && <p className="text-sm text-destructive">{editForm.formState.errors.venue.message}</p>}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description-edit">Description</Label>
                  <Textarea id="description-edit" {...editForm.register('description')} disabled={isEditing} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="poster-edit">Event Poster (leave blank to keep existing)</Label>
                  {editPosterPreview && <Image src={editPosterPreview} alt="Poster preview" width={200} height={150} data-ai-hint="event poster" className="rounded-md object-cover"/>}
                  <Input id="poster-edit" type="file" accept="image/*" onChange={handleEditPosterUpload} disabled={isEditing} />
                </div>
                 <div className="grid gap-2">
                  <Label>Photo Gallery</Label>
                  <p className="text-sm text-muted-foreground">Manage existing images or upload new ones.</p>
                  <div className="grid grid-cols-3 gap-2">
                    {editingEvent?.galleryUrls.map((url, index) => (
                       <div key={url} className="relative group">
                          <Image src={url} alt={`Existing image ${index + 1}`} width={100} height={100} data-ai-hint="event photo" className="rounded-md object-cover aspect-square" />
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button type="button" variant="destructive" size="icon" className="absolute top-1 right-1 h-5 w-5 opacity-0 group-hover:opacity-100">
                                <X className="h-3 w-3" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This action will permanently delete this image.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => removeExistingGalleryImage(index)}>Delete</AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                    ))}
                    {editGalleryPreviews.map((src, index) => (
                      <div key={src} className="relative group">
                        <Image src={src} alt={`New gallery image ${index + 1}`} width={100} height={100} data-ai-hint="event photo" className="rounded-md object-cover aspect-square" />
                        <Button type="button" variant="destructive" size="icon" className="absolute top-1 right-1 h-5 w-5 opacity-0 group-hover:opacity-100" onClick={() => removeEditGalleryImage(index)}>
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                    <Label htmlFor="gallery-upload-edit" className="flex flex-col items-center justify-center border-2 border-dashed rounded-md cursor-pointer aspect-square text-muted-foreground hover:bg-accent">
                      <ImagePlus className="h-6 w-6" />
                    </Label>
                    <Input id="gallery-upload-edit" type="file" multiple accept="image/*" className="hidden" onChange={handleEditGalleryUpload} disabled={isEditing}/>
                  </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="submit" disabled={isEditing}>
                        {isEditing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isEditing ? "Saving..." : "Save Changes"}
                    </Button>
                </DialogFooter>
            </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
