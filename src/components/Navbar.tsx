
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sparkles, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-border/50">
      <div className="container px-4 mx-auto flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary/30 p-1.5 rounded-lg">
            <Sparkles className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-headline font-bold tracking-tight text-foreground">Sahhaya</span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/healers" className="text-sm font-medium hover:text-primary transition-colors">Find Healers</Link>
          <Link href="/#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">How it Works</Link>
          <div className="flex items-center gap-3">
            <Button asChild variant="ghost" size="sm">
              <Link href="/auth">Login</Link>
            </Button>
            <Button asChild size="sm" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/auth">Sign Up</Link>
            </Button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b p-4 flex flex-col gap-4">
          <Link href="/healers" className="text-sm font-medium py-2">Find Healers</Link>
          <Link href="/#how-it-works" className="text-sm font-medium py-2">How it Works</Link>
          <hr />
          <Button asChild variant="outline" className="w-full">
            <Link href="/auth">Login</Link>
          </Button>
          <Button asChild className="w-full bg-primary">
            <Link href="/auth">Sign Up</Link>
          </Button>
        </div>
      )}
    </nav>
  );
}
