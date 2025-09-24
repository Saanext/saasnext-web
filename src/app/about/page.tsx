import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { placeholderImages } from "@/lib/placeholder-images.json";
import Image from 'next/image';

export default function AboutPage() {
    const aboutImage = placeholderImages.find(p => p.id === 'about-us-image');
    const team = [
        { name: "Alice Johnson", role: "CEO & Founder", avatarId: "user-avatar-1" },
        { name: "Bob Williams", role: "CTO & Co-Founder", avatarId: "user-avatar-2" },
        { name: "Charlie Brown", role: "Lead Designer", avatarId: "user-avatar-3" },
    ];

    return (
        <div className="container mx-auto px-4 py-12 md:py-20">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-headline">About SaaSNext</h1>
                <p className="text-lg md:text-xl text-muted-foreground mt-4 max-w-3xl mx-auto">
                    We are a passionate team dedicated to helping you launch and grow your SaaS business faster than ever before.
                </p>
            </div>

            {aboutImage && (
                <div className="relative w-full h-96 rounded-lg overflow-hidden mb-12">
                    <Image
                        src={aboutImage.imageUrl}
                        alt={aboutImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={aboutImage.imageHint}
                    />
                </div>
            )}
            
            <div className="max-w-4xl mx-auto space-y-6 text-lg">
                <p>
                    SaaSNext was born from a simple idea: developers and entrepreneurs should spend their time building amazing products, not reinventing the wheel. We saw countless hours being wasted on setting up authentication, billing, admin panels, and all the other foundational pieces that every SaaS needs.
                </p>
                <p>
                    So, we decided to build the ultimate starter kit. A production-ready, feature-rich, and beautifully designed foundation for your next big idea. Our mission is to provide you with a robust, scalable, and easy-to-use platform so you can focus on what truly matters: your users and your product.
                </p>
            </div>

            <div className="text-center my-16">
                 <h2 className="text-3xl md:text-4xl font-bold font-headline">Meet the Team</h2>
                 <p className="text-muted-foreground mt-2">The people behind the product.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {team.map(member => {
                    const avatarImage = placeholderImages.find(p => p.id === member.avatarId);
                    return (
                        <div key={member.name} className="flex flex-col items-center text-center">
                            <Avatar className="w-32 h-32 mb-4">
                                {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt={member.name} data-ai-hint={avatarImage.imageHint} />}
                                <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <h3 className="text-xl font-bold font-headline">{member.name}</h3>
                            <p className="text-muted-foreground">{member.role}</p>
                        </div>
                    )
                })}
            </div>
        </div>
    );
}
