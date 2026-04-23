import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Terms() {
  return (
    <div className="w-full bg-[#F9FAF9] min-h-screen pb-32">
      <div className="w-full border-b border-warm-gray bg-white">
        <div className="max-w-4xl mx-auto px-10 pt-32 pb-16">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-sage mb-6">Legal</h4>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-charcoal mb-8">Terms & Conditions</h1>
          <p className="text-charcoal/60 text-sm">Last updated: April 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-10 pt-16">
        <div className="space-y-16">
          
          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">01. Acceptance of Terms</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>
                By accessing and using the RIDEMINT website ("Platform") and our helmet sanitization services ("Services"), you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must discontinue use of our Services immediately.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">02. Services and User Obligations</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>
                RIDEMINT provides a premium, technology-driven helmet sanitization service utilizing UV-C and Ozone technologies.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>You agree to use our Services only for lawful purposes.</li>
                <li>You are responsible for ensuring your helmet is clear of hazardous materials or excessive debris prior to processing.</li>
                <li>While our process is rigorously tested to be safe for all standard DOT/ECE approved helmet materials, RIDEMINT is not liable for pre-existing structural damage or degradation to your equipment.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">03. Payment Processing via Razorpay</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>
                All financial transactions on our Platform are processed via <strong>Razorpay</strong>, our secure third-party payment gateway.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>We do not store your credit card, debit card, or UPI details on our servers. All payment data is encrypted through the Payment Card Industry Data Security Standard (PCI-DSS) by Razorpay.</li>
                <li>Your purchase transaction data is only used as long as is necessary to complete your transaction.</li>
                <li>By utilizing our payment checkout, you also agree to Razorpay's Terms of Service and Privacy algorithms as applicable to buyers.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">04. Refunds and Cancellations</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>
                Given the rapid, automated nature of the RIDEMINT physical service, cancellations must be initiated before the helmet is inserted and the cycle begins.
              </p>
              <p>
                Refunds are strictly governed by our <Link href="/refund" className="text-forest font-semibold hover:underline border-b border-transparent">Refund Policy</Link>. Once approved, refunds are processed securely back to the original method of payment via Razorpay. It may take 5-7 business days for the credit to reflect in your account depending on your bank's processing times.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">05. Limitation of Liability</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>
                In no event shall RIDEMINT, its directors, employees, or partners be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">06. Governing Law & Jurisdiction</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>
                These terms and conditions are governed by and construed in accordance with the laws of India. You irrevocably submit to the exclusive jurisdiction of the courts in India for the resolution of any disputes arising out of or related to these terms or our services.
              </p>
            </div>
          </section>

        </div>

        <div className="mt-20 pt-10 border-t border-warm-gray text-center">
          <p className="text-sm text-charcoal/60 mb-6">Need further clarification regarding our terms?</p>
          <Link href="/#contact" className="inline-flex px-8 py-4 border border-charcoal text-charcoal text-[11px] font-bold uppercase tracking-widest hover:bg-charcoal hover:text-white transition-colors">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
