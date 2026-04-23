import Link from 'next/link';
import Image from 'next/image';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-warm-gray pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-1">
            <div className="relative h-12 w-32 mb-4">
              <Image 
                src="/RI EMINT.png" 
                alt="RIDEMINT Logo" 
                fill
                className="object-contain object-left"
              />
            </div>
            <p className="text-charcoal/60 text-[12px] leading-relaxed max-w-xs mb-4">
              Premium helmet sanitization technology for the modern rider. Elevating hygiene, extending gear life, and protecting your skin.
            </p>
            <p className="text-charcoal/80 text-[12px] font-medium">
              Made with ❤️ in ODISHA
            </p>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-charcoal mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/#about" className="text-[12px] text-charcoal/70 hover:text-forest transition-colors font-medium">About RIDEMINT</Link></li>
              <li><Link href="/#contact" className="text-[12px] text-charcoal/70 hover:text-forest transition-colors font-medium">Contact Us</Link></li>
              <li><Link href="/#solution" className="text-[12px] text-charcoal/70 hover:text-forest transition-colors font-medium">Technology</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-charcoal mb-6">Support</h4>
            <ul className="space-y-4">
              <li><Link href="/shipping" className="text-[12px] text-charcoal/70 hover:text-forest transition-colors font-medium">Shipping Policy</Link></li>
              <li><Link href="/refund" className="text-[12px] text-charcoal/70 hover:text-forest transition-colors font-medium">Refund Policy</Link></li>
              <li><Link href="/cancellation" className="text-[12px] text-charcoal/70 hover:text-forest transition-colors font-medium">Cancellation Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-charcoal mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><Link href="/terms" className="text-[12px] text-charcoal/70 hover:text-forest transition-colors font-medium">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="text-[12px] text-charcoal/70 hover:text-forest transition-colors font-medium">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-warm-gray flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-charcoal/40 font-bold uppercase tracking-widest">
            &copy; {currentYear} RIDEMINT. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-[10px] text-charcoal/40 hover:text-forest cursor-pointer transition-colors font-bold uppercase tracking-widest">Instagram</span>
            <span className="text-[10px] text-charcoal/40 hover:text-forest cursor-pointer transition-colors font-bold uppercase tracking-widest">LinkedIn</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

