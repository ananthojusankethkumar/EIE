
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
    <div className="bg-gray-900 text-white animate-fade-in">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:min-h-[80vh] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-gray-900 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"/>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"/>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 
            className="text-5xl md:text-7xl font-extrabold tracking-tight font-headline animate-slide-in-from-bottom" 
            style={{
                animationDelay: '100ms',
                textShadow: '0 0 10px rgba(79, 70, 229, 0.8), 0 0 20px rgba(79, 70, 229, 0.6)'
            }}
          >
            Vinsa Club
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-300 animate-slide-in-from-bottom" style={{animationDelay: '200ms'}}>
            The official club of the Department of Electronic and Instrumentation Engineering.
          </p>
           <Button 
            size="lg" 
            className="mt-8 bg-indigo-600 text-white hover:bg-indigo-500 transition-all duration-300 shadow-[0_0_15px_rgba(79,70,229,0.8)] hover:shadow-[0_0_25px_rgba(79,70,229,1)] animate-slide-in-from-bottom" 
            style={{animationDelay: '300ms'}} 
            onClick={handleScrollToGallery}
          >
            View Our Gallery
           </Button>
        </div>
      </section>

      <div className="container mx-auto py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        {/* About Section */}
        <section id="about" className="mb-16 md:mb-24">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="animate-slide-in-from-bottom" style={{animationDelay: '400ms'}}>
                    <h2 className="text-3xl font-bold font-headline text-indigo-400" style={{textShadow: '0 0 8px rgba(99, 102, 241, 0.5)'}}>About Vinsa</h2>
                    <div className="mt-4 text-gray-300 leading-relaxed space-y-3">
                        {isLoading ? (
                            <>
                                <Skeleton className="h-4 w-full bg-gray-700" />
                                <Skeleton className="h-4 w-full bg-gray-700" />
                                <Skeleton className="h-4 w-5/6 bg-gray-700" />
                            </>
                        ) : (
                            <p>
                                {content || 'Vinsa is the dynamic hub for students passionate about electronics and instrumentation. We bridge the gap between academic theory and practical application through hands-on projects, workshops, and industry interactions. Our goal is to create a vibrant community of innovators and problem-solvers.'}
                            </p>
                        )}
                    </div>
                </div>
                <div className="animate-slide-in-from-bottom" style={{animationDelay: '500ms'}}>
                    <div className="relative p-1 border-2 border-fuchsia-500/50 rounded-xl shadow-2xl shadow-fuchsia-500/20">
                         <Image 
                            src="https://picsum.photos/600/400"
                            width={600}
                            height={400}
                            data-ai-hint="team collaboration"
                            alt="Vinsa Club Members"
                            className="rounded-lg"
                        />
                        <div className="absolute -top-2 -left-2 w-1/3 h-1/3 border-t-2 border-l-2 border-fuchsia-500 rounded-tl-xl animate-pulse"/>
                        <div className="absolute -bottom-2 -right-2 w-1/3 h-1/3 border-b-2 border-r-2 border-fuchsia-500 rounded-br-xl animate-pulse"/>
                    </div>
                </div>
            </div>
        </section>

        {/* Mission Section */}
        <section className="mb-16 md:mb-24">
            <h2 className="text-3xl font-bold font-headline text-center text-indigo-400 mb-10" style={{textShadow: '0 0 8px rgba(99, 102, 241, 0.5)'}}>Our Mission</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {missionCards.map((card, i) => (
                     <Card 
                        key={card.title} 
                        className="text-center bg-gray-800/50 border-indigo-500/30 hover:border-indigo-500/80 hover:shadow-[0_0_20px_rgba(99,102,241,0.5)] transition-all duration-300 animate-slide-in-from-bottom" 
                        style={{animationDelay: `${600 + i * 100}ms`}}
                     >
                        <CardHeader>
                            <div className="mx-auto bg-indigo-900/50 rounded-full h-16 w-16 flex items-center justify-center border-2 border-indigo-600 shadow-[0_0_15px_rgba(99,102,241,0.6)]">
                                <card.icon className="h-8 w-8 text-indigo-400" />
                            </div>
                            <CardTitle className="font-headline mt-4 text-gray-100">{card.title}</CardTitle>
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
            <h2 className="text-3xl font-bold font-headline text-center text-indigo-400 mb-10" style={{textShadow: '0 0 8px rgba(99, 102, 241, 0.5)'}}>Glimpses of Vinsa</h2>
             {isLoading ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[...Array(4)].map((_, i) => <Skeleton key={i} className="aspect-square w-full rounded-xl bg-gray-700" />)}
                </div>
            ) : images.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((image, index) => (
                        <div key={image.storagePath} className="overflow-hidden rounded-xl group animate-fade-in border-2 border-transparent hover:border-fuchsia-500/80 transition-all" style={{animationDelay: `${index * 100}ms`}}>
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
                <Card className="bg-gray-800/50 border-gray-700">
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
