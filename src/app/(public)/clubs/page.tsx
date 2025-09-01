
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
    <div className="bg-gray-900 text-white overflow-x-hidden">
        {/* Animated 3D Background */}
        <div className="fixed inset-0 z-0 opacity-50">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900/80 to-purple-900/80 animate-gradient-move" />
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
            <div className="absolute top-1/2 right-1/3 w-80 h-80 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob animation-delay-2000" />
        </div>

      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:min-h-[80vh] flex items-center justify-center text-center overflow-hidden z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <h1 
            className="text-5xl md:text-7xl font-extrabold tracking-tight font-headline animate-slide-in-from-bottom" 
            style={{
                animationDelay: '100ms',
                textShadow: '0 0 10px rgba(255,255,255,0.2), 0 0 20px rgba(128,0,255,0.3)'
            }}
          >
            Vinsa Club
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-300/80 animate-slide-in-from-bottom" style={{animationDelay: '200ms'}}>
            The official club of the Department of Electronic and Instrumentation Engineering.
          </p>
           <Button 
            size="lg" 
            className="mt-8 bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 shadow-lg shadow-purple-500/10 hover:shadow-xl transition-all duration-300 animate-slide-in-from-bottom" 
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
                    <h2 className="text-3xl font-bold font-headline text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">About Vinsa</h2>
                    <div className="mt-4 text-gray-300 leading-relaxed space-y-4">
                       {isLoading ? (
                            <>
                                <Skeleton className="h-4 w-full bg-white/10" />
                                <Skeleton className="h-4 w-full bg-white/10" />
                                <Skeleton className="h-4 w-5/6 bg-white/10" />
                            </>
                        ) : (
                            <p>
                                {content || 'Vinsa is the dynamic hub for students passionate about electronics and instrumentation. We bridge the gap between academic theory and practical application through hands-on projects, workshops, and industry interactions. Our goal is to create a vibrant community of innovators and problem-solvers.'}
                            </p>
                        )}
                    </div>
                </div>
                <div className="animate-slide-in-from-bottom" style={{animationDelay: '500ms'}}>
                    <div className="relative p-1 bg-white/10 backdrop-blur-sm rounded-xl shadow-2xl shadow-blue-500/20">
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
            <h2 className="text-3xl font-bold font-headline text-center mb-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Our Mission</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {missionCards.map((card, i) => (
                     <Card 
                        key={card.title} 
                        className="text-center bg-white/5 backdrop-blur-md border border-white/10 hover:border-blue-400/80 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 animate-slide-in-from-bottom" 
                        style={{animationDelay: `${600 + i * 100}ms`}}
                     >
                        <CardHeader>
                            <div className="mx-auto bg-blue-500/10 rounded-full h-16 w-16 flex items-center justify-center border-2 border-blue-400/30 shadow-md">
                                <card.icon className="h-8 w-8 text-blue-300" />
                            </div>
                            <CardTitle className="font-headline mt-4 text-white">{card.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                           <p className="text-gray-400">{card.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>

        {/* Photo Gallery Section */}
        <section id="gallery" className="mb-16 md:mb-24">
            <h2 className="text-3xl font-bold font-headline text-center mb-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Glimpses of Vinsa</h2>
             {isLoading ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[...Array(4)].map((_, i) => <Skeleton key={i} className="aspect-square w-full rounded-xl bg-white/10" />)}
                </div>
            ) : images.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((image, index) => (
                        <div key={image.storagePath} className="overflow-hidden rounded-xl group animate-fade-in border-2 p-1 bg-white/5 border-white/10 hover:border-purple-400/80 transition-all shadow-lg hover:shadow-purple-500/20" style={{animationDelay: `${index * 100}ms`}}>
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
                <Card className="bg-white/5 backdrop-blur-md border border-white/10">
                    <CardContent className="py-12 text-center text-gray-400">
                        No gallery images have been uploaded yet.
                    </CardContent>
                </Card>
            )}
        </section>
      </div>
    </div>
  );
}
