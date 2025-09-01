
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
      { title: 'Innovation', icon: Award, description: 'Fostering a culture of innovation and creativity among students, encouraging them to think outside the box.'},
      { title: 'Collaboration', icon: Handshake, description: 'Promoting teamwork and collaboration, preparing students for real-world engineering challenges.'},
      { title: 'Excellence', icon: Target, description: 'Striving for excellence in all our endeavors, from projects to workshops, setting high standards for ourselves.'}
  ];

  return (
    <div className="text-white overflow-x-hidden relative">
       <Image 
            src="https://picsum.photos/1920/1080?random=1"
            alt="Abstract background"
            data-ai-hint="abstract vibrant"
            fill
            className="object-cover object-center fixed top-0 left-0 w-full h-full -z-10 opacity-90"
        />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:min-h-[80vh] flex items-center justify-center text-center overflow-hidden z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <h1 
            className="text-6xl md:text-9xl font-extrabold tracking-tighter font-headline animate-slide-in-from-bottom"
            style={{
                animationDelay: '100ms',
                textShadow: '0 4px 15px rgba(0,0,0,0.3)'
            }}
          >
            Vinsa Club
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-white/90 animate-slide-in-from-bottom" style={{animationDelay: '200ms', textShadow: '0 2px 8px rgba(0,0,0,0.3)'}}>
            The official club of the Department of Electronic and Instrumentation Engineering, where innovation meets excellence.
          </p>
           <Button 
            size="lg" 
            className="mt-8 bg-white/90 text-primary-foreground hover:bg-white shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-in-from-bottom" 
            style={{animationDelay: '300ms'}} 
            onClick={handleScrollToGallery}
          >
            View Our Gallery
           </Button>
        </div>
      </section>

      <div className="container mx-auto py-20 md:py-32 px-4 sm:px-6 lg:px-8 relative z-10">
        {/* About Section */}
        <section id="about" className="mb-20 md:mb-32">
            <div className="grid md:grid-cols-2 gap-16 items-center">
                <div className="animate-slide-in-from-bottom bg-black/20 backdrop-blur-md border border-white/20 p-8 rounded-xl shadow-lg" style={{animationDelay: '400ms'}}>
                    <h2 className="text-3xl lg:text-4xl font-bold font-headline text-white" style={{textShadow: '0 2px 8px rgba(0,0,0,0.3)'}}>About Vinsa</h2>
                    <div className="mt-6 text-white/90 leading-relaxed space-y-4" style={{textShadow: '0 1px 6px rgba(0,0,0,0.3)'}}>
                       {isLoading ? (
                            <>
                                <Skeleton className="h-4 w-full bg-white/20 rounded" />
                                <Skeleton className="h-4 w-full bg-white/20 rounded" />
                                <Skeleton className="h-4 w-5/6 bg-white/20 rounded" />
                            </>
                        ) : (
                             <p>
                                {content || 'Vinsa is the dynamic hub for students passionate about electronics and instrumentation. We bridge the gap between academic theory and practical application through hands-on projects, workshops, and industry interactions. Our goal is to create a vibrant community of innovators and problem-solvers.'}
                            </p>
                        )}
                    </div>
                </div>
                <div className="animate-slide-in-from-bottom" style={{animationDelay: '500ms'}}>
                    <div className="relative p-1 bg-gradient-to-br from-white/60 to-transparent rounded-xl shadow-2xl">
                         <Image 
                            src="https://picsum.photos/600/400?random=2"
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

        {/* Mission Section (Glassmorphism) */}
        <section className="mb-20 md:mb-32">
            <h2 className="text-3xl lg:text-4xl font-bold font-headline text-center mb-12 text-white" style={{textShadow: '0 2px 8px rgba(0,0,0,0.3)'}}>Our Mission</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {missionCards.map((card, i) => (
                     <Card 
                        key={card.title} 
                        className="text-center bg-black/20 backdrop-blur-md border border-white/20 hover:border-white/50 hover:shadow-2xl transition-all duration-300 animate-slide-in-from-bottom" 
                        style={{animationDelay: `${600 + i * 100}ms`}}
                     >
                        <CardHeader>
                            <div className="mx-auto bg-gradient-to-br from-pink-400 to-blue-400 rounded-full h-16 w-16 flex items-center justify-center border-2 border-white/50 shadow-md">
                                <card.icon className="h-8 w-8 text-white" />
                            </div>
                            <CardTitle className="font-headline mt-4 text-white" style={{textShadow: '0 1px 6px rgba(0,0,0,0.3)'}}>{card.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                           <p className="text-white/80" style={{textShadow: '0 1px 6px rgba(0,0,0,0.3)'}}>{card.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>

        {/* Photo Gallery Section */}
        <section id="gallery" className="mb-16 md:mb-24">
            <h2 className="text-3xl lg:text-4xl font-bold font-headline text-center mb-12 text-white" style={{textShadow: '0 2px 8px rgba(0,0,0,0.3)'}}>Glimpses of Vinsa</h2>
             {isLoading ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[...Array(4)].map((_, i) => <Skeleton key={i} className="aspect-square w-full rounded-xl bg-white/20" />)}
                </div>
            ) : images.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((image, index) => (
                        <div 
                           key={image.storagePath} 
                           className="p-2 bg-black/20 backdrop-blur-sm rounded-2xl transition-all duration-300 animate-fade-in shadow-md hover:shadow-xl hover:scale-105" 
                           style={{animationDelay: `${index * 100}ms`}}
                        >
                            <Image
                                src={image.url}
                                alt={`Vinsa Gallery Image ${index + 1}`}
                                width={400}
                                height={400}
                                data-ai-hint="club event"
                                className="aspect-square object-cover w-full h-full rounded-xl"
                            />
                        </div>
                    ))}
                </div>
            ) : (
                <Card className="bg-black/20 backdrop-blur-md border border-white/20">
                    <CardContent className="py-12 text-center text-white/80" style={{textShadow: '0 1px 6px rgba(0,0,0,0.3)'}}>
                        No gallery images have been uploaded yet.
                    </CardContent>
                </Card>
            )}
        </section>
      </div>
    </div>
  );

  