
"use client";

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HealerDashboard from '@/components/dashboard/HealerDashboard';
import SeekerDashboard from '@/components/dashboard/SeekerDashboard';
import { useToast } from '@/hooks/use-toast';

export default function DashboardSwitcher() {
  // In a real app, this would come from a global Auth + Firestore state
  const [role, setRole] = useState<'user' | 'healer' | null>(null);

  useEffect(() => {
    // Mocking role detection
    const savedRole = localStorage.getItem('sahhaya_role') || 'user';
    setRole(savedRole as 'user' | 'healer');
  }, []);

  if (!role) return null;

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <Navbar />
      <main className="flex-1">
        {role === 'healer' ? <HealerDashboard /> : <SeekerDashboard />}
      </main>
      <Footer />
    </div>
  );
}
