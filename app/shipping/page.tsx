import Link from 'next/link';

export default function Shipping() {
  return (
    <div className="w-full bg-[#F9FAF9] min-h-screen pb-32">
      <div className="w-full border-b border-warm-gray bg-white">
        <div className="max-w-4xl mx-auto px-10 pt-32 pb-16">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-sage mb-6">Legal</h4>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-charcoal mb-8">Shipping Policy</h1>
          <p className="text-charcoal/60 text-sm">Last updated: April 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-10 pt-16">
        <div className="space-y-16">
          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">01. Service Delivery (No Shipping)</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>Our core RIDEMINT offering—helmet sanitization—is an on-site, physical service accessed exclusively via our specialized kiosks. Therefore, no physical shipping of helmets back and forth is provided or required for the primary service context.</p>
              <p>Upon successful payment via the Razorpay gateway, the service is immediately rendered at the kiosk location.</p>
            </div>
          </section>

          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">02. Ancillary Retail Products</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>For any branded accessories, cleaning kits, or structural hardware purchased separately through our digital storefront, we enforce strict, reliable shipping logistics.</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Processing Times:</strong> All hardware orders undergo fulfillment processing within 24 to 48 business hours. Orders placed on weekends or observed national holidays will deploy on the next immediate business day.</li>
                <li><strong>Domestic Carriage (India):</strong> We partner directly with premium delivery carriers to ensure secure transport. We currently offer standard surface transport (3-5 business days) and expedited air transport (1-2 business days for Metro corridors).</li>
                <li><strong>International Carriage:</strong> At this stage, physical merchandise shipping is strictly restricted to domestic borders within the jurisdiction of India.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">03. Tracking & Discrepancies</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>Upon dispatch of retail components, a confirmation email containing the airway bill (AWB) tracing number will be automatically sent to the email address inputted during checkout.</p>
              <p>While we insure all outbound packages against loss during transit, RIDEMINT claims no liability for packages marked as "Delivered" to the designated address by the logistics partner that subsequently fall victim to local theft. Should substantial delays occur, our support division will coordinate with the logistics provider on your behalf.</p>
            </div>
          </section>
        </div>

        <div className="mt-20 pt-10 border-t border-warm-gray text-center">
          <p className="text-sm text-charcoal/60 mb-6">Inquiries regarding outstanding shipments?</p>
          <Link href="/#contact" className="inline-flex px-8 py-4 border border-charcoal text-charcoal text-[11px] font-bold uppercase tracking-widest hover:bg-charcoal hover:text-white transition-colors">
            Contact Logistics
          </Link>
        </div>
      </div>
    </div>
  );
}
