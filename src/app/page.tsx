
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
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* Full Page Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            {heroImage ? (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                priority
                className="object-cover"
                sizes="100vw"
              />
            ) : (
              <div className="absolute inset-0 bg-primary/20"></div>
            )}
            {/* Soft overlays for text readability and brand integration */}
            <div className="absolute inset-0 bg-background/50 backdrop-blur-[2px]"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background"></div>
          </div>
          
          <div className="container px-4 mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/40 backdrop-blur-md border border-white/20 mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-bold tracking-wide uppercase text-foreground/80">Global Healing Community</span>
            </div>
            
            <h1 className="text-6xl md:text-9xl font-headline font-bold text-foreground mb-8 leading-tight tracking-tighter animate-in fade-in slide-in-from-bottom-4 duration-700">
              Your Path to <span className="text-primary italic">Balance</span>
            </h1>
            <p className="text-xl md:text-3xl text-muted-foreground mb-12 max-w-3xl mx-auto font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-1000">
              Sahhaya connects you with certified healers for transformative online sessions. Find peace and vitality in a modern, caring environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <Button asChild size="lg" className="rounded-full px-12 py-8 text-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-2xl transition-all hover:scale-105">
                <Link href="/auth">Find a Healer</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-12 py-8 text-xl border-accent text-accent hover:bg-accent/10 backdrop-blur-sm shadow-xl transition-all hover:scale-105">
                <Link href="/auth?role=healer">Join as a Healer</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-32 bg-background relative z-10">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-20 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-headline font-bold mb-6">The Sahhaya Experience</h2>
              <p className="text-xl text-muted-foreground">Combining ancient wisdom with modern technology to deliver care with deep empathy.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-10">
              {[
                {
                  icon: <Shield className="h-12 w-12 text-primary" />,
                  title: "Verified Healers",
                  desc: "Every practitioner undergoes a rigorous background and certification verification process."
                },
                {
                  icon: <Calendar className="h-12 w-12 text-accent" />,
                  title: "Seamless Booking",
                  desc: "Easily schedule sessions around your busy life with our intuitive availability manager."
                },
                {
                  icon: <Heart className="h-12 w-12 text-primary" />,
                  title: "AI Personalization",
                  desc: "Our matchmaker helps find specialists tailored to your spiritual and emotional needs."
                }
              ].map((feature, i) => (
                <Card key={i} className="border-none bg-white/50 wellness-shadow hover:shadow-2xl transition-all duration-500 rounded-[3rem] group p-4 border border-border/50">
                  <CardContent className="pt-12 pb-10 text-center">
                    <div className="mb-8 flex justify-center group-hover:scale-110 transition-transform duration-500">{feature.icon}</div>
                    <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">{feature.desc}</p>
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
