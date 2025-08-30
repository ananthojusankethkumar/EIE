'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateCircularProfilePicture } from '@/ai/flows/generate-circular-profile-picture';

import { Button } from '@/components/ui/button';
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Trash2, UserPlus } from 'lucide-react';
import Image from 'next/image';

const facultySchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters.'),
  position: z.string().min(3, 'Position must be at least 3 characters.'),
  profilePictureUrl: z.string().url('A valid image URL is required.'),
});

type FacultyFormValues = z.infer<typeof facultySchema>;

type FacultyMember = {
  id: number;
} & FacultyFormValues;

const initialFaculty: FacultyMember[] = [
  { id: 1, fullName: 'Dr. Evelyn Reed', position: 'Professor & Head of Department', profilePictureUrl: 'https://picsum.photos/id/1027/100/100' },
  { id: 2, fullName: 'Dr. Marcus Chen', position: 'Associate Professor', profilePictureUrl: 'https://picsum.photos/id/1005/100/100' },
  { id: 3, fullName: 'Dr. Lena Petrova', position: 'Assistant Professor', profilePictureUrl: 'https://picsum.photos/id/1025/100/100' },
];

export function FacultyManagement() {
  const [facultyList, setFacultyList] = useState<FacultyMember[]>(initialFaculty);
  const [isGenerating, setIsGenerating] = useState(false);
  const [originalPhoto, setOriginalPhoto] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FacultyFormValues>({
    resolver: zodResolver(facultySchema),
    defaultValues: {
      fullName: '',
      position: '',
      profilePictureUrl: '',
    },
  });

  const profilePictureUrl = form.watch('profilePictureUrl');

  const handlePhotoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsGenerating(true);
    setOriginalPhoto(URL.createObjectURL(file));
    form.setValue('profilePictureUrl', '');

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      try {
        const photoDataUri = reader.result as string;
        const result = await generateCircularProfilePicture({ photoDataUri });
        form.setValue('profilePictureUrl', result.circularPhotoDataUri);
        toast({ title: 'Success', description: 'Circular profile picture generated.' });
      } catch (error) {
        console.error('Error generating profile picture:', error);
        toast({ variant: 'destructive', title: 'Error', description: 'Failed to generate profile picture.' });
        setOriginalPhoto(null);
      } finally {
        setIsGenerating(false);
      }
    };
  };

  const onSubmit = (data: FacultyFormValues) => {
    const newFaculty: FacultyMember = {
      id: Date.now(),
      ...data,
    };
    setFacultyList((prev) => [newFaculty, ...prev]);
    toast({ title: 'Faculty Added', description: `${data.fullName} has been added to the list.` });
    form.reset();
    setOriginalPhoto(null);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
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
                          <Input id="picture" type="file" accept="image/*" onChange={handlePhotoUpload} className="max-w-xs" disabled={isGenerating} />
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
                        <Input placeholder="e.g., Dr. John Doe" {...field} />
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
                        <Input placeholder="e.g., Professor" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isGenerating || !form.formState.isValid}>
                  {isGenerating ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</> : 'Save Faculty'}
                </Button>
              </CardFooter>
            </Card>
          </form>
        </Form>
      </div>
      <div className="lg:col-span-2">
        <h2 className="text-xl font-bold mb-4 font-headline">Current Faculty</h2>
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
                <Button variant="outline" size="sm" onClick={() => {
                  setFacultyList(prev => prev.filter(f => f.id !== faculty.id));
                  toast({title: "Faculty Removed", description: `${faculty.fullName} was removed.`});
                }}>
                  <Trash2 className="h-4 w-4" />
                  <span className="sr-only">Delete</span>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
