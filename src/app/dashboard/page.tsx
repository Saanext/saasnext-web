import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  CircleUser,
  CreditCard,
  DollarSign,
  Menu,
  Package2,
  Search,
  Users,
  FileText,
  Package
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { projects, invoices, clients } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";

export default async function Dashboard() {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    const client = clients.find(c => c.email === user?.email);
    const clientProjects = client ? projects.filter(p => p.clientId === client.id) : [];
    const clientInvoices = client ? invoices.filter(i => i.clientId === client.id) : [];
    const totalBudget = clientProjects.reduce((acc, p) => acc + p.budget, 0);

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Budget
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalBudget.toLocaleString()}.00</div>
            <p className="text-xs text-muted-foreground">
              Total budget across all projects
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Projects
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clientProjects.filter(p => p.status === "In Progress").length}</div>
            <p className="text-xs text-muted-foreground">
              Projects currently in development
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Invoices</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clientInvoices.filter(inv => inv.status === 'Pending').length}</div>
            <p className="text-xs text-muted-foreground">
              Awaiting payment
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Completed Projects
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clientProjects.filter(p => p.status === "Completed").length}</div>
            <p className="text-xs text-muted-foreground">
              Successfully delivered projects
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle className="font-headline">Recent Projects</CardTitle>
              <CardDescription>
                An overview of your recent projects.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1 bg-accent hover:bg-accent/90">
              <Link href="/dashboard/projects">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Budget</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clientProjects.map(project => (
                    <TableRow key={project.id}>
                        <TableCell>
                            <div className="font-medium">{project.name}</div>
                        </TableCell>
                         <TableCell>
                            <Badge variant={project.status === 'Completed' ? 'default' : 'secondary'} className={project.status === 'Completed' ? 'bg-green-700/80' : ''}>{project.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">${project.budget.toLocaleString()}</TableCell>
                    </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Recent Updates</CardTitle>
            <CardDescription>Latest updates on your active projects.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            {projects.flatMap(p => p.updates.slice(0, 1).map(u => ({...u, projectName: p.name}))).slice(0, 4).map((update, index) => (
                 <div className="flex items-center gap-4" key={index}>
                    <div className="grid gap-1">
                        <p className="text-sm font-medium leading-none">
                        {update.projectName}
                        </p>
                        <p className="text-sm text-muted-foreground">
                        {update.update}
                        </p>
                    </div>
                    <div className="ml-auto text-sm text-muted-foreground">{new Date(update.timestamp).toLocaleDateString()}</div>
                </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
