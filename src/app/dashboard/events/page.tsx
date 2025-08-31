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
import { CalendarIcon, Clock, MapPin } from "lucide-react";
import { format } from "date-fns";
import Image from "next/image";

type Event = {
  id: number;
  title: string;
  date: Date;
  time: string;
  venue: string;
  description: string;
  posterUrl: string;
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
  },
  {
    id: 2,
    title: 'Annual Tech Symposium 2025',
    date: new Date('2025-10-20'),
    time: '09:00',
    venue: 'Main Auditorium',
    description: 'Featuring keynote speakers from top tech companies and student project showcases.',
    posterUrl: 'https://picsum.photos/800/600?random=2',
  },
];

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>(initialEvents);
  const [date, setDate] = useState<Date | undefined>(new Date());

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
                    <CardFooter>
                        <Button variant="outline" size="sm">Edit</Button>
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
