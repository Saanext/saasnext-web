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
import { PlusCircle } from "lucide-react";
import { invoices, projects, clients } from "@/lib/data";

export default function AdminInvoicesPage() {
    const getClientName = (clientId: string) => clients.find(c => c.id === clientId)?.name || "N/A";
    const getProjectName = (projectId: string) => projects.find(p => p.id === projectId)?.name || "N/A";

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
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
            <CardTitle className="font-headline">Invoice Management</CardTitle>
            <CardDescription>View, create, and manage all invoices.</CardDescription>
        </div>
        <Button asChild size="sm" className="ml-auto gap-1 bg-accent hover:bg-accent/90">
          <Link href="/admin/invoices/new">
            <PlusCircle className="h-4 w-4" />
            Create Invoice
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice ID</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium">{invoice.id.toUpperCase()}</TableCell>
                <TableCell>{getClientName(invoice.clientId)}</TableCell>
                <TableCell>{getProjectName(invoice.projectId)}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className={getStatusBadge(invoice.status)}>{invoice.status}</Badge>
                </TableCell>
                <TableCell>{new Date(invoice.dueDate).toLocaleDateString()}</TableCell>
                <TableCell className="text-right">${invoice.total.toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
