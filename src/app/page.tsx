
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Shield, Calendar, Sparkles, ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-wellness');

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section with Full Page Background */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              priority
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
            />
          )}
          {/* Calm overlay for text contrast */}
          <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px]"></div>
          
          <div className="container px-4 mx-auto text-center relative z-10">
            <h1 className="text-4xl md:text-7xl font-headline font-bold text-foreground mb-6 leading-tight drop-shadow-sm">
              Your Journey to <span className="text-accent">Holistic Wellness</span> Starts Here
            </h1>
            <p className="text-lg md:text-2xl text-foreground/80 mb-10 max-w-2xl mx-auto font-medium">
              Sahhaya connects you with certified healers from around the world for transformative online sessions. Find peace, balance, and vitality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="rounded-full px-10 py-7 text-lg bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
                <Link href="/auth">Find a Healer</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-10 py-7 text-lg border-accent text-accent bg-white/50 hover:bg-accent/10 backdrop-blur-md shadow-lg">
                <Link href="/auth?role=healer">Join as a Healer</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-background">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">Why Choose Sahhaya?</h2>
              <p className="text-muted-foreground">Expert care delivered with empathy and modern technology.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Shield className="h-10 w-10 text-primary" />,
                  title: "Verified Healers",
                  desc: "Every practitioner on our platform undergoes a rigorous verification process."
                },
                {
                  icon: <Calendar className="h-10 w-10 text-accent" />,
                  title: "Easy Scheduling",
                  desc: "Book sessions that fit your life with our integrated availability calendar."
                },
                {
                  icon: <Heart className="h-10 w-10 text-primary" />,
                  title: "Personalized Care",
                  desc: "Find specialists tailored to your specific spiritual, emotional, or physical needs."
                }
              ].map((feature, i) => (
                <Card key={i} className="border-none bg-white shadow-sm hover:shadow-md transition-shadow duration-300 rounded-3xl">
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

        {/* Categories / Specialties */}
        <section className="py-24 bg-secondary/10">
          <div className="container px-4 mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <div>
                <h2 className="text-3xl font-headline font-bold mb-2">Explore Specialties</h2>
                <p className="text-muted-foreground">Discover diverse paths to wellness.</p>
              </div>
              <Button variant="ghost" className="text-accent group text-lg">
                View All <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['Reiki', 'Acupuncture', 'Meditation', 'Nutritional Therapy', 'Yoga Therapy', 'Ayurveda', 'Crystal Healing', 'Breathwork'].map((specialty, i) => (
                <div key={i} className="p-8 bg-white rounded-3xl flex items-center justify-center text-center font-bold shadow-sm hover:scale-105 transition-all cursor-pointer border border-border/50 hover:border-primary/50">
                  {specialty}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="bg-primary/20 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
              <div className="relative z-10">
                <Sparkles className="h-16 w-16 text-accent mx-auto mb-8" />
                <h2 className="text-3xl md:text-6xl font-headline font-bold mb-8">Ready to find your balance?</h2>
                <p className="text-lg md:text-2xl text-muted-foreground mb-12 max-w-xl mx-auto leading-relaxed">
                  Join thousands of seekers who have found their path to wellness on Sahhaya.
                </p>
                <Button asChild size="lg" className="rounded-full px-16 py-8 text-xl bg-foreground text-background hover:bg-foreground/90 shadow-xl">
                  <Link href="/auth">Create Account</Link>
                </Button>
              </div>
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl translate-y-1/2"></div>
              <div className="absolute top-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2"></div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
