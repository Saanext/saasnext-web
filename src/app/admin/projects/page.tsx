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
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { projects, clients, services } from "@/lib/data";

export default function AdminProjectsPage() {
    const getClientName = (clientId: string) => clients.find(c => c.id === clientId)?.name || "N/A";
    const getServiceName = (serviceId: string) => services.find(s => s.id === serviceId)?.name || "N/A";
    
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
        <CardTitle className="font-headline">Project Management</CardTitle>
        <CardDescription>View and manage all projects.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Budget</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map(project => (
              <TableRow key={project.id}>
                <TableCell className="font-medium">{project.name}</TableCell>
                <TableCell>{getClientName(project.clientId)}</TableCell>
                <TableCell>{getServiceName(project.serviceId)}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className={getStatusBadge(project.status)}>{project.status}</Badge>
                </TableCell>
                <TableCell className="text-right">${project.budget.toLocaleString()}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Update Status</DropdownMenuItem>
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
