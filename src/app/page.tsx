import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Shield, Calendar, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-wellness');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      
      <main className="flex-1">
        {/* Full Page Hero Section */}
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            {heroImage ? (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                priority
                className="object-cover opacity-80"
                sizes="100vw"
                data-ai-hint="wellness meditation"
              />
            ) : (
              <div className="absolute inset-0 bg-secondary"></div>
            )}
            <div className="absolute inset-0 bg-background/20 backdrop-blur-[1px]"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/10 to-background"></div>
          </div>
          
          <div className="container px-4 mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/90 backdrop-blur-md border border-primary/20 mb-8 shadow-sm">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-bold tracking-wide uppercase text-primary">Global Healing Community</span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-headline font-bold text-foreground mb-8 leading-tight tracking-tighter">
              Your Path to <span className="text-primary italic">Balance</span>
            </h1>
            <p className="text-lg md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
              Sahhaya connects you with certified holistic healers for transformative online sessions. Find your inner peace today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild size="lg" className="rounded-full px-10 py-7 text-lg bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg transition-transform hover:scale-105">
                <Link href="/auth">Find a Healer</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-10 py-7 text-lg border-accent text-accent-foreground bg-white/80 hover:bg-accent/10 backdrop-blur-sm transition-transform hover:scale-105">
                <Link href="/auth?role=healer">Join as a Healer</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-background relative z-10">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">The Sahhaya Experience</h2>
              <p className="text-muted-foreground">Ancient wisdom meets modern convenience.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Shield className="h-10 w-10 text-primary" />,
                  title: "Verified Healers",
                  desc: "Every practitioner undergoes a rigorous certification check for your safety."
                },
                {
                  icon: <Calendar className="h-10 w-10 text-accent" />,
                  title: "Seamless Booking",
                  desc: "Easily schedule sessions around your busy life with our intuitive tool."
                },
                {
                  icon: <Heart className="h-10 w-10 text-primary" />,
                  title: "AI Personalization",
                  desc: "Our matchmaker finds specialists tailored to your unique emotional needs."
                }
              ].map((feature, i) => (
                <Card key={i} className="border-none bg-secondary/30 wellness-shadow hover:shadow-md transition-all duration-300 rounded-[2rem] p-2">
                  <CardContent className="pt-10 pb-8 text-center">
                    <div className="mb-6 flex justify-center">{feature.icon}</div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
