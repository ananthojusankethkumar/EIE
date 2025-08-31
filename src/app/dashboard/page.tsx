import Link from "next/link";
import {
  Briefcase,
  Calendar,
  FileText,
  Group,
  Users,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageHeader } from "@/components/feature/page-header";

const modules = [
  {
    title: "Faculty Management",
    description: "Add, edit, or remove faculty profiles.",
    icon: Users,
    href: "/dashboard/faculty",
  },
  {
    title: "Events & Announcements",
    description: "Post and manage department events.",
    icon: Calendar,
    href: "/dashboard/events",
  },
  {
    title: "Placements & Achievements",
    description: "Showcase student placements and achievements.",
    icon: Briefcase,
    href: "/dashboard/placements-achievements",
  },
  {
    title: "Newsletters & Documents",
    description: "Upload and manage official documents.",
    icon: FileText,
    href: "/dashboard/documents",
  },
  {
    title: "Clubs & Interactions",
    description: "Update club activities and interactions.",
    icon: Group,
    href: "/dashboard/clubs",
  },
];

export default function DashboardPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader title="Dashboard" description="Manage your website content from one place." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {modules.map((module, index) => (
          <Link key={module.href} href={module.href}>
            <Card className="hover:bg-card/80 hover:border-primary/50 transition-colors h-full animate-slide-in-from-bottom" style={{animationDelay: `${index * 100}ms`}}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-medium font-headline">
                  {module.title}
                </CardTitle>
                <module.icon className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {module.description}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
