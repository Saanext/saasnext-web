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
import { serviceRequests } from "@/lib/data";
import { Check, X } from "lucide-react";

export default function AdminRequestsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Service Requests</CardTitle>
        <CardDescription>Review and approve new client project requests.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Client</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Details</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Budget</TableHead>
              <TableHead className="text-center">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {serviceRequests.map(request => (
              <TableRow key={request.id}>
                <TableCell className="font-medium">{request.clientName}</TableCell>
                <TableCell>{request.service}</TableCell>
                <TableCell className="max-w-xs truncate">{request.details}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{request.status}</Badge>
                </TableCell>
                <TableCell className="text-right">${request.budget.toLocaleString()}</TableCell>
                <TableCell className="text-center">
                    <div className="flex justify-center gap-2">
                        <Button variant="outline" size="icon" className="text-green-500 border-green-500 hover:bg-green-500/10 hover:text-green-500">
                            <Check className="h-4 w-4" />
                            <span className="sr-only">Approve</span>
                        </Button>
                        <Button variant="outline" size="icon" className="text-red-500 border-red-500 hover:bg-red-500/10 hover:text-red-500">
                            <X className="h-4 w-4" />
                            <span className="sr-only">Reject</span>
                        </Button>
                    </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
