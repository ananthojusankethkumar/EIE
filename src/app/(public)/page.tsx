

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Lightbulb, Briefcase, Phone, Rss, Star, Users, BrainCircuit, Building, Award, CheckCircle, GraduationCap, FlaskConical, Medal, FileText, TrendingUp, BarChart } from "lucide-react";
import { PlacementChart } from "@/components/feature/placement-chart";

const featureCards = [
  { title: "Our Faculty", description: "Meet our dedicated and experienced professors and staff.", href: "/faculty", icon: Users },
  { title: "Student Achievements", description: "Celebrating the outstanding accomplishments of our students.", href: "/achievements", icon: Star },
  { title: "Placements", description: "Explore the successful career paths of our graduates.", href: "/placements", icon: Briefcase },
  { title: "Latest Events", description: "Stay updated with our department's workshops, seminars, and activities.", href: "/events", icon: CalendarCheck },
  { title: "Research & Innovation", description: "Discover the cutting-edge research shaping the future.", href: "/research", icon: Lightbulb },
  { title: "Newsletters", description: "Read our latest newsletters and official documents.", href: "/newsletters", icon: Rss },
  { title: "Vinsa Club", description: "Get involved with our vibrant student-led club and organization.", href: "/clubs", icon: Users },
  { title: "Contact Us", description: "Get in touch with the department for inquiries.", href: "/contact", icon: Phone },
];

const careerSections = [
    {
        title: "Automation & Core Industries",
        icon: Building,
        content: [
            { category: "Automation", items: "PLC, SCADA, DCS, Robotics" },
            { category: "Core Sector", items: "Process and Manufacturing, Oil & Gas, Chemical, Pharmaceutical, Power Plants, Steel Plants, Paper Industry, Sensor Technology, Cement Industry" },
        ]
    },
    {
        title: "Electronics & Chip Design",
        icon: BrainCircuit,
        content: [
            { category: "Key Areas", items: "Chip Designing, Embedded Systems, VLSI, PCB Design, Networking" }
        ]
    },
    {
        title: "Government & PSU Opportunities",
        icon: Award,
        content: [
            { category: "Organizations", items: "ONGC, SAIL, IOCL, BPCL, HPCL, NTPC, BHEL, ISRO, ECIL, HAL, DRDO, BEL, NPCIL, GAIL" },
        ]
    }
];

const departmentHighlights = [
  { icon: CheckCircle, text: 'Approved by AICTE New Delhi, Affiliated to JNTUH' },
  { icon: TrendingUp, text: '91.3% placements in 2021-22 A.Y with Highest Package of Rs: 10 Lakhs/Annum' },
  { icon: Users, text: 'Faculty members from premier Institutions' },
  { icon: GraduationCap, text: 'All India GATE Ranks' },
  { icon: FileText, text: 'No of Patents: 03' },
  { icon: Medal, text: 'University Gold Medal from JNTUH Hyderabad' },
  { icon: Users, text: 'ISOI Hyderabad Chapter' },
  { icon: FlaskConical, text: 'Well established Academic & Research Laboratories' },
];

export default function HomePage() {
  return (
    <>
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
                src="https://picsum.photos/seed/1/600/400"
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
                src="https://picsum.photos/seed/2/600/400"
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

        <section id="highlights" className="w-full py-12 md:py-24 lg:py-32 bg-primary/10">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Department Preface</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Department Highlights</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  A glimpse into the key achievements and milestones of the Electronic and Instrumentation Engineering department.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl gap-8 py-12 sm:grid-cols-2 lg:grid-cols-3">
              {departmentHighlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-4">
                  <highlight.icon className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-base text-foreground">{highlight.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="career-opportunities" className="w-full py-12 md:py-24 lg:py-32 bg-background">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Career Scope</div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Career Opportunities</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                           Our curriculum is designed to open doors to a vast range of career paths in both the public and private sectors, from core engineering roles to cutting-edge technology development.
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid max-w-5xl gap-8 py-12 lg:grid-cols-3">
                    {careerSections.map((section) => (
                         <div key={section.title} className="rounded-lg border bg-card text-card-foreground shadow-sm p-6 flex flex-col items-start gap-4">
                            <section.icon className="h-10 w-10 text-primary" />
                            <h3 className="text-xl font-bold font-headline">{section.title}</h3>
                            <div className="space-y-2 text-left">
                                {section.content.map((item) => (
                                    <div key={item.category}>
                                        <p className="font-semibold">{item.category}:</p>
                                        <p className="text-sm text-muted-foreground">{item.items}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="text-center">
                    <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6 max-w-md mx-auto">
                        <h3 className="text-xl font-bold font-headline">Professional Memberships</h3>
                         <p className="text-muted-foreground mt-2">Our department is a proud member of the <span className="font-semibold text-primary">ISOI - Instrument Society of India</span>, connecting our students with a nationwide network of professionals.</p>
                    </div>
                </div>
            </div>
        </section>

        <section id="placements" className="w-full py-12 md:py-24 lg:py-32 bg-primary/10">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Placements</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Placement Statistics</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We are proud of our students' success. Here is a look at our placement percentages over the past few years.
                </p>
              </div>
            </div>
            <div className="mx-auto max-w-4xl py-12">
                <PlacementChart />
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-background">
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
    </>
  );
}
