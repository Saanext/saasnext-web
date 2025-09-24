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
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { invoices, projects } from "@/lib/data";

export default function InvoicesPage() {

    const getProjectName = (projectId: string) => {
        return projects.find(p => p.id === projectId)?.name || "Unknown Project";
    }

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "Paid": return "bg-green-600 hover:bg-green-700";
            case "Pending": return "bg-yellow-600 hover:bg-yellow-700";
            case "Overdue": return "bg-red-600 hover:bg-red-700";
            default: return "bg-muted-foreground";
        }
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">My Invoices</CardTitle>
        <CardDescription>A list of all your invoices from SaaSNext.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice ID</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium">{invoice.id.toUpperCase()}</TableCell>
                <TableCell>{getProjectName(invoice.projectId)}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className={getStatusBadge(invoice.status)}>{invoice.status}</Badge>
                </TableCell>
                <TableCell>{new Date(invoice.dueDate).toLocaleDateString()}</TableCell>
                <TableCell className="text-right">${invoice.total.toLocaleString()}</TableCell>
                <TableCell className="text-right">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={`/dashboard/invoices/${invoice.id}`}>
                            View & Print <ArrowUpRight className="h-4 w-4 ml-2" />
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
