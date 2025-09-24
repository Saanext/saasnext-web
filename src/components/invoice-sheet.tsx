import type { Invoice } from "@/lib/data";
import { clients } from "@/lib/data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Logo } from "./logo";

export function InvoiceSheet({ invoice }: { invoice: Invoice }) {
  const client = clients.find(c => c.id === invoice.clientId);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  return (
    <div className="printable-area bg-card text-card-foreground rounded-lg shadow-lg">
      <div className="p-8 md:p-12">
        <header className="flex justify-between items-start mb-10">
          <div>
            <Logo className="h-12 w-auto" />
            <p className="text-muted-foreground mt-2">SaaSNext Inc.</p>
            <p className="text-sm text-muted-foreground">123 Dev Lane, Codeville, CA 94103</p>
          </div>
          <div className="text-right">
            <h1 className="font-headline text-3xl font-bold text-accent">INVOICE</h1>
            <p className="text-muted-foreground"># {invoice.id}</p>
          </div>
        </header>

        <section className="grid grid-cols-2 gap-4 mb-10">
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground mb-2">BILLED TO</h2>
            <p className="font-bold">{client?.name}</p>
            <p>{client?.company}</p>
            <p>{client?.email}</p>
          </div>
          <div className="text-right">
            <h2 className="text-sm font-semibold text-muted-foreground mb-1">Invoice Date</h2>
            <p className="mb-4">{new Date(invoice.issueDate).toLocaleDateString()}</p>
            <h2 className="text-sm font-semibold text-muted-foreground mb-1">Due Date</h2>
            <p>{new Date(invoice.dueDate).toLocaleDateString()}</p>
          </div>
        </section>

        <section>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/2">Description</TableHead>
                <TableHead className="text-right">Quantity</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoice.items.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{item.description}</TableCell>
                  <TableCell className="text-right">{item.quantity}</TableCell>
                  <TableCell className="text-right">{formatCurrency(item.price)}</TableCell>
                  <TableCell className="text-right">{formatCurrency(item.price * item.quantity)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>

        <Separator className="my-8" />

        <section className="flex justify-end mb-10">
          <div className="w-full max-w-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatCurrency(invoice.total)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tax (0%)</span>
              <span>{formatCurrency(0)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-lg">
              <span className="text-accent">Amount Due</span>
              <span className="text-accent">{formatCurrency(invoice.total)}</span>
            </div>
          </div>
        </section>

        <footer className="text-center text-sm text-muted-foreground">
          <p>Thank you for your business!</p>
          <p>Please contact us with any questions.</p>
        </footer>
      </div>
    </div>
  );
}
