
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PageHeader } from "@/components/feature/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ImagePlus, Loader2, X } from 'lucide-react';

export default function ClubsPage() {
  const [content, setContent] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [newImageFiles, setNewImageFiles] = useState<File[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setNewImageFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeNewImage = (index: number) => {
    setNewImageFiles(prev => prev.filter((_, i) => i !== index));
  }
  
  const removeExistingImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  }

  const handleSaveChanges = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      // Logic to save content and upload images would go here
      setIsSaving(false);
      setContent('');
      setNewImageFiles([]);
      // Maybe show a success toast
    }, 1500);
  }

  const newImagePreviews = newImageFiles.map(file => URL.createObjectURL(file));

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Clubs & Interactions"
        description="Update content about club activities, industrial collaborations, and manage photo galleries."
      />
      <Card className="animate-slide-in-from-bottom">
        <CardHeader>
          <CardTitle className="font-headline">Manage Page Content</CardTitle>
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
              placeholder="Write about club activities..."
              disabled={isSaving}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="gallery-images">Photo Gallery</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {images.map((src, index) => (
                <div key={index} className="relative group">
                  <Image src={src} alt={`Gallery image ${index + 1}`} width={400} height={300} data-ai-hint="event photo" className="rounded-md object-cover aspect-video" />
                  <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeExistingImage(index)}>
                    <X className="h-4 w-4" />
                  </Button>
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
              <Input id="gallery-upload" type="file" multiple accept="image/*" className="hidden" onChange={handleImageUpload} disabled={isSaving} />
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
