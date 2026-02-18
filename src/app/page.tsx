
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
        {/* Hero Section with High-Performance Background */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-muted">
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
            {/* Soft gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-background/80"></div>
            <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]"></div>
          </div>
          
          <div className="container px-4 mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/30 backdrop-blur-md border border-white/20 mb-6 animate-in fade-in slide-in-from-top-4 duration-1000">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium">Your Global Healing Community</span>
            </div>
            
            <h1 className="text-4xl md:text-7xl font-headline font-bold text-foreground mb-6 leading-tight drop-shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
              Your Journey to <span className="text-accent underline decoration-accent/30">Holistic Wellness</span> Starts Here
            </h1>
            <p className="text-lg md:text-2xl text-foreground/80 mb-10 max-w-2xl mx-auto font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-1000">
              Sahhaya connects you with certified healers for transformative online sessions. Find peace, balance, and vitality in a modern, caring environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <Button asChild size="lg" className="rounded-full px-10 py-7 text-lg bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl transition-all hover:scale-105">
                <Link href="/auth">Find a Healer</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-10 py-7 text-lg border-accent text-accent bg-white/60 hover:bg-accent/10 backdrop-blur-md shadow-lg transition-all hover:scale-105">
                <Link href="/auth?role=healer">Join as a Healer</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-background relative">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">The Sahhaya Experience</h2>
              <p className="text-muted-foreground">We combine ancient wisdom with modern technology to deliver expert care with deep empathy.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Shield className="h-10 w-10 text-primary" />,
                  title: "Verified Healers",
                  desc: "Every practitioner undergoes a rigorous background and certification verification process."
                },
                {
                  icon: <Calendar className="h-10 w-10 text-accent" />,
                  title: "Seamless Booking",
                  desc: "Easily schedule sessions around your busy life with our intuitive availability manager."
                },
                {
                  icon: <Heart className="h-10 w-10 text-primary" />,
                  title: "Deep Personalization",
                  desc: "Our AI matchmaker helps find specialists tailored to your spiritual and emotional needs."
                }
              ].map((feature, i) => (
                <Card key={i} className="border-none bg-white shadow-sm hover:shadow-xl transition-all duration-300 rounded-[2rem] group">
                  <CardContent className="pt-10 pb-8 text-center">
                    <div className="mb-6 flex justify-center group-hover:scale-110 transition-transform">{feature.icon}</div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section id="specialties" className="py-24 bg-secondary/10">
          <div className="container px-4 mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <div>
                <h2 className="text-3xl font-headline font-bold mb-2">Explore Paths to Wellness</h2>
                <p className="text-muted-foreground">Discover the specialty that resonates with your spirit.</p>
              </div>
              <Button variant="ghost" className="text-accent group text-lg">
                View All <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['Reiki', 'Acupuncture', 'Meditation', 'Nutritional Therapy', 'Yoga Therapy', 'Ayurveda', 'Crystal Healing', 'Breathwork'].map((specialty, i) => (
                <div key={i} className="p-8 bg-white rounded-3xl flex items-center justify-center text-center font-bold shadow-sm hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer border border-border/50 hover:border-primary/50">
                  {specialty}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="bg-primary/20 rounded-[3.5rem] p-12 md:p-24 text-center relative overflow-hidden">
              <div className="relative z-10">
                <div className="bg-white/40 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8 backdrop-blur-sm">
                  <Sparkles className="h-10 w-10 text-accent" />
                </div>
                <h2 className="text-3xl md:text-6xl font-headline font-bold mb-8">Ready to find your balance?</h2>
                <p className="text-lg md:text-2xl text-muted-foreground mb-12 max-w-xl mx-auto leading-relaxed font-medium">
                  Join a community dedicated to growth and healing. Your first session is just a few clicks away.
                </p>
                <Button asChild size="lg" className="rounded-full px-16 py-8 text-xl bg-foreground text-background hover:bg-foreground/90 shadow-2xl transition-transform hover:scale-105">
                  <Link href="/auth">Start Your Journey</Link>
                </Button>
              </div>
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/30 rounded-full blur-[100px] translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute top-0 left-0 w-64 h-64 bg-primary/30 rounded-full blur-[80px] -translate-y-1/2 -translate-x-1/2"></div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
