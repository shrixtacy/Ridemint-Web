import Link from 'next/link';
import Image from 'next/image';
import { Menu } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-warm-gray">
      <div className="max-w-7xl mx-auto px-10 h-20 flex items-center justify-between">
        <Link href="/" className="relative h-12 w-32">
          <Image 
            src="/RI EMINT.png" 
            alt="RIDEMINT Logo" 
            fill
            className="object-contain object-left"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/#about" className="text-[11px] font-bold uppercase tracking-widest text-charcoal/60 hover:text-charcoal transition-colors">About</Link>
          <Link href="/#solution" className="text-[11px] font-bold uppercase tracking-widest text-charcoal/60 hover:text-charcoal transition-colors">Solution</Link>
          <Link href="/#process" className="text-[11px] font-bold uppercase tracking-widest text-charcoal/60 hover:text-charcoal transition-colors">Process</Link>
          <Link href="/#contact" className="text-[11px] font-bold uppercase tracking-widest text-charcoal/60 hover:text-charcoal transition-colors">Contact</Link>
        </nav>

        {/* Action Button & Mobile */}
        <div className="flex items-center gap-6">
          <Link href="/#contact" className="hidden md:inline-flex px-6 py-2 bg-forest text-white text-[11px] font-bold uppercase tracking-widest hover:bg-olive transition-colors">
            Get Started
          </Link>
          <button className="md:hidden text-charcoal">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}

