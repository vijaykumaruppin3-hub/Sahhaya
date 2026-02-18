
"use client";

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, Star, MapPin, Sparkles, Loader2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { seekerHealerMatching } from '@/ai/flows/seeker-healer-matching';

// Mock data for initial display
const initialHealers = [
  {
    id: 'healer123',
    name: 'Dr. Emily Watson',
    specialty: 'Acupuncture & TCM',
    bio: 'Specializing in chronic pain management and stress reduction with 10 years of experience.',
    rating: 4.9,
    reviews: 124,
    price: '$150/hr',
    image: 'https://picsum.photos/seed/h1/400/400',
    tags: ['Acupuncture', 'Herbal Medicine']
  },
  {
    id: 'healer456',
    name: 'Sarah Chen',
    specialty: 'Yoga & Mindfulness',
    bio: 'Finding inner peace through personalized yoga therapy and mindfulness coaching.',
    rating: 4.8,
    reviews: 89,
    price: '$100/hr',
    image: 'https://picsum.photos/seed/h2/400/400',
    tags: ['Meditation', 'Yoga']
  },
  {
    id: 'healer789',
    name: 'Mark Johnson',
    specialty: 'Nutritional Therapy',
    bio: 'Tailored nutritional plans to improve energy levels and overall holistic health.',
    rating: 4.7,
    reviews: 56,
    price: '$120/hr',
    image: 'https://picsum.photos/seed/h3/400/400',
    tags: ['Diet', 'Wellness']
  }
];

export default function HealerDirectory() {
  const [searchQuery, setSearchQuery] = useState('');
  const [matchingResults, setMatchingResults] = useState<any[] | null>(null);
  const [isMatching, setIsMatching] = useState(false);

  const handleAIMatch = async () => {
    if (!searchQuery.trim()) return;
    setIsMatching(true);
    try {
      const result = await seekerHealerMatching({ wellnessNeeds: searchQuery });
      setMatchingResults(result.recommendedHealers);
    } catch (error) {
      console.error(error);
    } finally {
      setIsMatching(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="container px-4 mx-auto">
          {/* Header & AI Search */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-3xl md:text-5xl font-headline font-bold mb-6">Find Your Healer</h1>
            <p className="text-muted-foreground mb-10">Search our directory or describe your needs to our AI matchmaker.</p>
            
            <div className="relative group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-muted-foreground" />
              </div>
              <Input 
                className="pl-12 pr-32 py-8 rounded-2xl border-2 border-primary/20 focus-visible:ring-primary shadow-lg text-lg"
                placeholder="I am feeling anxious and looking for breathwork or meditation..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button 
                className="absolute right-2 top-2 bottom-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 px-6 gap-2"
                onClick={handleAIMatch}
                disabled={isMatching}
              >
                {isMatching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                {isMatching ? "Matching..." : "AI Match"}
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              {matchingResults ? "AI Recommended Healers" : "Explore All Healers"}
              {matchingResults && (
                <Badge variant="secondary" className="bg-accent/20 text-accent-foreground cursor-pointer" onClick={() => setMatchingResults(null)}>
                  Clear Search
                </Badge>
              )}
            </h2>
            <Button variant="outline" className="rounded-full gap-2">
              <Filter className="h-4 w-4" /> Filters
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {matchingResults ? (
              matchingResults.map((healer, i) => (
                <HealerCard 
                  key={healer.healerId} 
                  healer={{
                    id: healer.healerId,
                    name: healer.firstName,
                    specialty: healer.specialty,
                    bio: healer.bio,
                    reason: healer.reason,
                    price: 'Contact for price',
                    image: `https://picsum.photos/seed/${healer.healerId}/400/400`,
                    rating: 5.0,
                    reviews: 0
                  }} 
                  isAIRecommendation
                />
              ))
            ) : (
              initialHealers.map((healer) => (
                <HealerCard key={healer.id} healer={healer} />
              ))
            )}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

function HealerCard({ healer, isAIRecommendation = false }: { healer: any, isAIRecommendation?: boolean }) {
  return (
    <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col group">
      <div className="relative h-64 w-full">
        <Image 
          src={healer.image} 
          alt={healer.name} 
          fill 
          className="object-cover transition-transform group-hover:scale-105 duration-500"
          data-ai-hint="healer portrait"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" /> {healer.rating}
        </div>
        {isAIRecommendation && (
          <div className="absolute top-4 left-4">
            <Badge className="bg-accent text-accent-foreground border-none">AI Choice</Badge>
          </div>
        )}
      </div>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold">{healer.name}</h3>
            <p className="text-sm font-medium text-primary">{healer.specialty}</p>
          </div>
          <span className="font-bold text-lg">{healer.price}</span>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
          {healer.bio}
        </p>
        {healer.reason && (
          <div className="bg-accent/5 p-3 rounded-xl border border-accent/10">
            <p className="text-xs font-semibold text-accent flex items-center gap-1 mb-1">
              <Sparkles className="h-3 w-3" /> Why we picked them:
            </p>
            <p className="text-xs text-muted-foreground italic">"{healer.reason}"</p>
          </div>
        )}
      </CardContent>
      <CardFooter className="pt-0 pb-6">
        <Button asChild className="w-full rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80">
          <Link href={`/healers/${healer.id}`}>View Profile & Book</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
