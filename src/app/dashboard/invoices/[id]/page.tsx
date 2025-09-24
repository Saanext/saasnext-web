'use client';

import { Button } from "@/components/ui/button";
import { InvoiceSheet } from "@/components/invoice-sheet";
import { invoices } from "@/lib/data";
import { notFound, useRouter } from "next/navigation";
import { Printer, ArrowLeft } from "lucide-react";

export default function InvoiceDetailsPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const invoice = invoices.find(i => i.id === params.id);

  if (!invoice) {
    notFound();
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6 no-print">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
          <span className="sr-only">Back</span>
        </Button>
        <h1 className="font-headline text-2xl font-bold">Invoice {invoice.id.toUpperCase()}</h1>
        <Button onClick={handlePrint} className="bg-accent hover:bg-accent/90">
          <Printer className="mr-2 h-4 w-4" />
          Print Invoice
        </Button>
      </div>
      <InvoiceSheet invoice={invoice} />
    </div>
  );
}
