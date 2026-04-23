import Link from 'next/link';

export default function Cancellation() {
  return (
    <div className="w-full bg-[#F9FAF9] min-h-screen pb-32">
      <div className="w-full border-b border-warm-gray bg-white">
        <div className="max-w-4xl mx-auto px-10 pt-32 pb-16">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-sage mb-6">Legal</h4>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-charcoal mb-8">Cancellation Policy</h1>
          <p className="text-charcoal/60 text-sm">Last updated: April 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-10 pt-16">
        <div className="space-y-16">
          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">01. Service Cancellations</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>The RIDEMINT sanitization process is an on-demand, automated physical service. Due to this operational structure, our cancellation policy operates under distinct time parameters.</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Pre-Cycle Cancellation:</strong> If you have completed payment via the Razorpay gateway but the machine cycle has not yet been initiated (e.g., helmet not inserted or start button not engaged), you may cancel the transaction by immediately contacting customer support through the kiosk interface or our platform. We will void the transaction and process a full refund.</li>
                <li><strong>Mid-Cycle Cancellation:</strong> Once the chamber is locked and the UV-C/Ozone cycle has commenced, the service cannot be physically or computationally cancelled for safety and exposure reasons. The machine must complete the sterilization and ozone neutralization phases before unlocking. At this stage, no cancellations or refunds are permitted.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">02. Hardware & Retail Orders</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>For any retail hardware or supplementary products ordered through our digital platform:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Orders can be cancelled without penalty at any point before they are dispatched from our fulfillment center.</li>
                <li>Once a tracking number has been generated and the courier assumes possession, the order is locked. You must wait to receive the package and subsequently initiate a standard return under our Refund Policy.</li>
              </ul>
            </div>
          </section>
        </div>

        <div className="mt-20 pt-10 border-t border-warm-gray text-center">
          <p className="text-sm text-charcoal/60 mb-6">Need to cancel an order?</p>
          <Link href="/#contact" className="inline-flex px-8 py-4 border border-charcoal text-charcoal text-[11px] font-bold uppercase tracking-widest hover:bg-charcoal hover:text-white transition-colors">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
