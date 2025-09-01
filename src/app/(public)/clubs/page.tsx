
'use client';

import { PageHeader } from "@/components/feature/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, BarChart, Calendar, Handshake, Heart, Target } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { db } from '@/lib/firebase';
import { doc, getDoc } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

type GalleryImage = {
  url: string;
  storagePath: string;
};

export default function ClubsPage() {
    const [content, setContent] = useState('');
    const [images, setImages] = useState<GalleryImage[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        const fetchClubsData = async () => {
            try {
                const docRef = doc(db, 'pages', 'clubs-and-interactions');
                const docSnap = await getDoc(docRef);
                if (isMounted) {
                    if (docSnap.exists()) {
                        const data = docSnap.data();
                        setContent(data.content || '');
                        setImages(data.images || []);
                    } else {
                        console.log("No such document!");
                    }
                }
            } catch (error) {
                console.error("Error fetching clubs content: ", error);
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };
        fetchClubsData();

        return () => {
            isMounted = false;
        };
    }, []);


  const missionCards = [
      { title: 'Innovation', icon: Award, description: 'To foster a culture of innovation and creativity among students, encouraging them to think outside the box.'},
      { title: 'Collaboration', icon: Handshake, description: 'To promote teamwork and collaboration, preparing students for real-world engineering challenges.'},
      { title: 'Excellence', icon: Target, description: 'To strive for excellence in all our endeavors, from projects to workshops, setting high standards for ourselves.'}
  ];

  return (
    <div className="bg-background animate-fade-in">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 lg:py-40 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight font-headline animate-slide-in-from-bottom" style={{animationDelay: '100ms'}}>
            Vinsa Club
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-indigo-100 animate-slide-in-from-bottom" style={{animationDelay: '200ms'}}>
            The official club of the Department of Electronic and Instrumentation Engineering.
          </p>
           <Button asChild size="lg" className="mt-8 bg-white text-primary hover:bg-gray-100 animate-slide-in-from-bottom" style={{animationDelay: '300ms'}}>
            <a href="#join-us">Join The Movement</a>
           </Button>
        </div>
      </section>

      <div className="container mx-auto py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        {/* About Section */}
        <section id="about" className="mb-16">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="animate-slide-in-from-bottom" style={{animationDelay: '400ms'}}>
                    <h2 className="text-3xl font-bold font-headline text-primary">About Vinsa</h2>
                    {isLoading ? (
                        <div className="mt-4 space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-5/6" />
                        </div>
                    ) : (
                        <p className="mt-4 text-muted-foreground leading-relaxed">
                            {content || 'Vinsa is the dynamic hub for students passionate about electronics and instrumentation. We bridge the gap between academic theory and practical application through hands-on projects, workshops, and industry interactions. Our goal is to create a vibrant community of innovators and problem-solvers.'}
                        </p>
                    )}
                </div>
                <div className="animate-slide-in-from-bottom" style={{animationDelay: '500ms'}}>
                    <Image 
                        src="https://picsum.photos/600/400"
                        width={600}
                        height={400}
                        data-ai-hint="team collaboration"
                        alt="Vinsa Club Members"
                        className="rounded-xl shadow-2xl"
                    />
                </div>
            </div>
        </section>

        {/* Mission Section */}
        <section className="mb-16">
            <h2 className="text-3xl font-bold font-headline text-center text-primary mb-10">Our Mission</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {missionCards.map((card, i) => (
                     <Card key={card.title} className="text-center bg-card hover:shadow-xl transition-shadow animate-slide-in-from-bottom" style={{animationDelay: `${600 + i * 100}ms`}}>
                        <CardHeader>
                            <div className="mx-auto bg-primary/10 rounded-full h-16 w-16 flex items-center justify-center">
                                <card.icon className="h-8 w-8 text-primary" />
                            </div>
                            <CardTitle className="font-headline mt-4">{card.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                           <p className="text-muted-foreground">{card.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>

        {/* Photo Gallery Section */}
        <section id="gallery" className="mb-16">
            <h2 className="text-3xl font-bold font-headline text-center text-primary mb-10">Glimpses of Vinsa</h2>
             {isLoading ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[...Array(4)].map((_, i) => <Skeleton key={i} className="aspect-square w-full rounded-xl" />)}
                </div>
            ) : images.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((image, index) => (
                        <div key={image.storagePath} className="overflow-hidden rounded-xl group animate-fade-in" style={{animationDelay: `${index * 100}ms`}}>
                            <Image
                                src={image.url}
                                alt={`Vinsa Gallery Image ${index + 1}`}
                                width={400}
                                height={400}
                                data-ai-hint="club event"
                                className="aspect-square object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500 ease-in-out"
                            />
                        </div>
                    ))}
                </div>
            ) : (
                <Card>
                    <CardContent className="py-12 text-center text-muted-foreground">
                        No gallery images have been uploaded yet.
                    </CardContent>
                </Card>
            )}
        </section>

        {/* Join Us Section */}
        <section id="join-us">
            <Card className="bg-gradient-to-r from-primary to-purple-600 text-white text-center py-12 px-6 animate-fade-in">
                <CardContent>
                    <h2 className="text-3xl font-bold font-headline">Ready to Innovate?</h2>
                    <p className="mt-2 max-w-2xl mx-auto text-lg">
                        Become a part of the Vinsa family. Sharpen your skills, build your network, and make your mark.
                    </p>
                     <Button size="lg" className="mt-6 bg-white text-primary hover:bg-gray-100">
                        Contact a Member to Join
                    </Button>
                </CardContent>
            </Card>
        </section>
      </div>
    </div>
  );
}
