'use client';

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
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";

export default function NewRequestPage() {
    const { toast } = useToast();

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        toast({
            title: "Request Submitted!",
            description: "Your service request has been sent to our team. We'll be in touch shortly.",
        });
    }

  return (
    <div className="flex justify-center items-start pt-10">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="font-headline">Submit a New Service Request</CardTitle>
          <CardDescription>
            Tell us about your next project. We're excited to hear your ideas.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
            <CardContent className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="service">Service Type</Label>
                <Select>
                <SelectTrigger id="service">
                    <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                    {services.map(service => (
                        <SelectItem key={service.id} value={service.id}>{service.name}</SelectItem>
                    ))}
                </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="details">Project Details</Label>
                <Textarea
                id="details"
                placeholder="Please describe your project requirements, goals, and any other important details."
                className="min-h-[150px]"
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="budget">Estimated Budget ($)</Label>
                <Input id="budget" type="number" placeholder="e.g., 15000" />
            </div>
             <Button type="submit" className="w-full bg-accent hover:bg-accent/90">Submit Request</Button>
            </CardContent>
        </form>
      </Card>
    </div>
  );
}
