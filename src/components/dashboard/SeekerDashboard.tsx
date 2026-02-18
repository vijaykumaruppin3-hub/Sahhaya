
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Video, MessageCircle, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function SeekerDashboard() {
  const bookings = [
    {
      id: 'b1',
      healer: 'Dr. Emily Watson',
      service: 'Acupuncture Consultation',
      date: 'May 12, 2024',
      time: '10:00 AM',
      status: 'approved',
    },
    {
      id: 'b2',
      healer: 'Sarah Chen',
      service: 'Mindfulness Session',
      date: 'May 15, 2024',
      time: '02:00 PM',
      status: 'pending',
    }
  ];

  return (
    <div className="container px-4 mx-auto py-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-headline font-bold">Welcome back, Alex</h1>
          <p className="text-muted-foreground">Manage your wellness journey and sessions.</p>
        </div>
        <Button asChild className="rounded-full bg-primary text-primary-foreground">
          <Link href="/healers">Book New Session</Link>
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section>
            <h2 className="text-xl font-bold mb-4">Upcoming Sessions</h2>
            <div className="space-y-4">
              {bookings.map((booking) => (
                <Card key={booking.id} className="border-none shadow-sm overflow-hidden">
                  <div className="flex flex-col md:flex-row">
                    <div className="p-6 flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <Badge variant={booking.status === 'approved' ? 'default' : 'secondary'} className={booking.status === 'approved' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100'}>
                          {booking.status.toUpperCase()}
                        </Badge>
                        <span className="text-xs text-muted-foreground">ID: {booking.id}</span>
                      </div>
                      <h3 className="text-lg font-bold mb-1">{booking.healer}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{booking.service}</p>
                      
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <Calendar className="h-4 w-4" /> {booking.date}
                        </div>
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <Clock className="h-4 w-4" /> {booking.time}
                        </div>
                      </div>
                    </div>
                    <div className="bg-muted/30 p-4 flex md:flex-col justify-center gap-2 border-t md:border-t-0 md:border-l">
                      <Button variant="outline" size="sm" className="gap-2">
                        <Video className="h-4 w-4" /> Join
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-2">
                        <MessageCircle className="h-4 w-4" /> Chat
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <Card className="bg-accent/10 border-none shadow-none">
            <CardHeader>
              <CardTitle className="text-lg">Quick Wellness Tip</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground italic mb-4">
                "Take five minutes today to focus solely on your breath. Inhale for 4 counts, hold for 4, and exhale for 8."
              </p>
              <Button variant="link" className="p-0 text-accent h-auto">Learn more breathwork techniques <ChevronRight className="h-4 w-4" /></Button>
            </CardContent>
          </Card>

          <section>
            <h2 className="text-xl font-bold mb-4">Health Profile</h2>
            <Card className="border-none shadow-sm">
              <CardContent className="pt-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Primary Goal</span>
                  <span className="font-medium">Stress Management</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Sessions Completed</span>
                  <span className="font-medium">12</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Favorite Specialty</span>
                  <span className="font-medium">Reiki</span>
                </div>
                <Button variant="outline" className="w-full mt-4 rounded-xl">Edit Health Profile</Button>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
