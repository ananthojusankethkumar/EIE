
import { Button } from "@/components/ui/button";
import { EIELogo } from "@/components/icons";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookUser, CalendarCheck, Lightbulb, Medal, Newspaper, Rss, Star, Users, Briefcase, Phone, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "/faculty", label: "Faculty" },
  { href: "/research", label: "Research" },
  { href: "/clubs", label: "Clubs" },
  { href: "/achievements", label: "Achievements" },
  { href: "/placements", label: "Placements" },
  { href: "/events", label: "Events" },
  { href: "/newsletters", label: "Newsletters" },
  { href: "/contact", label: "Contact" },
];

const featureCards = [
  { title: "Our Faculty", description: "Meet our dedicated and experienced professors and staff.", href: "/faculty", icon: Users },
  { title: "Student Achievements", description: "Celebrating the outstanding accomplishments of our students.", href: "/achievements", icon: Star },
  { title: "Placements", description: "Explore the successful career paths of our graduates.", href: "/placements", icon: Briefcase },
  { title: "Latest Events", description: "Stay updated with our department's workshops, seminars, and activities.", href: "/events", icon: CalendarCheck },
  { title: "Research & Innovation", description: "Discover the cutting-edge research shaping the future.", href: "/research", icon: Lightbulb },
  { title: "Newsletters", description: "Read our latest newsletters and official documents.", href: "/newsletters", icon: Newspaper },
  { title: "Student Clubs", description: "Get involved with our vibrant student-led clubs and organizations.", href: "/clubs", icon: Rss },
  { title: "Contact Us", description: "Get in touch with the department for inquiries.", href: "/contact", icon: Phone },
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <header className="px-4 lg:px-6 h-16 flex items-center bg-background/95 backdrop-blur-sm sticky top-0 z-50 border-b">
        <Link href="#" className="flex items-center justify-center gap-2" prefetch={false}>
          <EIELogo className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg font-headline">EIE Department</span>
        </Link>
        <nav className="ml-auto hidden lg:flex gap-4 sm:gap-6">
          {navLinks.map(link => (
             <Link key={link.href} href={link.href} className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
              {link.label}
            </Link>
          ))}
        </nav>
         <div className="ml-auto flex items-center gap-4 lg:hidden">
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="outline" size="icon">
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Open navigation menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left">
                    <SheetHeader>
                        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                    </SheetHeader>
                    <div className="grid gap-4 py-6">
                        <Link href="#" className="flex items-center gap-2" prefetch={false}>
                            <EIELogo className="h-6 w-6 text-primary" />
                            <span className="font-bold text-lg font-headline">EIE Department</span>
                        </Link>
                        <nav className="grid gap-2">
                           {navLinks.map((link) => (
                                <Link
                                key={link.href}
                                href={link.href}
                                className="text-lg font-medium hover:underline underline-offset-4"
                                prefetch={false}
                                >
                                {link.label}
                                </Link>
                            ))}
                        </nav>
                        <Button asChild>
                            <Link href="/login">Admin Login</Link>
                        </Button>
                    </div>
                </SheetContent>
            </Sheet>
        </div>
        <div className="hidden lg:flex ml-4">
             <Button asChild>
                <Link href="/login">Admin Login <ArrowRight className="ml-2 h-4 w-4"/></Link>
            </Button>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-primary/10">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-4">
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Department of Electronic and Instrumentation Engineering
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Welcome to the forefront of innovation. Our department is dedicated to excellence in education, research, and shaping the future of technology.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                     <Link
                      href="#about"
                      prefetch={false}
                    >
                      Learn More
                    </Link>
                  </Button>
                </div>
              </div>
              <Image
                src="https://picsum.photos/600/400"
                width="600"
                height="400"
                alt="Hero"
                data-ai-hint="engineering technology"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>

        <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">About Us</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Our Vision & Mission</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our vision is to be a center of excellence in Electronic and Instrumentation Engineering, providing high-quality education and fostering research and development. We are committed to producing competent engineers who can meet the challenges of the industry and contribute to society.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
              <Image
                src="https://picsum.photos/600/400"
                width="600"
                height="400"
                alt="About"
                data-ai-hint="university campus"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full"
              />
              <div className="flex flex-col justify-center space-y-4">
                <ul className="grid gap-6">
                  <li>
                    <div className="grid gap-1">
                      <h3 className="text-xl font-bold font-headline">State-of-the-Art Labs</h3>
                      <p className="text-muted-foreground">
                        Equipped with the latest technology to provide hands-on experience.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="grid gap-1">
                      <h3 className="text-xl font-bold font-headline">Experienced Faculty</h3>
                      <p className="text-muted-foreground">
                        Learn from knowledgeable and passionate educators and researchers.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="grid gap-1">
                      <h3 className="text-xl font-bold font-headline">Industry Connections</h3>
                      <p className="text-muted-foreground">
                        Strong ties with leading companies for internships and placements.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-primary/10">
           <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Explore Our Department</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Dive deeper into what makes our department a place of excellence and opportunity.
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {featureCards.map((card) => (
                    <Link href={card.href} key={card.title}>
                        <div className="group h-full rounded-lg border bg-card text-card-foreground shadow-sm hover:bg-card/80 hover:border-primary/50 transition-all p-6 flex flex-col items-start gap-4">
                            <card.icon className="h-8 w-8 text-primary" />
                            <h3 className="text-lg font-bold font-headline">{card.title}</h3>
                            <p className="text-sm text-muted-foreground">{card.description}</p>
                            <div className="mt-auto flex items-center text-sm font-medium text-primary group-hover:underline">
                                Learn More <ArrowRight className="ml-1 h-4 w-4" />
                            </div>
                        </div>
                    </Link>
                  ))}
                </div>
            </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 EIE Department. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
