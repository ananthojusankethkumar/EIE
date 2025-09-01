
'use client';

import { PageHeader } from "@/components/feature/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Handshake, Target } from "lucide-react";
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

  const handleScrollToGallery = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const galleryElement = document.getElementById('gallery');
    if (galleryElement) {
        galleryElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };


  const missionCards = [
      { title: 'Innovation', icon: Award, description: 'To foster a culture of innovation and creativity among students, encouraging them to think outside the box.'},
      { title: 'Collaboration', icon: Handshake, description: 'To promote teamwork and collaboration, preparing students for real-world engineering challenges.'},
      { title: 'Excellence', icon: Target, description: 'To strive for excellence in all our endeavors, from projects to workshops, setting high standards for ourselves.'}
  ];

  return (
    <div className="bg-blue-50 text-gray-800 animate-fade-in">
      {/* Background Floral Pattern */}
      <div 
        className="fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')] opacity-50 z-0" 
        style={{backgroundSize: 'auto'}}
      />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:min-h-[80vh] flex items-center justify-center text-center overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-50 via-blue-50/80 to-transparent"/>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <h1 
            className="text-5xl md:text-7xl font-extrabold tracking-tight font-headline animate-slide-in-from-bottom text-blue-900" 
            style={{
                animationDelay: '100ms',
                textShadow: '2px 2px 4px rgba(0, 0, 0, 0.1)'
            }}
          >
            Vinsa Club
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-blue-800/80 animate-slide-in-from-bottom" style={{animationDelay: '200ms'}}>
            The official club of the Department of Electronic and Instrumentation Engineering.
          </p>
           <Button 
            size="lg" 
            className="mt-8 bg-white text-pink-600 hover:bg-pink-50 border border-pink-200/80 shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-in-from-bottom" 
            style={{animationDelay: '300ms'}} 
            onClick={handleScrollToGallery}
          >
            View Our Gallery
           </Button>
        </div>
      </section>

      <div className="container mx-auto py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative z-10">
        {/* About Section */}
        <section id="about" className="mb-16 md:mb-24">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="animate-slide-in-from-bottom" style={{animationDelay: '400ms'}}>
                    <h2 className="text-3xl font-bold font-headline text-pink-600">About Vinsa</h2>
                    <div className="mt-4 text-gray-600 leading-relaxed space-y-3">
                        {isLoading ? (
                            <>
                                <Skeleton className="h-4 w-full bg-blue-200/50" />
                                <Skeleton className="h-4 w-full bg-blue-200/50" />
                                <Skeleton className="h-4 w-5/6 bg-blue-200/50" />
                            </>
                        ) : (
                            <p>
                                {content || 'Vinsa is the dynamic hub for students passionate about electronics and instrumentation. We bridge the gap between academic theory and practical application through hands-on projects, workshops, and industry interactions. Our goal is to create a vibrant community of innovators and problem-solvers.'}
                            </p>
                        )}
                    </div>
                </div>
                <div className="animate-slide-in-from-bottom" style={{animationDelay: '500ms'}}>
                    <div className="relative p-2 bg-white/60 backdrop-blur-sm border-2 border-yellow-300/50 rounded-xl shadow-2xl shadow-yellow-500/20">
                         <Image 
                            src="https://picsum.photos/600/400"
                            width={600}
                            height={400}
                            data-ai-hint="team collaboration"
                            alt="Vinsa Club Members"
                            className="rounded-lg"
                        />
                    </div>
                </div>
            </div>
        </section>

        {/* Mission Section */}
        <section className="mb-16 md:mb-24">
            <h2 className="text-3xl font-bold font-headline text-center text-pink-600 mb-10">Our Mission</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {missionCards.map((card, i) => (
                     <Card 
                        key={card.title} 
                        className="text-center bg-white/80 backdrop-blur-md border-blue-200/50 hover:border-pink-300/80 hover:shadow-xl transition-all duration-300 animate-slide-in-from-bottom" 
                        style={{animationDelay: `${600 + i * 100}ms`}}
                     >
                        <CardHeader>
                            <div className="mx-auto bg-pink-100/50 rounded-full h-16 w-16 flex items-center justify-center border-2 border-pink-200/80 shadow-md">
                                <card.icon className="h-8 w-8 text-pink-600" />
                            </div>
                            <CardTitle className="font-headline mt-4 text-blue-900">{card.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                           <p className="text-gray-600">{card.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>

        {/* Photo Gallery Section */}
        <section id="gallery" className="mb-16 md:mb-24">
            <h2 className="text-3xl font-bold font-headline text-center text-pink-600 mb-10">Glimpses of Vinsa</h2>
             {isLoading ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[...Array(4)].map((_, i) => <Skeleton key={i} className="aspect-square w-full rounded-xl bg-blue-200/50" />)}
                </div>
            ) : images.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((image, index) => (
                        <div key={image.storagePath} className="overflow-hidden rounded-xl group animate-fade-in border-2 p-1 bg-white/60 border-yellow-300/50 hover:border-pink-300/80 transition-all shadow-lg hover:shadow-xl" style={{animationDelay: `${index * 100}ms`}}>
                            <Image
                                src={image.url}
                                alt={`Vinsa Gallery Image ${index + 1}`}
                                width={400}
                                height={400}
                                data-ai-hint="club event"
                                className="aspect-square object-cover w-full h-full rounded-md transform group-hover:scale-105 transition-transform duration-500 ease-in-out"
                            />
                        </div>
                    ))}
                </div>
            ) : (
                <Card className="bg-white/80 backdrop-blur-md border-blue-200/50">
                    <CardContent className="py-12 text-center text-gray-500">
                        No gallery images have been uploaded yet.
                    </CardContent>
                </Card>
            )}
        </section>
      </div>
    </div>
  );
}
