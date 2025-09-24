import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectTimeline } from "@/components/project-timeline";
import { projects, services, clients } from "@/lib/data";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, DollarSign, Tag } from "lucide-react";
import Link from 'next/link';

export default function ProjectDetailsPage({ params }: { params: { id: string } }) {
  const project = projects.find(p => p.id === params.id);

  if (!project) {
    notFound();
  }

  const client = clients.find(c => c.id === project.clientId);
  const service = services.find(s => s.id === project.serviceId);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
            <Link href="/dashboard/projects">
                <ArrowLeft className="h-4 w-4" />
            </Link>
        </Button>
        <h1 className="font-headline text-3xl font-bold">{project.name}</h1>
        <Badge variant="outline" className="text-sm">{project.status}</Badge>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
           <Card>
            <CardHeader>
              <CardTitle className="font-headline">Project Timeline</CardTitle>
              <CardDescription>Follow the progress of your project from start to finish.</CardDescription>
            </CardHeader>
            <CardContent>
              <ProjectTimeline updates={project.updates} />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Project Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-center">
                <DollarSign className="h-4 w-4 mr-2 text-muted-foreground" />
                <span>Budget: <strong>${project.budget.toLocaleString()}</strong></span>
              </div>
              <div className="flex items-center">
                <Tag className="h-4 w-4 mr-2 text-muted-foreground" />
                <span>Service: <strong>{service?.name}</strong></span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                <span>Start Date: <strong>{new Date(project.startDate).toLocaleDateString()}</strong></span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                <span>End Date: <strong>{new Date(project.endDate).toLocaleDateString()}</strong></span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
