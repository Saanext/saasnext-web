'use client';

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/logo";
import Link from 'next/link';

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-b from-background to-secondary/50">
      <div className="w-full max-w-md space-y-8">
        <div className="flex justify-center">
          <Logo className="h-12 w-auto" />
        </div>
        <Card className="shadow-2xl">
          <CardHeader>
            <CardTitle className="font-headline">Admin Portal</CardTitle>
            <CardDescription>
              Restricted access. Please authenticate.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email-login">Email</Label>
              <Input id="email-login" type="email" placeholder="admin@saasnext.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password-login">Password</Label>
              <Input id="password-login" type="password" />
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-4">
             <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                <Link href="/admin/dashboard">Login</Link>
            </Button>
            <p className="text-xs text-muted-foreground">
                Not an admin? <Link href="/" className="text-accent underline">Return to client portal</Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
