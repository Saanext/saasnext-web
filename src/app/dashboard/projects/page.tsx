import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { projects, services } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";


export default function ProjectsPage() {
  const getServiceName = (serviceId: string) => {
    return services.find(s => s.id === serviceId)?.name || "Unknown Service";
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
        case "Completed": return "bg-green-600 hover:bg-green-700";
        case "In Progress": return "bg-blue-600 hover:bg-blue-700";
        case "On Hold": return "bg-yellow-600 hover:bg-yellow-700";
        case "Cancelled": return "bg-red-600 hover:bg-red-700";
        default: return "bg-muted-foreground";
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">My Projects</CardTitle>
        <CardDescription>A list of all your projects with SaaSNext.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project Name</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>End Date</TableHead>
              <TableHead className="text-right">Budget</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((project) => (
              <TableRow key={project.id}>
                <TableCell className="font-medium">{project.name}</TableCell>
                <TableCell>{getServiceName(project.serviceId)}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className={getStatusBadge(project.status)}>{project.status}</Badge>
                </TableCell>
                <TableCell>{new Date(project.endDate).toLocaleDateString()}</TableCell>
                <TableCell className="text-right">${project.budget.toLocaleString()}</TableCell>
                <TableCell className="text-right">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={`/dashboard/projects/${project.id}`}>
                            View Details <ArrowUpRight className="h-4 w-4 ml-2" />
                        </Link>
                    </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
