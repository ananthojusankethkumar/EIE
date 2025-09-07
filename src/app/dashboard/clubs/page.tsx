
'use client';

import { useState, useEffect } from 'react';
import { db, storage } from '@/lib/firebase';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

import Image from 'next/image';
import { PageHeader } from "@/components/feature/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { ImagePlus, Loader2, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const PAGE_ID = "clubs-and-interactions";

type GalleryImage = {
  url: string;
  storagePath: string;
};

export default function ClubsPage() {
  const [content, setContent] = useState('');
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [newImageFiles, setNewImageFiles] = useState<File[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const [docExists, setDocExists] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const docRef = doc(db, 'pages', PAGE_ID);
        const docSnap = await getDoc(docRef);
        if (isMounted) {
          if (docSnap.exists()) {
            const data = docSnap.data();
            setContent(data.content || '');
            setImages(data.images || []);
            setDocExists(true);
          } else {
            setDocExists(false);
          }
        }
      } catch (error: any) {
        console.error("Error fetching Vinsa page data: ", error);
        if (isMounted) {
            toast({ variant: 'destructive', title: 'Error fetching content', description: error.message });
        }
      } finally {
        if (isMounted) {
            setIsLoading(false);
        }
      }
    };
    fetchData();
    
    return () => {
        isMounted = false;
    };
  }, [toast]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setNewImageFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeNewImage = (index: number) => {
    setNewImageFiles(prev => prev.filter((_, i) => i !== index));
  }
  
  const removeExistingImage = async (index: number) => {
    const imageToRemove = images[index];
    
    try {
      // Delete from storage
      const imageRef = ref(storage, imageToRemove.storagePath);
      await deleteObject(imageRef);
      
      // Update firestore
      const updatedImages = images.filter((_, i) => i !== index);
      const docRef = doc(db, 'pages', PAGE_ID);
      await updateDoc(docRef, { images: updatedImages });

      setImages(updatedImages);
      toast({ title: 'Image Removed' });

    } catch (error: any) {
      console.error("Error removing image: ", error);
      toast({ variant: 'destructive', title: 'Error removing image', description: error.message });
    }
  }

  const handleSaveChanges = async () => {
    setIsSaving(true);
    try {
      // 1. Upload new images
      const newUploadedImages: GalleryImage[] = [];
      for (const file of newImageFiles) {
        const storageRef = ref(storage, `vinsa-gallery/${Date.now()}-${file.name}`);
        await uploadBytes(storageRef, file);
        const url = await getDownloadURL(storageRef);
        newUploadedImages.push({ url, storagePath: storageRef.fullPath });
      }

      // 2. Update Firestore
      const docRef = doc(db, 'pages', PAGE_ID);
      const allImages = [...images, ...newUploadedImages];
      const dataToSave = {
        content,
        images: allImages,
        updatedAt: serverTimestamp(),
      };
      
      if (docExists) {
        await updateDoc(docRef, dataToSave);
      } else {
        await setDoc(docRef, {
          ...dataToSave,
          createdAt: serverTimestamp(),
        });
        setDocExists(true); // After creating, the doc now exists
      }

      setImages(allImages);
      setNewImageFiles([]);
      toast({ title: 'Success', description: 'Vinsa page content has been saved.' });
    } catch (error: any) {
      console.error("Error saving Vinsa page data: ", error);
      toast({ variant: 'destructive', title: 'Error saving changes', description: error.message });
    } finally {
      setIsSaving(false);
    }
  }

  const newImagePreviews = newImageFiles.map(file => URL.createObjectURL(file));

  if (isLoading) {
    return (
      <div className="animate-fade-in">
        <PageHeader
          title="Vinsa Club Management"
          description="Update content about Vinsa club activities, industrial collaborations, and manage photo galleries."
        />
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Manage Vinsa Page Content</CardTitle>
            <CardDescription>Use the editor to update text and upload images for the photo gallery.</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center items-center p-12">
            <Loader2 className="h-12 w-12 animate-spin text-muted-foreground" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Vinsa Club Management"
        description="Update content about Vinsa club activities, industrial collaborations, and manage photo galleries."
      />
      <Card className="animate-slide-in-from-bottom">
        <CardHeader>
          <CardTitle className="font-headline">Manage Vinsa Page Content</CardTitle>
          <CardDescription>Use the editor to update text and upload images for the photo gallery.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="grid gap-2">
            <Label htmlFor="club-content">Page Content</Label>
            <Textarea
              id="club-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={10}
              placeholder="Write about Vinsa club activities..."
              disabled={isSaving}
            />
          </div>
          <div className="grid gap-2">
            <Label>Photo Gallery</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {images.map((img, index) => (
                <div key={img.storagePath} className="relative group">
                  <Image src={img.url} alt={`Gallery image ${index + 1}`} width={400} height={300} data-ai-hint="event photo" className="rounded-md object-cover aspect-video" />
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity">
                        <X className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will permanently delete the image. This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => removeExistingImage(index)}>Delete</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              ))}
               {newImagePreviews.map((src, index) => (
                <div key={src} className="relative group">
                  <Image src={src} alt={`New gallery image ${index + 1}`} width={400} height={300} data-ai-hint="event photo" className="rounded-md object-cover aspect-video" />
                   <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeNewImage(index)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Label htmlFor="gallery-upload" className="flex flex-col items-center justify-center border-2 border-dashed rounded-md cursor-pointer aspect-video text-muted-foreground hover:bg-accent">
                <ImagePlus className="h-8 w-8" />
                <span>Upload More</span>
              </Label>
              <Input id="gallery-upload" type="file" multiple accept="image/*" className="sr-only" onChange={handleImageUpload} disabled={isSaving} />
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleSaveChanges} disabled={isSaving}>
            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
