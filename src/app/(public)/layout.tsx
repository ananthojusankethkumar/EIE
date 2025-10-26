
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/faculty", label: "Faculty" },
  { href: "/research", label: "Research" },
  { href: "/clubs", label: "Vinsa" },
  { href: "/achievements", label: "Achievements" },
  { href: "/placements", label: "Placements" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <header className="px-4 lg:px-6 h-16 flex items-center justify-between bg-background/95 backdrop-blur-sm sticky top-0 z-50 border-b">
        <div className="flex items-center gap-4">
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="outline" size="icon">
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Open navigation menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="flex flex-col">
                    <SheetHeader>
                        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                    </SheetHeader>
                    <div className="flex items-center gap-2 border-b pb-4">
                        <Link href="/" className="flex items-center gap-2" prefetch={false}>
                            <Image src="/vinsa-gallery/40.jpeg" alt="EIE Department Logo" width={32} height={32} className="rounded-full" />
                            <span className="font-bold text-lg font-headline">EIE Department</span>
                        </Link>
                    </div>
                    <ScrollArea className="flex-1 py-4">
                        <nav className="grid gap-2">
                           {navLinks.map((link) => (
                                <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "text-lg font-medium rounded-md transition-all duration-300 px-3 py-1",
                                    link.href === "/clubs" 
                                      ? "font-bold bg-gradient-to-r from-purple-600 to-cyan-500 bg-clip-text text-transparent"
                                      : "hover:underline underline-offset-4"
                                )}
                                prefetch={false}
                                >
                                {link.label}
                                </Link>
                            ))}
                        </nav>
                    </ScrollArea>
                    <div className="mt-auto border-t pt-4">
                      <Button asChild className="w-full">
                          <Link href="/login">Admin Login <ArrowRight className="ml-2 h-4 w-4"/></Link>
                      </Button>
                    </div>
                </SheetContent>
            </Sheet>
            <Link href="/" className="flex items-center justify-center gap-2" prefetch={false}>
                <Image src="/vinsa-gallery/40.jpeg" alt="EIE Department Logo" width={32} height={32} className="rounded-full" />
                <span className="font-bold text-lg font-headline">EIE Department</span>
            </Link>
        </div>
        <div className="hidden md:flex items-center gap-2">
            <span className="font-semibold text-sm text-muted-foreground">Vignan Institute of Technology and Science</span>
        </div>
      </header>
      <main className="flex-1">{children}</main>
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
