import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function TermsPage() {
  return (
    <section className="py-5 bg-surface">
      <div className="container py-3" style={{ maxWidth: '880px' }}>
        <div className="mb-3">
          <Link
            to="/"
            className="small fw-semibold text-navy text-decoration-none d-inline-flex align-items-center gap-1"
          >
            <ArrowLeft size={15} /> Back to Home
          </Link>
        </div>

        <div className="sf-card p-4 p-md-5">
          <span className="badge bg-orange-soft text-orange mb-2">LEGAL</span>
          <h1 className="fw-bold text-navy mb-2">Rider Terms and Conditions</h1>
          <p className="small text-muted mb-4">
            <strong>Effective Date:</strong> December 22, 2026
          </p>

          <p className="text-secondary small lh-lg mb-4">
            Welcome to <strong>OXRO</strong>. These Terms and Conditions apply to all delivery
            riders using our food delivery platform. By registering and accepting delivery orders
            through the application, you agree to follow the terms mentioned below.
          </p>

          <h5 className="fw-bold text-navy mt-4">1. Rider Registration</h5>
          <ul className="text-secondary small lh-lg ps-3">
            <li>Riders must provide accurate personal and contact information.</li>
            <li>Riders must have a valid driving licence (where applicable).</li>
            <li>Riders must provide valid vehicle and identity documents.</li>
            <li>Riders are responsible for keeping their account information updated.</li>
            <li>Riders must not share their login credentials with others.</li>
          </ul>

          <h5 className="fw-bold text-navy mt-4">2. Delivery Responsibilities</h5>
          <ul className="text-secondary small lh-lg ps-3">
            <li>Riders must accept and deliver orders responsibly.</li>
            <li>Food orders must be handled carefully to maintain quality and hygiene.</li>
            <li>Riders should follow the delivery instructions provided by customers.</li>
            <li>Orders must be delivered to the correct customer and address.</li>
            <li>Riders must update the order status correctly through the application.</li>
          </ul>

          <h5 className="fw-bold text-navy mt-4">3. Delivery Timings</h5>
          <ul className="text-secondary small lh-lg ps-3">
            <li>Riders should make reasonable efforts to deliver orders within the estimated delivery time.</li>
            <li>Any unexpected delays, traffic issues, or emergencies should be reported through the app or support team.</li>
            <li>Riders must not intentionally delay or cancel accepted orders.</li>
          </ul>

          <h5 className="fw-bold text-navy mt-4">4. Payment and Earnings</h5>
          <ul className="text-secondary small lh-lg ps-3">
            <li>Rider earnings will be calculated according to the platform&apos;s applicable payment policy.</li>
            <li>Delivery charges, incentives, bonuses, and other payments will be communicated through the application.</li>
            <li>Riders are responsible for verifying their earnings and transaction details.</li>
            <li>Any payment-related disputes should be reported to customer support.</li>
          </ul>

          <h5 className="fw-bold text-navy mt-4">5. Cash on Delivery (COD)</h5>
          <ul className="text-secondary small lh-lg ps-3">
            <li>Riders must collect the correct order amount from customers.</li>
            <li>Cash collected must be recorded accurately in the application.</li>
            <li>Riders must not collect additional unauthorized charges.</li>
            <li>Any cash collection discrepancies must be reported immediately.</li>
          </ul>

          <h5 className="fw-bold text-navy mt-4">6. Rider Conduct</h5>
          <ul className="text-secondary small lh-lg ps-3">
            <li>Riders must communicate politely and professionally with customers and restaurant partners.</li>
            <li>Abusive language, harassment, fraud, or inappropriate behaviour will not be tolerated.</li>
            <li>Riders must not misuse customer information.</li>
            <li>Riders must follow all applicable traffic rules and safety regulations.</li>
          </ul>

          <h5 className="fw-bold text-navy mt-4">7. Account Suspension and Termination</h5>
          <p className="text-secondary small lh-lg mb-2">
            The platform reserves the right to temporarily suspend or permanently deactivate a
            rider account in cases of:
          </p>
          <ul className="text-secondary small lh-lg ps-3">
            <li>Fraudulent activities.</li>
            <li>Repeated order cancellations or delivery complaints.</li>
            <li>Misconduct towards customers or restaurant partners.</li>
            <li>Providing false registration information.</li>
            <li>Violating platform policies or applicable laws.</li>
          </ul>

          <h5 className="fw-bold text-navy mt-4">8. Safety and Responsibility</h5>
          <ul className="text-secondary small lh-lg ps-3">
            <li>Riders must wear appropriate safety equipment, including helmets where required.</li>
            <li>Riders must maintain their vehicles in safe working condition.</li>
            <li>Riders are responsible for their own traffic violations and vehicle-related expenses.</li>
            <li>Riders must not use the application while driving.</li>
          </ul>

          <h5 className="fw-bold text-navy mt-4">9. Privacy and Data Protection</h5>
          <ul className="text-secondary small lh-lg ps-3">
            <li>Riders must keep customer names, phone numbers, addresses, and order details confidential.</li>
            <li>Customer information must only be used for completing assigned deliveries.</li>
            <li>Riders must not share or misuse customer information.</li>
          </ul>

          <h5 className="fw-bold text-navy mt-4">10. Changes to Terms</h5>
          <p className="text-secondary small lh-lg">
            The platform reserves the right to update these Terms and Conditions when necessary.
            Riders will be informed of significant changes through the application.
          </p>

          <h5 className="fw-bold text-navy mt-4">11. Agreement and Acceptance</h5>
          <p className="text-secondary small lh-lg">
            By clicking the <strong>&quot;I Agree&quot;</strong> button or using the rider
            application, you confirm that you have read, understood, and agreed to these Terms and
            Conditions.
          </p>

          <div className="p-3 rounded-3 bg-surface border small text-navy fw-semibold mt-4">
            For support or assistance, please contact our Rider Support Team at{' '}
            <a
              href="mailto:info@oxro.in"
              className="text-orange text-decoration-none"
            >
              info@oxro.in
            </a>
            .
          </div>
        </div>
      </div>
    </section>
  );
}
