import Link from 'next/link';

export default function Refund() {
  return (
    <div className="w-full bg-[#F9FAF9] min-h-screen pb-32">
      <div className="w-full border-b border-warm-gray bg-white">
        <div className="max-w-4xl mx-auto px-10 pt-32 pb-16">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-sage mb-6">Legal</h4>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-charcoal mb-8">Refund Policy</h1>
          <p className="text-charcoal/60 text-sm">Last updated: April 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-10 pt-16">
        <div className="space-y-16">
          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">01. Service Refunds</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>Due to the automated and physical nature of the RIDEMINT sanitization process, all completed services are fundamentally non-refundable. Once a cycle has successfully executed, the service is deemed rendered.</p>
              <p>However, we acknowledge that technical anomalies may occur. You may be eligible for a refund under the following circumstances:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Payment was successfully deducted, but the machine failed to initiate or complete the sanitization cycle due to a technical error.</li>
                <li>Multiple deductions occurred for a single cycle transaction.</li>
              </ul>
              <p>Subjective dissatisfaction with the residual scent of the helmet (as ozone naturally breaks down odors but does not add artificial fragrances) does not qualify for a refund.</p>
            </div>
          </section>

          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">02. Hardware & Retail Products</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>For any hardware, cleaning kits, or branded merchandise purchased through our platform, we offer a strict 7-day return policy.</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Items must be returned in their original, unused condition, with all packaging intact.</li>
                <li>Consumable items (e.g., specialized sprays or wipes) cannot be returned once the seal is broken.</li>
                <li>To initiate a hardware return, please contact our support desk with your receipt and order number.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">03. Refund Processing Framework</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>If your refund request is approved in accordance with our eligibility criteria, the following process applies:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Our team will initiate the refund directly through Razorpay within 24-48 business hours of approval.</li>
                <li>The refunded amount will automatically be routed back to the original method of payment (Credit Card, UPI, Netbanking, etc.).</li>
                <li>Depending on your banking institution's processing timelines, the credit typically reflects in your account within 5-7 business days.</li>
              </ul>
            </div>
          </section>
        </div>

        <div className="mt-20 pt-10 border-t border-warm-gray text-center">
          <p className="text-sm text-charcoal/60 mb-6">Need to initiate a request?</p>
          <Link href="/#contact" className="inline-flex px-8 py-4 border border-charcoal text-charcoal text-[11px] font-bold uppercase tracking-widest hover:bg-charcoal hover:text-white transition-colors">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
