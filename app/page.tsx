import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Wind, Zap, Beaker, HeartPulse, Shield, Clock, ArrowRight } from 'lucide-react';
import { AnimatedSection } from '@/components/animated-section';

export default function Home() {
  return (
    <div className="w-full flex flex-col items-center">
      {/* 1. Hero Section */}
      <section className="w-full max-w-7xl mx-auto px-10 pt-20 pb-20 grid grid-cols-1 md:grid-cols-12 gap-0 border-b border-warm-gray items-stretch">
        <AnimatedSection className="md:col-span-5 md:pr-12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-warm-gray py-12 md:py-0">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-sage mb-4">Premium Helmet Care</h4>
          <h1 className="text-6xl font-light leading-[1.1] tracking-tight mb-6">
            Clean Helmets.<br />
            <span className="font-medium text-forest">Better Rides.</span>
          </h1>
          <p className="text-sm text-charcoal/70 leading-relaxed mb-8 max-w-sm">
            Medical-grade UV and ozone sanitization for the modern rider. Elevating hygiene, extending gear life, and protecting your skin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="#solution" className="px-8 py-4 border border-charcoal text-[11px] font-bold uppercase tracking-widest hover:bg-warm-gray text-charcoal text-center transition-colors">
              Explore RIDEMINT
            </Link>
            <Link href="#contact" className="px-8 py-4 bg-warm-gray text-[11px] font-bold uppercase tracking-widest text-charcoal hover:bg-warm-gray/80 text-center transition-colors">
              Contact Us
            </Link>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.2} className="md:col-span-7 relative h-[50vh] md:h-auto min-h-[400px] w-full bg-warm-gray/10">
          <Image 
            src="/Create_a_premium_202604231314.jpeg" 
            alt="RIDEMINT Premium Sanitizer" 
            fill 
            className="object-cover object-top"
            priority
          />
        </AnimatedSection>
      </section>

      {/* 2. About Section */}
      <section id="about" className="w-full border-b border-warm-gray bg-[#F9FAF9]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-stretch">
          <AnimatedSection className="relative aspect-square md:aspect-auto w-full md:border-r border-warm-gray">
            <Image 
              src="/Create_a_premium_202604231308.jpeg" 
              alt="RIDEMINT Technology Experience" 
              fill 
              className="object-cover"
            />
          </AnimatedSection>
          <AnimatedSection delay={0.2} className="flex flex-col justify-center p-10 md:p-20">
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-sage mb-6">01 / The Mission</h4>
            <h2 className="text-4xl font-light tracking-tight text-charcoal mb-8 leading-tight">
              Redefining standard <br />gear maintenance.
            </h2>
            <p className="text-charcoal/70 leading-relaxed mb-6 text-sm">
              RIDEMINT was founded on the belief that a premium riding experience requires uncompromising hygiene. Sweaty, odor-filled helmets aren't just uncomfortable—they degrade gear and harm your skin.
            </p>
            <p className="text-charcoal/70 leading-relaxed text-sm">
              Through precision engineering and medical-grade sanitization technology, we deliver a rapid dry-cleaning process that destroys bacteria, removes odors, and restores your helmet to pristine condition.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* 3. Infinite Marquee Section */}
      <section className="w-full h-12 bg-charcoal text-white flex items-center overflow-hidden border-b border-warm-gray">
        <div className="flex w-[200%] animate-marquee py-2">
          <div className="flex w-1/2 justify-around items-center text-[11px] font-bold uppercase tracking-[0.2em] opacity-80 min-w-max">
            {['Helmet Hygiene', 'UV Sanitization', 'Better Skin Health', 'Odor Removal', 'Cleaner Riding Experience'].map((text, i) => (
              <div key={`m1-${i}`} className="flex items-center">
                <span className="mx-8">{text}</span>
                <span className="mx-8">•</span>
              </div>
            ))}
          </div>
          <div className="flex w-1/2 justify-around items-center text-[11px] font-bold uppercase tracking-[0.2em] opacity-80 min-w-max">
            {['Helmet Hygiene', 'UV Sanitization', 'Better Skin Health', 'Odor Removal', 'Cleaner Riding Experience'].map((text, i) => (
              <div key={`m2-${i}`} className="flex items-center">
                <span className="mx-8">{text}</span>
                <span className="mx-8">•</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Problem & Solution Section Combined (Sleek Theme) */}
      <section id="solution" className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 border-b border-warm-gray">
        {/* Left Column - The Science */}
        <div className="md:col-span-6 flex flex-col border-r border-warm-gray">
          <AnimatedSection className="p-10 border-b border-warm-gray flex-1 bg-[#F9FAF9]">
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-sage mb-6">02 / The Technology</h2>
            <div className="flex flex-col gap-8">
              <div className="flex items-start gap-5">
                <div className="w-10 h-10 flex items-center justify-center border border-forest text-forest text-[11px] font-bold shrink-0">UV</div>
                <div>
                  <h3 className="text-sm font-bold text-charcoal mb-1">UV-C Sanitization</h3>
                  <p className="text-[12px] text-charcoal/60 leading-relaxed">Short-wave ultraviolet light destroys micro-organism DNA on contact, effectively eliminating bacteria and viruses.</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="w-10 h-10 flex items-center justify-center border border-forest text-forest text-[11px] font-bold shrink-0">O3</div>
                <div>
                  <h3 className="text-sm font-bold text-charcoal mb-1">Ozone Integration</h3>
                  <p className="text-[12px] text-charcoal/60 leading-relaxed">Reaches deep into thick helmet padding where light cannot touch to neutralize odors completely and safely.</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="w-10 h-10 flex items-center justify-center border border-forest text-forest text-[11px] font-bold shrink-0">10m</div>
                <div>
                  <h3 className="text-sm font-bold text-charcoal mb-1">Fast Process</h3>
                  <p className="text-[12px] text-charcoal/60 leading-relaxed">Complete sanitization cycle in under 10 minutes, making it an effortless addition to regular maintenance.</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
          
          <AnimatedSection className="p-10 flex-1 bg-white">
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-sage mb-6">03 / The Problem</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: 'Sweat Buildup' },
                { title: 'Skin Irritation' },
                { title: 'Odor Retention' },
                { title: 'Bacteria Growth' }
              ].map((item, i) => (
                <div key={i} className="p-5 border border-warm-gray">
                  <div className="text-[10px] font-bold text-charcoal/40 mb-2">0{i + 1}</div>
                  <div className="text-sm font-medium text-charcoal">{item.title}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* Right Column - Process & Image */}
        <AnimatedSection className="md:col-span-6 bg-forest text-white p-10 flex flex-col justify-between">
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-sage mb-10">04 / The RIDEMINT Method</h2>
            <div className="space-y-10 pl-2">
              {[
                { title: 'Insert Helmet', desc: 'Place your helmet inside the RIDEMINT chamber.' },
                { title: 'Scan to Pay', desc: 'Scan the QR code to securely pay for the service.' },
                { title: 'Start Program', desc: 'Initiate the seamless, automated sanitization cycle.' },
                { title: 'Dual-Action Care', desc: 'UV & Ozone destroy 99.9% of bacteria and odors.' },
                { title: 'Collect Fresh', desc: 'Retrieve your fresh, dry, and revitalized gear.' }
              ].map((item, i) => (
                <div key={i} className="relative pl-8 border-l border-white/20 pb-4 last:pb-0">
                  <div className="absolute -left-[5px] top-0 w-[9px] h-[9px] rounded-full bg-white"></div>
                  <div className="text-[10px] font-bold mb-2 opacity-60">STEP 0{i + 1}</div>
                  <div className="text-sm font-medium mb-1">{item.title}</div>
                  <div className="text-xs opacity-70 leading-relaxed">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-16 pt-10 border-t border-white/10">
            <p className="text-sm italic opacity-80 leading-relaxed mb-4">"Finally, a professional solution for gear hygiene that actually feels premium and trustworthy."</p>
            <p className="text-[10px] font-bold uppercase tracking-widest">— Pro Rider</p>
          </div>
        </AnimatedSection>
      </section>

      {/* 6.5. Why RIDEMINT Matters */}
      <section className="w-full bg-[#1B1B1B] text-white border-b border-warm-gray">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 items-stretch">
          <AnimatedSection delay={0.2} className="md:col-span-6 order-2 md:order-1 relative aspect-[4/3] md:aspect-auto w-full md:border-r border-warm-gray/20">
            <Image 
              src="/Create_a_premium_202604231311.jpeg" 
              alt="Care about hygiene" 
              fill 
              className="object-cover"
            />
          </AnimatedSection>
          <AnimatedSection className="md:col-span-6 order-1 md:order-2 p-10 md:p-20 flex flex-col justify-center">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-sage mb-6">05 / Why It Matters</h4>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-8 leading-tight">
              Hygiene is a <br />
              <span className="font-semibold text-white">vital safety factor.</span>
            </h2>
            <p className="text-white/70 leading-relaxed mb-6 text-sm">
              Riders invest heavily in premium helmets to protect their heads, but often neglect the environment inside. Continuous usage turns inner padding into a sponge for sweat and environmental pollutants.
            </p>
            <p className="text-white/70 leading-relaxed text-sm mb-10">
              RIDEMINT transforms gear maintenance from an arduous chore into a swift, satisfying routine, ensuring every journey begins with a fresh, clean helmet.
            </p>
            <div>
              <Link href="#contact" className="inline-flex px-8 py-4 border border-white text-white text-[11px] font-bold uppercase tracking-widest hover:bg-white hover:text-[#1B1B1B] transition-colors">
                Learn More
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 6.6 Benefits Section */}
      <section className="w-full bg-[#F9FAF9] border-b border-warm-gray">
        <div className="max-w-7xl mx-auto flex flex-col">
          <AnimatedSection className="p-10 border-b border-warm-gray">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.3em] text-sage mb-6">06 / Advantage</h2>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight text-charcoal">
              Core Benefits
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Removes Odor', desc: 'Neutralizes lingering smells from sweat and environment.' },
              { title: 'Protects Skin & Hair', desc: 'Reduces irritation, acne, and scalp degradation.' },
              { title: 'Kills Germs', desc: 'Destroys 99.9% of bacteria and viruses on contact.' },
              { title: 'Improves Hygiene', desc: 'Maintains a sanitized environment for daily commuting.' },
              { title: 'Extends Helmet Life', desc: 'Prevents premature decay of expensive interior padding.' },
              { title: 'Quick Cleaning', desc: 'Ready to ride in under 10 minutes.' }
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.1} className="p-10 border-b lg:border-b-0 border-r border-warm-gray last:border-r-0 lg:border-b last:border-b-0">
                <div className="text-[10px] font-bold text-charcoal/40 mb-4">0{i + 1}</div>
                <h3 className="text-sm font-bold text-charcoal mb-2">{item.title}</h3>
                <p className="text-[12px] text-charcoal/60 leading-relaxed">{item.desc}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* 6.7 Testimonials */}
      <section className="w-full bg-white border-b border-warm-gray">
        <div className="max-w-7xl mx-auto flex flex-col">
          <AnimatedSection className="p-10 border-b border-warm-gray">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.3em] text-sage mb-6">07 / Trusted</h2>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight text-charcoal">
              Rider Feedback
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3">
            {[
              { text: "\"I've struggled with helmet acne for years. RIDEMINT completely changed my daily commute. It's a game-changer.\"", author: "Alex Chen", role: "Daily Commuter" },
              { text: "\"The ease of use and the fact it removes odors in under 10 minutes makes this an essential piece of tech for any enthusiast.\"", author: "Sarah Jenkins", role: "Track Rider" },
              { text: "\"You don't realize how dirty your helmet is until you experience the pure freshness of a RIDEMINT cycle. Incredible.\"", author: "Marcus Thorne", role: "Touring Motorcyclist" }
            ].map((t, i) => (
              <AnimatedSection key={i} delay={i * 0.1} className="p-10 border-b md:border-b-0 border-r border-warm-gray last:border-b-0 last:border-r-0 flex flex-col justify-between min-h-[300px]">
                <p className="text-charcoal/80 leading-relaxed text-sm italic mb-8">"{t.text}"</p>
                <div>
                  <p className="text-sm font-bold text-charcoal">{t.author}</p>
                  <p className="text-[10px] text-charcoal/50 uppercase tracking-widest mt-1">{t.role}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* 6.8 FAQ */}
      <section className="w-full bg-[#F9FAF9] border-b border-warm-gray">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row">
          <AnimatedSection className="md:w-1/3 p-10 md:border-r border-b md:border-b-0 border-warm-gray flex flex-col justify-start">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.3em] text-sage mb-6">08 / FAQ</h2>
            <h2 className="text-4xl font-light tracking-tight text-charcoal">
              Common <br className="hidden md:block" />Questions
            </h2>
            <p className="mt-6 text-charcoal/60 text-sm leading-relaxed max-w-sm">Everything you need to know about our medical-grade helmet sanitization process.</p>
          </AnimatedSection>
          
          <div className="md:w-2/3 flex flex-col">
            {[
              { q: 'Is the sanitization process safe for all helmet types?', a: 'Yes. Our UV-C and ozone technology works completely dry and at room temperature without chemicals, ensuring absolutely no impact on EPS liners, adhesives, or luxury paddings.' },
              { q: 'How long does a RIDEMINT cycle take?', a: 'A standard deep-cleaning cycle completes in under 10 minutes, making it an incredibly easy addition to your routine before or after a ride.' },
              { q: 'Will ozone degrade my interior padding?', a: 'No. The ozone concentration levels are precisely calibrated for safe surface sanitization and dissipate fully into harmless oxygen before the cycle concludes.' },
              { q: 'How often should I sanitize my helmet?', a: 'For daily commuters, we recommend a cycle once a week to prevent bacteria buildup. Weekend riders should use it after every long trip.' },
              { q: 'Does it completely remove sweat odors?', a: 'Yes. Ozone acts on a molecular level to break down odor-causing bacteria trapped deep inside the foam layers where light cannot reach.' },
              { q: 'Can I use it for other riding gear like gloves?', a: 'Absolutely. The chamber is sized perfectly to accommodate gloves, neck buffs, balaclavas, and other small riding accessories alongside your helmet.' }
            ].map((faq, i) => (
              <AnimatedSection key={i} delay={i * 0.1} className="p-10 border-b border-warm-gray last:border-b-0 group hover:bg-white transition-colors">
                <div className="flex flex-col md:flex-row md:gap-10">
                  <div className="text-[10px] font-bold text-charcoal/40 mb-4 md:mb-0 shrink-0 mt-1 w-8">0{i + 1}</div>
                  <div>
                    <h3 className="text-sm font-bold text-charcoal mb-3 group-hover:text-forest transition-colors">{faq.q}</h3>
                    <p className="text-[12px] text-charcoal/60 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Contact Section */}
      <section id="contact" className="w-full bg-white py-20 pb-32">
        <div className="max-w-4xl mx-auto px-10">
          <AnimatedSection className="mb-12">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-sage mb-6">09 / Contact</h4>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight text-charcoal leading-tight">
              Elevate your standards.
            </h2>
            <p className="mt-4 text-charcoal/70 text-sm">Partner with us or inquire about bringing RIDEMINT to your space.</p>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-6 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center border border-forest text-forest">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-charcoal/50 mb-1">Email</div>
                  <a href="mailto:ridemint.in@gmail.com" className="text-charcoal hover:text-forest transition-colors">ridemint.in@gmail.com</a>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center border border-forest text-forest">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-charcoal/50 mb-1">Phone</div>
                  <a href="tel:+919668667078" className="text-charcoal hover:text-forest transition-colors">+91-9668667078</a>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="bg-white p-10 border border-warm-gray">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-8" suppressHydrationWarning>
              <div className="space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/80">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-charcoal/20 py-3 text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors rounded-none placeholder:text-charcoal/30" placeholder="John Doe" suppressHydrationWarning />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/80">Email</label>
                <input type="email" className="w-full bg-transparent border-b border-charcoal/20 py-3 text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors rounded-none placeholder:text-charcoal/30" placeholder="john@example.com" suppressHydrationWarning />
              </div>
              <div className="space-y-4 md:col-span-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/80">Phone</label>
                <input type="tel" className="w-full bg-transparent border-b border-charcoal/20 py-3 text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors rounded-none placeholder:text-charcoal/30" placeholder="+1 (555) 000-0000" suppressHydrationWarning />
              </div>
              <div className="space-y-4 md:col-span-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/80">Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-charcoal/20 py-3 text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors rounded-none resize-none placeholder:text-charcoal/30" placeholder="How can we help you?" suppressHydrationWarning></textarea>
              </div>
              <div className="md:col-span-2 mt-8">
                <button type="button" className="inline-flex px-8 py-4 bg-forest text-white text-[11px] font-bold uppercase tracking-widest hover:bg-olive transition-colors items-center justify-center gap-3" suppressHydrationWarning>
                  Submit Inquiry <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </form>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
