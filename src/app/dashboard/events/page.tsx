
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/feature/page-header";
import { CalendarIcon, Clock, GalleryHorizontal, MapPin, ImagePlus, X } from "lucide-react";
import { format } from "date-fns";
import Image from "next/image";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

type Event = {
  id: number;
  title: string;
  date: Date;
  time: string;
  venue: string;
  description: string;
  posterUrl: string;
  galleryUrls: string[];
};

const initialEvents: Event[] = [
  {
    id: 1,
    title: 'Workshop on AI in Healthcare',
    date: new Date('2025-09-15'),
    time: '10:00',
    venue: 'Seminar Hall A',
    description: 'A deep dive into the applications of artificial intelligence in modern medicine.',
    posterUrl: 'https://picsum.photos/800/600?random=1',
    galleryUrls: [
      'https://picsum.photos/seed/event1-1/800/600',
      'https://picsum.photos/seed/event1-2/800/600',
      'https://picsum.photos/seed/event1-3/800/600',
    ],
  },
  {
    id: 2,
    title: 'Annual Tech Symposium 2025',
    date: new Date('2025-10-20'),
    time: '09:00',
    venue: 'Main Auditorium',
    description: 'Featuring keynote speakers from top tech companies and student project showcases.',
    posterUrl: 'https://picsum.photos/800/600?random=2',
    galleryUrls: [
      'https://picsum.photos/seed/event2-1/800/600',
      'https://picsum.photos/seed/event2-2/800/600',
    ],
  },
];

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>(initialEvents);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);

  const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setGalleryFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeGalleryImage = (index: number) => {
    setGalleryFiles(prev => prev.filter((_, i) => i !== index));
  }
  
  const galleryPreviews = galleryFiles.map(file => URL.createObjectURL(file));

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Events & Announcements"
        description="Add new events, workshops, and seminars."
      />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1 animate-slide-in-from-bottom" style={{animationDelay: '100ms'}}>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Add New Event</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Event Title</Label>
                <Input id="title" placeholder="e.g., Guest Lecture Series" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="date">Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className="justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="time">Time</Label>
                  <Input id="time" type="time" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="venue">Venue</Label>
                <Input id="venue" placeholder="e.g., Seminar Hall B" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Describe the event..." />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="poster">Event Poster</Label>
                <Input id="poster" type="file" accept="image/*" />
              </div>
               <div className="grid gap-2">
                <Label>Photo Gallery</Label>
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
                  <Input id="gallery-upload" type="file" multiple accept="image/*" className="hidden" onChange={handleGalleryUpload} />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button>Save Event</Button>
            </CardFooter>
          </Card>
        </div>
        <div className="lg:col-span-2 animate-slide-in-from-bottom" style={{animationDelay: '200ms'}}>
          <h2 className="text-xl font-bold mb-4 font-headline">Upcoming Events</h2>
          <div className="grid gap-6">
            {events.map((event) => (
              <Card key={event.id} className="overflow-hidden">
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
                        <CalendarIcon className="h-4 w-4 text-muted-foreground" />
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
                        <Button variant="outline" size="sm">Edit</Button>
                        {event.galleryUrls.length > 0 && (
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
        </div>
      </div>
    </div>
  );
}
