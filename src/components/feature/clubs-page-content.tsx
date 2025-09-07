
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

export function ClubsPageContent() {
    const [content, setContent] = useState('');
    const [images, setImages] = useState<GalleryImage[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        const fetchClubsData = async () => {
            setIsLoading(true);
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
    <div className="text-white bg-[#1a1a1a]">
      {/* Background Gradient */}
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-orange-600 animate-gradient-move" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Hero Section */}
        <section className="min-h-[50vh] flex flex-col items-center justify-center text-center">
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-gradient bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 animate-fade-in font-headline">
              Vinsa Club
            </h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-white/80 animate-fade-in" style={{animationDelay: '200ms'}}>
              The official club of the Department of Electronic and Instrumentation Engineering, where innovation meets excellence.
            </p>
            <Button
              size="lg"
              className="mt-8 bg-white/10 border border-white/20 text-white shadow-[6px_6px_12px_rgba(0,0,0,0.2),-6px_-6px_12px_rgba(255,255,255,0.1)] hover:bg-white/20 transition-all duration-300 neumorphic-outset-dark backdrop-blur-sm animate-fade-in"
              style={{animationDelay: '400ms'}}
              onClick={handleScrollToGallery}
            >
              View Our Gallery
            </Button>
        </section>

        {/* About & Mission Combined Section */}
        <section id="about" className="mt-20 md:mt-32 p-4 sm:p-8 rounded-2xl bg-black/20 backdrop-blur-lg border border-white/10 shadow-2xl animate-slide-in-from-bottom" style={{animationDelay: '500ms'}}>
            <div className="grid lg:grid-cols-5 gap-8 sm:gap-12">
                {/* About Section */}
                <div className="lg:col-span-2">
                    <h2 className="text-3xl lg:text-4xl font-bold font-headline text-white">About Vinsa</h2>
                    <div className="mt-6 text-white/80 leading-relaxed space-y-4">
                       {isLoading ? (
                            <>
                                <Skeleton className="h-4 w-full bg-white/10 rounded" />
                                <Skeleton className="h-4 w-full bg-white/10 rounded" />
                                <Skeleton className="h-4 w-5/6 bg-white/10 rounded" />
                            </>
                        ) : (
                             <p>
                                {content || 'Vinsa is the dynamic hub for students passionate about electronics and instrumentation. We bridge the gap between academic theory and practical application through hands-on projects, workshops, and industry interactions. Our goal is to create a vibrant community of innovators and problem-solvers.'}
                            </p>
                        )}
                    </div>
                </div>

                 {/* Mission Section */}
                <div className="lg:col-span-3">
                    <h2 className="text-3xl lg:text-4xl font-bold font-headline text-center mb-8 text-white">Our Mission</h2>
                    <div className="grid sm:grid-cols-3 gap-6">
                        {missionCards.map((card, i) => (
                             <div
                                key={card.title}
                                className="text-center p-6 rounded-2xl transition-all duration-300 neumorphic-outset-dark"
                             >
                                <div className="mx-auto bg-black/20 rounded-full h-16 w-16 flex items-center justify-center neumorphic-inset-dark">
                                    <card.icon className="h-8 w-8 text-orange-400" />
                                </div>
                                <h3 className="font-headline mt-4 text-white font-bold">{card.title}</h3>
                                <p className="text-sm text-white/70 mt-2">{card.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>


        {/* Photo Gallery Section */}
        <section id="gallery" className="mt-20 md:mt-32">
            <h2 className="text-3xl lg:text-4xl font-bold font-headline text-center mb-12 text-white">Glimpses of Vinsa</h2>
             {isLoading ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[...Array(4)].map((_, i) => <Skeleton key={i} className="aspect-square w-full rounded-2xl bg-white/10" />)}
                </div>
            ) : images.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {images.map((image, index) => (
                        <div
                           key={image.storagePath}
                           className="p-2 rounded-2xl transition-all duration-300 neumorphic-outset-dark hover:shadow-[8px_8px_16px_#111,-8px_-8px_16px_#232323] animate-fade-in"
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
                <div className="p-8 rounded-2xl bg-black/20 backdrop-blur-lg border border-white/10">
                    <p className="py-12 text-center text-white/70">
                        No gallery images have been uploaded yet. Check back soon!
                    </p>
                </div>
            )}
        </section>
      </div>
    </div>
  );
}
