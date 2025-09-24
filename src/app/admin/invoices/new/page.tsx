'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DatePicker } from "@/components/ui/date-picker";
import { clients, projects } from "@/lib/data";
import { Trash2, PlusCircle } from "lucide-react";
import { useToast } from '@/hooks/use-toast';

type InvoiceItem = {
  description: string;
  quantity: number;
  price: number;
};

export default function NewInvoicePage() {
  const { toast } = useToast();
  const [items, setItems] = useState<InvoiceItem[]>([
    { description: '', quantity: 1, price: 0 }
  ]);
  
  const handleAddItem = () => {
    setItems([...items, { description: '', quantity: 1, price: 0 }]);
  };

  const handleRemoveItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };
  
  const handleItemChange = (index: number, field: keyof InvoiceItem, value: string | number) => {
    const newItems = [...items];
    (newItems[index] as any)[field] = value;
    setItems(newItems);
  };

  const calculateTotal = () => {
    return items.reduce((total, item) => total + item.quantity * item.price, 0);
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    toast({
        title: "Invoice Created",
        description: "The new invoice has been successfully created and sent to the client.",
    });
  }

  return (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline">Create New Invoice</CardTitle>
            <CardDescription>Fill out the details below to generate a new invoice.</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
        <CardContent className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <Label htmlFor="client">Client</Label>
                    <Select>
                        <SelectTrigger id="client"><SelectValue placeholder="Select a client" /></SelectTrigger>
                        <SelectContent>{clients.map(c => <SelectItem key={c.id} value={c.id}>{c.name} - {c.company}</SelectItem>)}</SelectContent>
                    </Select>
                 </div>
                 <div className="space-y-2">
                    <Label htmlFor="project">Project</Label>
                    <Select>
                        <SelectTrigger id="project"><SelectValue placeholder="Select a project" /></SelectTrigger>
                        <SelectContent>{projects.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}</SelectContent>
                    </Select>
                 </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="issue-date">Issue Date</Label>
                    <DatePicker />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="due-date">Due Date</Label>
                    <DatePicker />
                </div>
            </div>

            <div>
                <Label>Invoice Items</Label>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-1/2">Description</TableHead>
                            <TableHead>Quantity</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {items.map((item, index) => (
                            <TableRow key={index}>
                                <TableCell><Input value={item.description} onChange={e => handleItemChange(index, 'description', e.target.value)} placeholder="Item description" /></TableCell>
                                <TableCell><Input type="number" value={item.quantity} onChange={e => handleItemChange(index, 'quantity', Number(e.target.value))} /></TableCell>
                                <TableCell><Input type="number" value={item.price} onChange={e => handleItemChange(index, 'price', Number(e.target.value))} /></TableCell>
                                <TableCell><Button variant="ghost" size="icon" onClick={() => handleRemoveItem(index)}><Trash2 className="h-4 w-4 text-destructive" /></Button></TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                <Button variant="outline" size="sm" className="mt-2" onClick={handleAddItem}><PlusCircle className="h-4 w-4 mr-2" /> Add Item</Button>
            </div>

            <div className="flex justify-end">
                <div className="w-full max-w-xs space-y-2">
                    <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>${calculateTotal().toLocaleString()}</span>
                    </div>
                </div>
            </div>

            <Button type="submit" className="w-full bg-accent hover:bg-accent/90">Create & Send Invoice</Button>
        </CardContent>
        </form>
    </Card>
  );
}

// A simple date picker component to avoid prop drilling issues with shadcn's default
function DatePicker() {
    return <Input type="date" />;
}
