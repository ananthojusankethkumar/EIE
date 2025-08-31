
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { db, storage } from '@/lib/firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy, updateDoc, Timestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

import Image from 'next/image';
import { PageHeader } from "@/components/feature/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, FileText, FileUp, GalleryHorizontal, ImagePlus, Loader2, Trash2, X, Edit } from "lucide-react";
import { format } from "date-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { useToast } from '@/hooks/use-toast';


const documentSchema = z.object({
  title: z.string().min(3, 'Title is required.'),
});
type DocumentFormValues = z.infer<typeof documentSchema>;

type Document = {
  id: string;
  fileName: string;
  fileUrl: string;
  fileStoragePath: string;
  fileType: string;
  uploadDate: Date;
  galleryUrls: string[];
  galleryStoragePaths: string[];
} & DocumentFormValues;

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [docFile, setDocFile] = useState<File | null>(null);
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const { toast } = useToast();
  
  const [editingDocument, setEditingDocument] = useState<Document | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editGalleryFiles, setEditGalleryFiles] = useState<File[]>([]);
  
  const form = useForm<DocumentFormValues>({
    resolver: zodResolver(documentSchema),
    defaultValues: { title: '' }
  });

  const editForm = useForm<DocumentFormValues>({
    resolver: zodResolver(documentSchema),
  });

  useEffect(() => {
    let isMounted = true;
    const fetchDocuments = async () => {
      try {
        const q = query(collection(db, 'documents'), orderBy('uploadDate', 'desc'));
        const querySnapshot = await getDocs(q);
        const fetchedDocs: Document[] = querySnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            ...data,
            uploadDate: (data.uploadDate as Timestamp).toDate(),
          } as Document
        });
        if (isMounted) {
            setDocuments(fetchedDocs);
        }
      } catch (error: any) {
        console.error("Error fetching documents: ", error);
        if (isMounted) {
            toast({ variant: 'destructive', title: 'Error fetching documents', description: error.message });
        }
      } finally {
        if (isMounted) {
            setIsLoading(false);
        }
      }
    };
    fetchDocuments();

    return () => {
        isMounted = false;
    }
  }, []);

  const handleDocFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => { if (e.target.files?.[0]) setDocFile(e.target.files[0]); };
  const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => { if (e.target.files) setGalleryFiles(prev => [...prev, ...Array.from(e.target.files!)]); };
  const removeGalleryImage = (index: number) => { setGalleryFiles(prev => prev.filter((_, i) => i !== index)); };
  
  const onSubmit = async (data: DocumentFormValues) => {
    if (!docFile) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please select a document file to upload.' });
      return;
    }
    
    try {
      // 1. Upload Document
      const docStorageRef = ref(storage, `documents/${Date.now()}-${docFile.name}`);
      await uploadBytes(docStorageRef, docFile);
      const fileUrl = await getDownloadURL(docStorageRef);

      // 2. Upload Gallery
      let galleryUrls: string[] = [];
      let galleryStoragePaths: string[] = [];
      for (const file of galleryFiles) {
        const galleryStorageRef = ref(storage, `document-galleries/${data.title}/${Date.now()}-${file.name}`);
        await uploadBytes(galleryStorageRef, file);
        const url = await getDownloadURL(galleryStorageRef);
        galleryUrls.push(url);
        galleryStoragePaths.push(galleryStorageRef.fullPath);
      }
      
      const fileExtension = docFile.name.split('.').pop()?.toUpperCase() || '';

      // 3. Save to Firestore
      const newDocData = {
        ...data,
        fileName: docFile.name,
        fileUrl,
        fileStoragePath: docStorageRef.fullPath,
        fileType: fileExtension,
        uploadDate: serverTimestamp(),
        galleryUrls,
        galleryStoragePaths,
      };

      const docRef = await addDoc(collection(db, 'documents'), newDocData);
      
      const newDoc: Document = {
        ...data,
        id: docRef.id,
        fileName: docFile.name,
        fileUrl,
        fileStoragePath: docStorageRef.fullPath,
        fileType: fileExtension,
        uploadDate: new Date(), // Use local date for immediate UI update, server time is source of truth
        galleryUrls,
        galleryStoragePaths,
      };

      setDocuments(prev => [newDoc, ...prev]);
      toast({ title: 'Document Uploaded', description: `"${data.title}" has been added.`});
      form.reset();
      setDocFile(null);
      setGalleryFiles([]);

    } catch (error: any) {
      console.error('Error uploading document:', error);
      toast({ variant: 'destructive', title: 'Error uploading document', description: error.message });
    }
  };

  const removeDocument = async (docToRemove: Document) => {
    try {
      await deleteDoc(doc(db, 'documents', docToRemove.id));
      const fileRef = ref(storage, docToRemove.fileStoragePath);
      await deleteObject(fileRef);

      for(const path of docToRemove.galleryStoragePaths) {
        const galleryRef = ref(storage, path);
        await deleteObject(galleryRef);
      }

      setDocuments(prev => prev.filter(d => d.id !== docToRemove.id));
      toast({ title: 'Document Removed' });
    } catch (error: any) {
      console.error("Error removing document: ", error);
      toast({ variant: 'destructive', title: 'Error removing document', description: error.message });
    }
  }
  
  // --- Edit Functionality ---
  const openEditModal = (doc: Document) => {
    setEditingDocument(doc);
    editForm.reset({ title: doc.title });
    setEditGalleryFiles([]);
    setIsEditModalOpen(true);
  };
  const handleEditGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => { if (e.target.files) setEditGalleryFiles(prev => [...prev, ...Array.from(e.target.files!)]); };
  const removeEditGalleryImage = (index: number) => { setEditGalleryFiles(prev => prev.filter((_, i) => i !== index)); };

  const removeExistingGalleryImage = async (index: number) => {
    if (!editingDocument) return;
    const pathToRemove = editingDocument.galleryStoragePaths[index];
    const urlToRemove = editingDocument.galleryUrls[index];
    
    try {
        const imageRef = ref(storage, pathToRemove);
        await deleteObject(imageRef);

        const updatedDoc = {
            ...editingDocument,
            galleryUrls: editingDocument.galleryUrls.filter(url => url !== urlToRemove),
            galleryStoragePaths: editingDocument.galleryStoragePaths.filter(path => path !== pathToRemove),
        };

        const docRef = doc(db, 'documents', editingDocument.id);
        await updateDoc(docRef, {
            galleryUrls: updatedDoc.galleryUrls,
            galleryStoragePaths: updatedDoc.galleryStoragePaths
        });

        setEditingDocument(updatedDoc);
        setDocuments(prev => prev.map(d => d.id === editingDocument.id ? updatedDoc : d));
        toast({ title: 'Image Removed' });
    } catch (error: any) {
        console.error("Error removing existing gallery image: ", error);
        toast({ variant: 'destructive', title: 'Error removing image', description: error.message });
    }
  }

  const onEditSubmit = async (data: DocumentFormValues) => {
    if(!editingDocument) return;

    try {
      let { galleryUrls, galleryStoragePaths } = editingDocument;

       for (const file of editGalleryFiles) {
        const galleryStorageRef = ref(storage, `document-galleries/${data.title}/${Date.now()}-${file.name}`);
        await uploadBytes(galleryStorageRef, file);
        const url = await getDownloadURL(galleryStorageRef);
        galleryUrls.push(url);
        galleryStoragePaths.push(galleryStorageRef.fullPath);
      }
      
      const docRef = doc(db, 'documents', editingDocument.id);
      const updatedData = {
        title: data.title,
        galleryUrls,
        galleryStoragePaths,
      };
      await updateDoc(docRef, updatedData);

      const updatedDocInState = { ...editingDocument, ...updatedData };
      setDocuments(prev => prev.map(d => d.id === editingDocument.id ? updatedDocInState : d));
      toast({ title: 'Document Updated', description: `"${data.title}" has been updated.`});
      setIsEditModalOpen(false);

    } catch(error: any) {
      console.error("Error updating document: ", error);
      toast({ variant: 'destructive', title: 'Error updating document', description: error.message });
    }
  }

  const galleryPreviews = galleryFiles.map(file => URL.createObjectURL(file));
  const editGalleryPreviews = editGalleryFiles.map(file => URL.createObjectURL(file));
  const isSubmitting = form.formState.isSubmitting;
  const isEditing = editForm.formState.isSubmitting;

  return (
    <>
      <div className="animate-fade-in">
        <PageHeader
          title="Newsletters & Documents"
          description="Upload and manage newsletters, MoUs, and other official documents."
        />
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1 animate-slide-in-from-bottom" style={{animationDelay: '100ms'}}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline flex items-center gap-2"><FileUp className="h-5 w-5" /> Upload Documents</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="doc-title">Document Title</Label>
                    <Input id="doc-title" placeholder="e.g., Newsletter - September 2025" {...form.register('title')} disabled={isSubmitting} />
                    {form.formState.errors.title && <p className="text-sm text-destructive">{form.formState.errors.title.message}</p>}
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="doc-file">File</Label>
                    <Input id="doc-file" type="file" accept=".pdf,.doc,.docx,.xls,.xlsx" onChange={handleDocFileUpload} disabled={isSubmitting} />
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
                      <Input id="gallery-upload" type="file" multiple accept="image/*" className="hidden" onChange={handleGalleryUpload} disabled={isSubmitting} />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isSubmitting ? 'Uploading...' : 'Upload Document'}
                  </Button>
                </CardFooter>
              </Card>
            </form>
          </div>
          <div className="lg:col-span-2 animate-slide-in-from-bottom" style={{animationDelay: '200ms'}}>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Uploaded Documents</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                    <div className="flex justify-center items-center py-12">
                        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground"/>
                    </div>
                ) : documents.length > 0 ? (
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
                            {doc.galleryUrls && doc.galleryUrls.length > 0 && (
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
                             <Button variant="ghost" size="icon" onClick={() => openEditModal(doc)}>
                                <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" asChild>
                              <a href={doc.fileUrl} target="_blank" rel="noopener noreferrer">
                                <Download className="h-4 w-4" />
                              </a>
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
                                    This action cannot be undone. This will permanently delete the document titled &quot;{doc.title}&quot; and all its associated gallery images.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => removeDocument(doc)}>Delete</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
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
      
      {/* Edit Dialog */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
          <DialogContent className="max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                  <DialogTitle>Edit Document</DialogTitle>
                  <DialogDescription>
                      Update the details for &quot;{editingDocument?.title}&quot;. Note: The main document file cannot be changed.
                  </DialogDescription>
              </DialogHeader>
              <form onSubmit={editForm.handleSubmit(onEditSubmit)} className="grid gap-4 py-4">
                   <div className="grid gap-2">
                    <Label htmlFor="doc-title-edit">Document Title</Label>
                    <Input id="doc-title-edit" {...editForm.register('title')} disabled={isEditing} />
                    {editForm.formState.errors.title && <p className="text-sm text-destructive">{editForm.formState.errors.title.message}</p>}
                  </div>
                  <div className="grid gap-2">
                    <Label>Photo Gallery</Label>
                     <div className="grid grid-cols-3 gap-2">
                        {editingDocument?.galleryUrls.map((url, index) => (
                          <div key={url} className="relative group">
                            <Image src={url} alt={`Existing image ${index + 1}`} width={100} height={100} data-ai-hint="document photo" className="rounded-md object-cover aspect-square" />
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
                            <Image src={src} alt={`New gallery image ${index + 1}`} width={100} height={100} data-ai-hint="document photo" className="rounded-md object-cover aspect-square" />
                            <Button type="button" variant="destructive" size="icon" className="absolute top-1 right-1 h-5 w-5 opacity-0 group-hover:opacity-100" onClick={() => removeEditGalleryImage(index)}>
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        ))}
                        <Label htmlFor="gallery-upload-edit" className="flex flex-col items-center justify-center border-2 border-dashed rounded-md cursor-pointer aspect-square text-muted-foreground hover:bg-accent">
                          <ImagePlus className="h-6 w-6" />
                        </Label>
                        <Input id="gallery-upload-edit" type="file" multiple accept="image/*" className="hidden" onChange={handleEditGalleryUpload} disabled={isEditing} />
                      </div>
                  </div>
                  <DialogFooter>
                      <DialogClose asChild>
                          <Button type="button" variant="outline">Cancel</Button>
                      </DialogClose>
                      <Button type="submit" disabled={isEditing}>
                          {isEditing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                          Save Changes
                      </Button>
                  </DialogFooter>
              </form>
          </DialogContent>
      </Dialog>
    </>
  );
}
