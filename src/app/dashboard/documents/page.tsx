
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PageHeader } from "@/components/feature/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, FileText, FileUp, GalleryHorizontal, ImagePlus, Loader2, Trash2, X } from "lucide-react";
import { format } from "date-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

type Document = {
  id: number;
  title: string;
  fileName: string;
  uploadDate: Date;
  fileType: 'PDF' | 'DOCX' | 'XLSX';
  galleryUrls: string[];
};

const initialDocuments: Document[] = [];

export default function DocumentsPage() {
  const [documents, setDocuments] = useState(initialDocuments);
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setGalleryFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeGalleryImage = (index: number) => {
    setGalleryFiles(prev => prev.filter((_, i) => i !== index));
  }

  const handleUploadDocument = () => {
    setIsUploading(true);
    // Simulate API call
    setTimeout(() => {
      // Logic to upload document and gallery images
      setIsUploading(false);
      setGalleryFiles([]);
      // Clear other form fields as well
      // Maybe show a success toast
    }, 1500);
  }
  
  const galleryPreviews = galleryFiles.map(file => URL.createObjectURL(file));

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Newsletters & Documents"
        description="Upload and manage newsletters, MoUs, and other official documents."
      />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1 animate-slide-in-from-bottom" style={{animationDelay: '100ms'}}>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2"><FileUp className="h-5 w-5" /> Upload Documents</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="doc-title">Document Title</Label>
                <Input id="doc-title" placeholder="e.g., Newsletter - September 2025" disabled={isUploading} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="doc-file">File</Label>
                <Input id="doc-file" type="file" accept=".pdf,.docx,.xlsx" disabled={isUploading} />
              </div>
               <div className="grid gap-2">
                <Label>Photo Gallery (Optional)</Label>
                <div className="grid grid-cols-3 gap-2">
                  {galleryPreviews.map((src, index) => (
                    <div key={src} className="relative group">
                      <Image src={src} alt={`New gallery image ${index + 1}`} width={100} height={100} data-ai-hint="document photo" className="rounded-md object-cover aspect-square" />
                      <Button variant="destructive" size="icon" className="absolute top-1 right-1 h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeGalleryImage(index)}>
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                  <Label htmlFor="gallery-upload" className="flex flex-col items-center justify-center border-2 border-dashed rounded-md cursor-pointer aspect-square text-muted-foreground hover:bg-accent">
                    <ImagePlus className="h-6 w-6" />
                  </Label>
                  <Input id="gallery-upload" type="file" multiple accept="image/*" className="hidden" onChange={handleGalleryUpload} disabled={isUploading} />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleUploadDocument} disabled={isUploading}>
                {isUploading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isUploading ? 'Uploading...' : 'Upload Document'}
              </Button>
            </CardFooter>
          </Card>
        </div>
        <div className="lg:col-span-2 animate-slide-in-from-bottom" style={{animationDelay: '200ms'}}>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Uploaded Documents</CardTitle>
            </CardHeader>
            <CardContent>
              {documents.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Date Uploaded</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {documents.map((doc) => (
                      <TableRow key={doc.id}>
                        <TableCell className="font-medium flex items-center gap-2">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          {doc.title}
                        </TableCell>
                        <TableCell>{doc.fileType}</TableCell>
                        <TableCell>{format(doc.uploadDate, 'dd MMM yyyy')}</TableCell>
                        <TableCell className="text-right space-x-0">
                          {doc.galleryUrls.length > 0 && (
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <GalleryHorizontal className="h-4 w-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-3xl">
                                <DialogHeader>
                                  <DialogTitle>{doc.title} - Photo Gallery</DialogTitle>
                                </DialogHeader>
                                <Carousel className="w-full">
                                  <CarouselContent>
                                    {doc.galleryUrls.map((url, index) => (
                                      <CarouselItem key={index}>
                                        <Image src={url} alt={`Gallery image ${index + 1}`} width={1200} height={800} data-ai-hint="document photo" className="rounded-md object-contain" />
                                      </CarouselItem>
                                    ))}
                                  </CarouselContent>
                                  <CarouselPrevious />
                                  <CarouselNext />
                                </Carousel>
                              </DialogContent>
                            </Dialog>
                          )}
                          <Button variant="ghost" size="icon">
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                    <FileText className="h-12 w-12 text-muted-foreground" />
                    <p className="mt-4 text-lg font-medium text-muted-foreground">No documents uploaded yet.</p>
                    <p className="text-sm text-muted-foreground">Use the form on the left to add a new document.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
