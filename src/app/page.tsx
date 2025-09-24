import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from 'next/image';
import Link from 'next/link';
import { placeholderImages } from "@/lib/placeholder-images.json";

export default function HomePage() {
  const heroImage = placeholderImages.find(p => p.id === 'hero-image');

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-center">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
              />
            )}
          <div className="absolute inset-0 bg-background/60" />
          <div className="relative z-10 p-4 sm:p-6 lg:p-8 space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline text-foreground">
              Your Next SaaS Starts Here
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto">
              SaaSNext provides the foundation you need to build and scale your software-as-a-service business. Focus on your product, not the boilerplate.
            </p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
              <Link href="/login">
                Get Started <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </section>

        <section className="py-12 md:py-20 lg:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">Features</h2>
                    <p className="text-muted-foreground mt-2">Everything you need to get your SaaS off the ground.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-center p-6 border rounded-lg">
                        <h3 className="text-xl font-bold mb-2 font-headline">Client Portal</h3>
                        <p>A ready-to-use dashboard for your clients.</p>
                    </div>
                     <div className="text-center p-6 border rounded-lg">
                        <h3 className="text-xl font-bold mb-2 font-headline">Admin Dashboard</h3>
                        <p>Manage your business with a powerful admin panel.</p>
                    </div>
                     <div className="text-center p-6 border rounded-lg">
                        <h3 className="text-xl font-bold mb-2 font-headline">AI Integrated</h3>
                        <p>Leverage the power of Genkit for AI features.</p>
                    </div>
                </div>
            </div>
        </section>
      </main>
    </div>
  );
}
