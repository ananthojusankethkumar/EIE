
'use client';

import { Button } from "@/components/ui/button";
import { Award, Handshake, Target } from "lucide-react";
import Image from "next/image";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

// IMPORTANT: Create a folder at `public/vinsa-gallery/`
// and place images with these exact names inside it.
// To add or change images, edit this list and update the files in the folder.
const galleryImages = [
    '1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', 
    '6.jpg', '7.jpg', '8.jpg', '9.jpg', '10.jpg', 
    '11.jpg', '12.jpg', '13.jpg', '14.jpg', '15.jpg', 
    '16.jpg', '17.jpg', '18.jpg', '19.jpg', '20.jpg',
    '21.jpg', '22.jpg', '23.jpg', '24.jpg', '25.jpg',
    '26.jpg', '27.jpg', '28.jpg', '29.jpg', '30.jpg',
    '31.jpg', '32.jpg', '33.jpg', '34.jpg', '35.jpg',
    '36.jpg', '37.jpg', '38.jpg'
];

const glimpseImages = ['16.jpg', '19.jpg', '18.jpg', '17.jpg'];


export function ClubsPageContent() {
  const missionCards = [
      { title: 'Innovation', icon: Award, description: 'Fostering a culture of innovation and creativity among students, encouraging them to think outside the box.'},
      { title: 'Collaboration', icon: Handshake, description: 'Promoting teamwork and collaboration, preparing students for real-world engineering challenges.'},
      { title: 'Excellence', icon: Target, description: 'Striving for excellence in all our endeavors, from projects to workshops, setting high standards for ourselves.'}
  ];

  const aboutContent = 'Vinsa is the dynamic hub for students passionate about electronics and instrumentation. We bridge the gap between academic theory and practical application through hands-on projects, workshops, and industry interactions. Our goal is to create a vibrant community of innovators and problem-solvers.';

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
             <Dialog>
                <DialogTrigger asChild>
                     <Button
                        size="lg"
                        className="mt-8 bg-white/10 border border-white/20 text-white shadow-[6px_6px_12px_rgba(0,0,0,0.2),-6px_-6px_12px_rgba(255,255,255,0.1)] hover:bg-white/20 transition-all duration-300 neumorphic-outset-dark backdrop-blur-sm animate-fade-in"
                        style={{animationDelay: '400ms'}}
                    >
                        View Our Gallery
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl bg-black/50 backdrop-blur-lg border-white/20 text-white">
                    <DialogHeader>
                        <DialogTitle className="text-white font-headline text-2xl">Vinsa Gallery</DialogTitle>
                    </DialogHeader>
                     {galleryImages.length > 0 ? (
                        <Carousel className="w-full">
                            <CarouselContent>
                            {galleryImages.map((image, index) => (
                                <CarouselItem key={index}>
                                <div className="p-1">
                                     <Image
                                        src={`/vinsa-gallery/${image}`}
                                        alt={`Vinsa Gallery Image ${index + 1}`}
                                        width={1200}
                                        height={800}
                                        data-ai-hint="club event"
                                        className="aspect-video object-contain w-full h-full rounded-xl"
                                    />
                                </div>
                                </CarouselItem>
                            ))}
                            </CarouselContent>
                            <CarouselPrevious className="text-white border-white/50 hover:bg-white/20 hover:text-white" />
                            <CarouselNext className="text-white border-white/50 hover:bg-white/20 hover:text-white" />
                        </Carousel>
                     ) : (
                        <div className="py-12 text-center text-white/70">
                            No gallery images have been added yet. Add images to the `public/vinsa-gallery` folder.
                        </div>
                     )}
                </DialogContent>
            </Dialog>
        </section>

        {/* About & Mission Combined Section */}
        <section id="about" className="mt-20 md:mt-32 p-4 sm:p-8 rounded-2xl bg-black/20 backdrop-blur-lg border border-white/10 shadow-2xl animate-slide-in-from-bottom" style={{animationDelay: '500ms'}}>
            <div className="grid lg:grid-cols-5 gap-8 sm:gap-12">
                {/* About Section */}
                <div className="lg:col-span-2">
                    <h2 className="text-3xl lg:text-4xl font-bold font-headline text-white">About Vinsa</h2>
                    <div className="mt-6 text-white/80 leading-relaxed space-y-4">
                        <p>{aboutContent}</p>
                    </div>
                </div>

                 {/* Mission Section */}
                <div className="lg:col-span-3">
                    <h2 className="text-3xl lg:text-4xl font-bold font-headline text-center mb-8 text-white">Our Mission</h2>
                    <div className="grid sm:grid-cols-3 gap-6">
                        {missionCards.map((card) => (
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

        {/* Glimpses Section */}
        <section id="glimpses" className="mt-20 md:mt-32 animate-slide-in-from-bottom" style={{animationDelay: '600ms'}}>
          <h2 className="text-3xl lg:text-4xl font-bold font-headline text-center text-white mb-8">Glimpses of Vinsa</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {glimpseImages.map((image, index) => (
              <div key={index} className="overflow-hidden rounded-2xl bg-black/20 border border-white/10 shadow-lg neumorphic-outset-dark">
                <Image
                  src={`/vinsa-gallery/${image}`}
                  alt={`Vinsa Glimpse ${index + 1}`}
                  width={400}
                  height={400}
                  data-ai-hint="club event"
                  className="aspect-square object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
