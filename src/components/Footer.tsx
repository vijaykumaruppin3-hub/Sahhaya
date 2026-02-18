
import Link from 'next/link';
import { Sparkles, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-border/50 py-12">
      <div className="container px-4 mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Sparkles className="h-6 w-6 text-primary" />
              <span className="text-xl font-headline font-bold">Sahhaya</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Connecting seekers with holistic healers for transformative online experiences. Empowering your wellness journey through ancient wisdom and modern technology.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/healers" className="hover:text-primary">Find a Healer</Link></li>
              <li><Link href="/auth?role=healer" className="hover:text-primary">Become a Healer</Link></li>
              <li><Link href="#" className="hover:text-primary">Gift Cards</Link></li>
              <li><Link href="#" className="hover:text-primary">Specialties</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary">About Us</Link></li>
              <li><Link href="#" className="hover:text-primary">Journal</Link></li>
              <li><Link href="#" className="hover:text-primary">Careers</Link></li>
              <li><Link href="#" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Stay Connected</h4>
            <div className="flex gap-4 mb-6">
              <Link href="#" className="p-2 bg-muted rounded-full hover:bg-primary/20 transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 bg-muted rounded-full hover:bg-primary/20 transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 bg-muted rounded-full hover:bg-primary/20 transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
            </div>
            <p className="text-xs text-muted-foreground">
              Subscribe to our newsletter for wellness tips and community updates.
            </p>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Sahhaya Wellness. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
            <Link href="#" className="hover:text-primary">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
