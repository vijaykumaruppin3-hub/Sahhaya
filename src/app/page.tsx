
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
        {/* Full Page Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                priority
                className="object-cover"
                sizes="100vw"
              />
            )}
            {/* Soft overlays for text readability */}
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/20"></div>
          </div>
          
          <div className="container px-4 mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-lg border border-white/20 mb-6 animate-in fade-in slide-in-from-top-4 duration-1000">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-white">Your Global Healing Community</span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-headline font-bold text-white mb-6 leading-tight drop-shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-700">
              Your Journey to <span className="text-primary-foreground underline decoration-primary/50">Wellness</span> Starts Here
            </h1>
            <p className="text-xl md:text-3xl text-white/90 mb-10 max-w-3xl mx-auto font-medium leading-relaxed drop-shadow-md animate-in fade-in slide-in-from-bottom-6 duration-1000">
              Sahhaya connects you with certified healers for transformative online sessions. Find peace, balance, and vitality in a modern, caring environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <Button asChild size="lg" className="rounded-full px-12 py-8 text-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-2xl transition-all hover:scale-105">
                <Link href="/auth">Find a Healer</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-12 py-8 text-xl border-white text-white bg-white/10 hover:bg-white/20 backdrop-blur-md shadow-2xl transition-all hover:scale-105">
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
              <p className="text-xl text-muted-foreground">We combine ancient wisdom with modern technology to deliver expert care with deep empathy.</p>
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
                  title: "Deep Personalization",
                  desc: "Our AI matchmaker helps find specialists tailored to your spiritual and emotional needs."
                }
              ].map((feature, i) => (
                <Card key={i} className="border-none bg-white shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[3rem] group p-4">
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

        {/* Categories Section */}
        <section id="specialties" className="py-32 bg-secondary/20">
          <div className="container px-4 mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h2 className="text-4xl font-headline font-bold mb-3">Explore Paths to Wellness</h2>
                <p className="text-xl text-muted-foreground">Discover the specialty that resonates with your spirit.</p>
              </div>
              <Button variant="ghost" className="text-accent group text-xl h-auto py-2">
                View All <ChevronRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {['Reiki', 'Acupuncture', 'Meditation', 'Nutritional Therapy', 'Yoga Therapy', 'Ayurveda', 'Crystal Healing', 'Breathwork'].map((specialty, i) => (
                <div key={i} className="p-10 bg-white rounded-[2.5rem] flex items-center justify-center text-center font-bold text-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all cursor-pointer border border-border/50 hover:border-primary/50">
                  {specialty}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32">
          <div className="container px-4 mx-auto">
            <div className="bg-primary/20 rounded-[4rem] p-16 md:p-32 text-center relative overflow-hidden">
              <div className="relative z-10">
                <div className="bg-white/60 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-10 backdrop-blur-md shadow-lg">
                  <Sparkles className="h-12 w-12 text-accent" />
                </div>
                <h2 className="text-4xl md:text-7xl font-headline font-bold mb-10">Ready to find your balance?</h2>
                <p className="text-xl md:text-3xl text-muted-foreground mb-16 max-w-2xl mx-auto leading-relaxed font-medium">
                  Join a community dedicated to growth and healing. Your first session is just a few clicks away.
                </p>
                <Button asChild size="lg" className="rounded-full px-20 py-10 text-2xl bg-foreground text-background hover:bg-foreground/90 shadow-2xl transition-transform hover:scale-105">
                  <Link href="/auth">Start Your Journey</Link>
                </Button>
              </div>
              <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/30 rounded-full blur-[120px] translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute top-0 left-0 w-80 h-80 bg-primary/30 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2"></div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
