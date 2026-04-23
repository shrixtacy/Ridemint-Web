import Link from 'next/link';

export default function Privacy() {
  return (
    <div className="w-full bg-[#F9FAF9] min-h-screen pb-32">
      <div className="w-full border-b border-warm-gray bg-white">
        <div className="max-w-4xl mx-auto px-10 pt-32 pb-16">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-sage mb-6">Legal</h4>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-charcoal mb-8">Privacy Policy</h1>
          <p className="text-charcoal/60 text-sm">Last updated: April 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-10 pt-16">
        <div className="space-y-16">
          
          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">01. Introduction</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>
                At RIDEMINT, accessible from ridemint.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by RIDEMINT and how we use it.
              </p>
              <p>
                If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">02. Information We Collect</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>
                The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Personal Data:</strong> We may ask you to provide us with certain personally identifiable information that can be used to contact or identify you, such as your Email address, First name and last name, and Phone number.</li>
                <li><strong>Usage Data:</strong> We automatically collect information on how the Service is accessed and used. This may include your IP address, browser type, and diagnostic data.</li>
                <li><strong>Financial Data:</strong> We do NOT store your payment card details. All payment processing is securely handled by Razorpay (see "Data Sharing and Third-Party Processors" below).</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">03. How We Use Your Information</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>We use the information we collect in various ways, including to:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Provide, operate, and maintain our Website and Services.</li>
                <li>Process your transactions precisely and securely.</li>
                <li>Send you emails regarding your booking, transaction status, or updates to our policies.</li>
                <li>Find and prevent fraud.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">04. Data Sharing and Third-Party Processors</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>
                We do not sell, trade, or rent Users' personal identification information to others. 
              </p>
              <p>
                <strong>Payment Processing (Razorpay):</strong> We use Razorpay for processing payments securely. We/Razorpay do not store your card data on their servers. The data is encrypted through the Payment Card Industry Data Security Standard (PCI-DSS) when processing the payment. Your purchase transaction data is only used as long as is necessary to complete your purchase transaction. After that is complete, your purchase transaction information is not saved. 
              </p>
              <p>
                Our payment gateway adheres to the standards set by PCI-DSS as managed by the PCI Security Standards Council. For more insight, you may also want to read the terms and conditions of Razorpay on <a href="https://razorpay.com" target="_blank" rel="noopener noreferrer" className="text-forest hover:underline">razorpay.com</a>.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">05. Data Security</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>
                We adopt appropriate data collection, storage, and processing practices and security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information and transaction information stored on our site.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-charcoal/40 mb-6 pb-4 border-b border-warm-gray">06. Grievance Officer</h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
              <p>
                In accordance with Information Technology Act 2000 and rules made there under, the name and contact details of the Grievance Officer are provided below:
              </p>
              <div className="bg-white p-6 border border-warm-gray mt-4">
                <p className="font-semibold mb-1">Grievance Officer Team</p>
                <p>RIDEMINT Technologies</p>
                <p>Email: legal@ridemint.com</p>
                <p>Time: Mon - Fri (9:00 - 18:00 IST)</p>
              </div>
            </div>
          </section>

        </div>

        <div className="mt-20 pt-10 border-t border-warm-gray text-center">
          <p className="text-sm text-charcoal/60 mb-6">Have questions about your data privacy?</p>
          <Link href="/#contact" className="inline-flex px-8 py-4 border border-charcoal text-charcoal text-[11px] font-bold uppercase tracking-widest hover:bg-charcoal hover:text-white transition-colors">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
