
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar as CalendarIcon, Clock, User, Check, X, Settings, Plus, Sparkles } from 'lucide-react';
import { generateHealerBio } from '@/ai/flows/healer-bio-generator';
import { useToast } from '@/hooks/use-toast';

export default function HealerDashboard() {
  const { toast } = useToast();
  const [isGeneratingBio, setIsGeneratingBio] = useState(false);
  const [profile, setProfile] = useState({
    bio: "Experienced holistic practitioner...",
    keywords: "empathy, reiki master, chronic pain, energy healing"
  });

  const handleGenerateBio = async () => {
    setIsGeneratingBio(true);
    try {
      const res = await generateHealerBio({ description: profile.keywords });
      setProfile({ ...profile, bio: res.bio });
      toast({ title: "Bio Updated!", description: "Your profile bio has been professionally enhanced." });
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingBio(false);
    }
  };

  return (
    <div className="container px-4 mx-auto py-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-headline font-bold">Healer Dashboard</h1>
          <p className="text-muted-foreground">Manage your practice and connect with seekers.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-full gap-2">
            <Settings className="h-4 w-4" /> Profile Settings
          </Button>
          <Button className="rounded-full bg-primary text-primary-foreground gap-2">
            <Plus className="h-4 w-4" /> Add Slot
          </Button>
        </div>
      </div>

      <Tabs defaultValue="requests" className="space-y-8">
        <TabsList className="bg-white/50 border p-1 rounded-2xl w-full md:w-auto overflow-x-auto inline-flex">
          <TabsTrigger value="requests" className="rounded-xl px-8">Booking Requests</TabsTrigger>
          <TabsTrigger value="availability" className="rounded-xl px-8">Availability</TabsTrigger>
          <TabsTrigger value="profile" className="rounded-xl px-8">Profile & Bio</TabsTrigger>
        </TabsList>

        <TabsContent value="requests" className="space-y-6">
          <h2 className="text-xl font-bold">Pending Requests</h2>
          <div className="grid gap-4">
            {[1, 2].map((i) => (
              <Card key={i} className="border-none shadow-sm overflow-hidden">
                <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex gap-4">
                    <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">JD</div>
                    <div>
                      <h3 className="font-bold">John Doe</h3>
                      <p className="text-sm text-muted-foreground">Session: Reiki Energy Healing</p>
                      <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><CalendarIcon className="h-3 w-3" /> May 18, 2024</span>
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> 11:00 AM - 12:00 PM</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10 border-destructive/20 gap-2">
                      <X className="h-4 w-4" /> Decline
                    </Button>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white gap-2">
                      <Check className="h-4 w-4" /> Approve
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="availability">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Schedule Overview</CardTitle>
              <CardDescription>Manage your weekly slots and blocked dates.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                  <div key={day} className="text-center">
                    <div className="text-xs font-bold text-muted-foreground mb-4">{day}</div>
                    <div className="space-y-2">
                      {[1, 2].map(slot => (
                        <div key={slot} className="p-2 bg-muted text-[10px] rounded-lg border border-border/50">
                          9:00 AM
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profile">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Professional Bio</CardTitle>
                <CardDescription>Use AI to craft a compelling biography.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-muted rounded-2xl min-h-[150px] text-sm leading-relaxed italic">
                  "{profile.bio}"
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Refine with Keywords</label>
                  <textarea 
                    className="w-full p-4 rounded-2xl border bg-transparent text-sm min-h-[80px]"
                    placeholder="E.g. compassionate, reiki master, focus on trauma recovery..."
                    value={profile.keywords}
                    onChange={(e) => setProfile({...profile, keywords: e.target.value})}
                  />
                </div>
                <Button 
                  onClick={handleGenerateBio} 
                  disabled={isGeneratingBio}
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 gap-2 rounded-xl"
                >
                  <Sparkles className="h-4 w-4" /> 
                  {isGeneratingBio ? "Crafting Bio..." : "Enhance Bio with AI"}
                </Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Profile Stats</CardTitle>
                <CardDescription>How your practice is performing.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 bg-primary/5 rounded-2xl text-center">
                    <div className="text-3xl font-bold text-primary">4.9</div>
                    <div className="text-xs text-muted-foreground mt-1">Rating</div>
                  </div>
                  <div className="p-6 bg-accent/5 rounded-2xl text-center">
                    <div className="text-3xl font-bold text-accent">142</div>
                    <div className="text-xs text-muted-foreground mt-1">Sessions</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
