import React from 'react';

export function PrivacyPage() {
  return (
    <section className="py-5 bg-surface">
      <div className="container py-3" style={{ maxWidth: '880px' }}>
        <div className="sf-card p-4 p-md-5">
          <span className="badge bg-orange-soft text-orange mb-2">PRIVACY</span>
          <h1 className="fw-bold text-navy mb-2">Privacy Policy</h1>
          <p className="small text-muted mb-4">Last Updated: December 2026</p>

          <h5 className="fw-bold text-navy mt-4">1. Information We Collect</h5>
          <p className="text-secondary small lh-lg">
            During registration and active riding, we collect your name, phone number, email,
            residential address, vehicle information, bank/UPI details, and verification documents
            (Aadhaar, PAN, Driving Licence, Vehicle RC, and profile photograph).
          </p>

          <h5 className="fw-bold text-navy mt-4">2. How We Use Your Data</h5>
          <p className="text-secondary small lh-lg">
            Your data is used strictly to verify rider eligibility, assign nearby delivery requests,
            calculate earnings, process weekly bank payouts, and provide customer & rider support.
          </p>

          <h5 className="fw-bold text-navy mt-4">3. Document & Financial Security</h5>
          <p className="text-secondary small lh-lg">
            Identity documents and banking information are stored securely and accessed only by
            authorized verification and payout systems. We never sell rider personal data to third
            parties.
          </p>

          <h5 className="fw-bold text-navy mt-4">4. Rider Controls & Contact</h5>
          <p className="text-secondary small lh-lg mb-0">
            You may contact info@oxro.in anytime for data access, updates, or deletion requests.
          </p>
        </div>
      </div>
    </section>
  );
}
