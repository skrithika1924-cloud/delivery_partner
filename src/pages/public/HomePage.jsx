import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  CreditCard,
  Eye,
  FileCheck,
  Headphones,
  Mail,
  Navigation,
  Send,
  ShieldCheck,
  Smartphone,
  Star,
  TrendingUp,
  UserPlus,
  Wallet,
} from 'lucide-react';
import { PUBLIC_FAQS, TESTIMONIALS } from '../../data/dummyData';
import { supportService } from '../../services/supportService';

const HERO_SLIDES = [
  {
    src: '/images/hero-rider.jpg',
    alt: 'OXRO delivery rider standing beside scooter with delivery bag',
  },
  {
    src: '/images/hero-rider-2.jpg',
    alt: 'OXRO delivery rider handing over a sealed parcel to a smiling customer',
  },
  {
    src: '/images/hero-rider-3.jpg',
    alt: 'OXRO delivery rider on an electric scooter checking navigation route',
  },
];

const WHY_JOIN_ITEMS = [
  {
    icon: Clock,
    title: 'Flexible Working Hours',
    description: 'Choose morning, evening, or weekend slots whenever it fits your day.',
  },
  {
    icon: Wallet,
    title: 'Weekly Payments',
    description: 'Automated bank payouts every Monday with clear trip breakdowns.',
  },
  {
    icon: TrendingUp,
    title: 'Attractive Earnings',
    description: 'Base delivery fees, distance pay, peak-hour surge bonuses, and tips.',
  },
  {
    icon: UserPlus,
    title: 'Simple Onboarding',
    description: 'Quick guided onboarding with fast document verification.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    description: 'Responsive rider support for order issues and on-road assistance.',
  },
  {
    icon: Navigation,
    title: 'Work Near Your Home',
    description: 'Smart zone matching keeps trips close to your neighborhood.',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: 'Apply as a Rider',
    description: 'Share your contact details, city zone, and preferred vehicle type.',
  },
  {
    step: 2,
    title: 'Submit Your Documents',
    description: 'Provide Aadhaar, PAN, Driving Licence, Vehicle RC, and bank details.',
  },
  {
    step: 3,
    title: 'Complete Verification',
    description: 'Our onboarding team reviews your profile within 24–48 hours.',
  },
  {
    step: 4,
    title: 'Start Receiving Orders',
    description: 'Go online in your local zone and accept nearby delivery requests.',
  },
  {
    step: 5,
    title: 'Deliver and Earn',
    description: 'Complete deliveries on your schedule and receive weekly payouts.',
  },
];

const REQUIREMENTS_LIST = [
  {
    icon: BadgeCheck,
    title: 'Valid Driving Licence',
    subtitle: 'Required for bikes & scooters (not required for bicycles).',
  },
  {
    icon: FileCheck,
    title: 'Valid Vehicle Documents',
    subtitle: 'Active Vehicle Registration Certificate (RC).',
  },
  {
    icon: ShieldCheck,
    title: 'Identity Proof',
    subtitle: 'Government-issued Aadhaar Card and PAN Card.',
  },
  {
    icon: CreditCard,
    title: 'Bank Account',
    subtitle: 'Personal bank account with IFSC or UPI for weekly payouts.',
  },
  {
    icon: Smartphone,
    title: 'Smartphone with Internet',
    subtitle: 'Android or iOS phone with mobile data and GPS.',
  },
];

export function HomePage() {
  const [heroSlide, setHeroSlide] = useState(0);
  const [heroMobile, setHeroMobile] = useState('');
  const [submittingHeroMobile, setSubmittingHeroMobile] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [hoursPerWeek, setHoursPerWeek] = useState(35);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    message: '',
  });
  const [sendingContact, setSendingContact] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const illustrativeWeekly = Math.round(hoursPerWeek * 270);
  const illustrativeMonthly = illustrativeWeekly * 4;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleHeroStart = async (e) => {
    e.preventDefault();
    const cleaned = heroMobile.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleaned)) {
      toast.error('Please enter a valid 10-digit mobile number.');
      return;
    }
    setSubmittingHeroMobile(true);
    try {
      const res = await supportService.submitContactForm({
        name: 'Quick Rider Lead',
        email: 'oxroprivateltd2026@gmail.com',
        phone: `+91 ${cleaned}`,
        subject: `OXRO Quick Rider Lead: +91 ${cleaned}`,
        message: `Rider requested an onboarding callback from the hero form (+91 ${cleaned}).`,
      });
      if (res.deliveredVia === 'email') {
        toast.success(`Thanks! Your number (+91 ${cleaned}) has been sent to our team.`);
      } else if (res.deliveredVia === 'activation_required') {
        toast.info(
          'Activation email sent to oxroprivateltd2026@gmail.com! Click "Activate Form" in Gmail once.'
        );
      } else {
        toast.info('Saved locally. Opening your email app to send directly to OXRO.');
        window.location.href = res.mailtoUrl;
      }
      setHeroMobile('');
    } finally {
      setSubmittingHeroMobile(false);
    }
  };

  const handleQuickContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      toast.error('Please fill in your name, email, and message.');
      return;
    }
    setSendingContact(true);
    try {
      const res = await supportService.submitContactForm({
        ...contactForm,
        subject: `OXRO Contact Form: ${contactForm.name.trim()}`,
      });
      if (res.deliveredVia === 'email') {
        toast.success('Message sent to oxroprivateltd2026@gmail.com! We will reply shortly.');
      } else if (res.deliveredVia === 'activation_required') {
        toast.info(
          'Activation email sent to oxroprivateltd2026@gmail.com! Click "Activate Form" in Gmail once.'
        );
      } else {
        toast.info('Saved locally. Opening your email client to finish sending.');
        window.location.href = res.mailtoUrl;
      }
      setContactForm({ name: '', email: '', phone: '', city: '', message: '' });
    } finally {
      setSendingContact(false);
    }
  };

  return (
    <>
      {/* 1. Hero Section (600px Full-Width 3-Image 3s Background Slideshow) */}
      <section className="sf-hero" id="home">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`sf-hero-bg-slide ${idx === heroSlide ? 'active' : ''}`}
          />
        ))}
        <div className="sf-hero-overlay" aria-hidden="true" />

        <div className="container sf-hero-content">
          <div className="animate-fade-up" style={{ maxWidth: '560px' }}>
            <h1 className="sf-hero-title text-white mb-3">
              Deliver with Us.
              <br />
              Earn on Your Schedule.
            </h1>

            <p className="fs-5 text-white mb-4" style={{ maxWidth: '460px', opacity: 0.9 }}>
              Flexible hours, reliable weekly payouts, and deliveries near you.
            </p>

            <form className="sf-hero-join-card" onSubmit={handleHeroStart}>
              <h2 className="h4 fw-bold text-white mb-3">Join and start earning</h2>

              <div className="d-flex flex-column flex-sm-row gap-2 gap-sm-3 mb-2">
                <div className="sf-hero-phone-box">
                  <span className="sf-hero-phone-code">+91</span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    className="sf-hero-phone-input"
                    placeholder="Enter mobile number"
                    aria-label="Enter mobile number"
                    value={heroMobile}
                    onChange={(e) => setHeroMobile(e.target.value.replace(/\D/g, ''))}
                  />
                </div>
                <button
                  type="submit"
                  disabled={submittingHeroMobile}
                  className="btn btn-hero-white"
                >
                  {submittingHeroMobile ? 'Submitting...' : 'Get started'}
                </button>
              </div>

              <div className="small text-white" style={{ opacity: 0.8, fontSize: '0.78rem' }}>
                By continuing, you agree to be contacted by OXRO &amp; its affiliates*
              </div>
            </form>
          </div>
        </div>

        <div className="sf-hero-dots" aria-label="Hero slide indicators">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show slide ${idx + 1}`}
              className={`sf-hero-dot ${idx === heroSlide ? 'active' : ''}`}
              onClick={() => setHeroSlide(idx)}
            />
          ))}
        </div>
      </section>

      {/* 2. Why Join Us / Benefits Section (Zomato-Style AI Photo + Clean Editorial List) */}
      <section className="py-5" id="benefits">
        <div className="container py-lg-4">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '580px' }}>
            <span className="text-uppercase small fw-bold text-orange">Why Join OXRO</span>
            <h2 className="fw-bold display-6 text-navy mt-1 mb-2">
              Built Around Rider Freedom
            </h2>
            <p className="text-secondary mb-0">
              Choose when you ride, stay close to home, and enjoy predictable Monday payouts.
            </p>
          </div>

          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <div className="sf-rider-photo-card">
                <img
                  src="/images/rider-freedom.jpg"
                  alt="Smiling OXRO delivery partner beside an electric scooter"
                />
                <div className="sf-rider-photo-bar">
                  <div className="row text-center g-2">
                    <div className="col-4">
                      <div className="fw-bold text-white">0%</div>
                      <div className="text-white-50" style={{ fontSize: '0.72rem' }}>
                        Joining Fee
                      </div>
                    </div>
                    <div className="col-4 border-start border-end border-white border-opacity-10">
                      <div className="fw-bold" style={{ color: '#ff9f43' }}>
                        Weekly
                      </div>
                      <div className="text-white-50" style={{ fontSize: '0.72rem' }}>
                        Mon Payouts
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="fw-bold text-white">24 hrs</div>
                      <div className="text-white-50" style={{ fontSize: '0.72rem' }}>
                        Fast KYC
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="row g-3">
                {WHY_JOIN_ITEMS.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <div className="col-sm-6" key={item.title}>
                      <div className="sf-benefit-clean h-100">
                        <div className="d-flex align-items-start gap-3">
                          <span className="sf-benefit-icon">
                            <IconComp size={20} />
                          </span>
                          <div>
                            <h6 className="fw-bold text-navy mb-1">{item.title}</h6>
                            <p className="text-secondary small mb-0 lh-base">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 ps-2">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  className="fw-semibold text-orange text-decoration-none d-inline-flex align-items-center gap-2"
                >
                  Partner with OXRO today <ArrowRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How It Works Section */}
      <section className="py-5 bg-surface" id="how-it-works">
        <div className="container py-lg-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <span className="text-uppercase small fw-bold text-orange">Simple Process</span>
              <h2 className="fw-bold display-6 text-navy mt-1 mb-3">
                Get Started in 5 Easy Steps
              </h2>
              <p className="text-secondary mb-4">
                Go from onboarding inquiry to your first neighborhood delivery in five clear steps.
              </p>
              <div className="rounded-4 overflow-hidden border bg-white mb-4">
                <img
                  src="/images/how-it-works.jpg"
                  alt="OXRO delivery route illustration"
                  className="img-fluid w-100 object-fit-cover"
                  style={{ maxHeight: '290px' }}
                />
              </div>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="fw-semibold text-orange text-decoration-none d-inline-flex align-items-center gap-2"
              >
                Reach out to get started <ArrowRight size={17} />
              </a>
            </div>

            <div className="col-lg-7">
              <div className="sf-card p-4 p-md-5">
                {HOW_IT_WORKS_STEPS.map((item) => (
                  <div className="sf-timeline-item" key={item.step}>
                    <span className="sf-timeline-badge">{item.step}</span>
                    <h6 className="fw-bold text-navy mb-1">{item.title}</h6>
                    <p className="small text-secondary mb-0 lh-base">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Earning Potential Section */}
      <section className="py-5 bg-navy-gradient text-white" id="earnings">
        <div className="container py-lg-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="sf-hero-kicker mb-2">Earning Potential</span>
              <h2 className="fw-bold display-6 mb-3">Clear, Transparent Weekly Payouts</h2>
              <p className="text-white-50 mb-4">
                Every completed order includes a base fee, distance pay, and 100% of customer tips.
                Preview illustrative weekly scenarios below.
              </p>

              <div className="d-flex flex-column gap-3 mb-4">
                <div className="d-flex justify-content-between align-items-center py-3 border-bottom border-white border-opacity-10">
                  <div>
                    <div className="fw-semibold">Part-Time (~20 hrs/wk)</div>
                    <div className="small text-white-50">Morning or evening slots</div>
                  </div>
                  <div className="text-end">
                    <div className="fs-5 fw-bold text-orange">₹5,400 / wk*</div>
                    <div className="small text-white-50">~₹21,600 / mo*</div>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center py-3 border-bottom border-white border-opacity-10">
                  <div>
                    <div className="fw-semibold">Full-Time (~40 hrs/wk)</div>
                    <div className="small text-white-50">Regular daily riding hours</div>
                  </div>
                  <div className="text-end">
                    <div className="fs-5 fw-bold text-white">₹10,800 / wk*</div>
                    <div className="small text-white-50">~₹43,200 / mo*</div>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center py-3">
                  <div>
                    <div className="fw-semibold">Peak Pro (50+ hrs/wk)</div>
                    <div className="small text-white-50">Includes weekend & dinner rush</div>
                  </div>
                  <div className="text-end">
                    <div className="fs-5 fw-bold text-orange">₹14,200 / wk*</div>
                    <div className="small text-white-50">~₹56,800 / mo*</div>
                  </div>
                </div>
              </div>

              <p className="small text-white-50 mb-0">
                *Figures shown are illustrative examples only and are not guaranteed earnings.
              </p>
            </div>

            <div className="col-lg-6">
              <div className="bg-white text-navy rounded-4 p-4 p-md-5 shadow">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold mb-0">Earnings Estimator</h5>
                  <span className="badge bg-orange-soft text-orange">Illustrative</span>
                </div>

                <label htmlFor="hoursRange" className="form-label fw-semibold small text-secondary">
                  Weekly Active Hours: <span className="text-navy fw-bold">{hoursPerWeek} hrs</span>
                </label>
                <input
                  id="hoursRange"
                  type="range"
                  className="form-range mb-4"
                  min="10"
                  max="60"
                  step="5"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                />

                <div className="row g-3 mb-4">
                  <div className="col-6">
                    <div className="p-3 rounded-3 bg-surface border">
                      <div className="small text-muted">Est. Weekly*</div>
                      <div className="fs-3 fw-bold text-orange">
                        ₹{illustrativeWeekly.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="p-3 rounded-3 bg-surface border">
                      <div className="small text-muted">Est. Monthly*</div>
                      <div className="fs-3 fw-bold text-navy">
                        ₹{illustrativeMonthly.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                </div>

                <ul className="list-unstyled small text-secondary d-flex flex-column gap-2 mb-4">
                  <li className="d-flex align-items-center gap-2">
                    <CheckCircle2 size={16} className="text-success flex-shrink-0" />
                    Base fee + ₹12/km distance pay beyond 2 km
                  </li>
                  <li className="d-flex align-items-center gap-2">
                    <CheckCircle2 size={16} className="text-success flex-shrink-0" />
                    Weekend & dinner rush surge incentives
                  </li>
                  <li className="d-flex align-items-center gap-2">
                    <CheckCircle2 size={16} className="text-success flex-shrink-0" />
                    100% of customer tips credited directly
                  </li>
                </ul>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  className="btn btn-orange w-100 py-3"
                >
                  Contact Onboarding Team
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Requirements Section */}
      <section className="py-5" id="requirements">
        <div className="container py-lg-4">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '560px' }}>
            <span className="text-uppercase small fw-bold text-orange">Eligibility</span>
            <h2 className="fw-bold display-6 text-navy mt-1 mb-2">What You Need to Join</h2>
            <p className="text-secondary mb-0">
              Keep these five basic documents ready for quick onboarding verification.
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            {REQUIREMENTS_LIST.map((req) => {
              const IconComp = req.icon;
              return (
                <div className="col-md-6 col-lg-4" key={req.title}>
                  <div className="sf-card p-4 h-100 d-flex align-items-start gap-3">
                    <div className="sf-icon-box">
                      <IconComp size={21} />
                    </div>
                    <div>
                      <h6 className="fw-bold text-navy mb-1">{req.title}</h6>
                      <p className="small text-secondary mb-0 lh-base">{req.subtitle}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. About Oxro Section (Balanced Editorial Story + Mission/Vision Split) */}
      <section className="py-5 bg-surface" id="about">
        <div className="container py-lg-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="text-uppercase small fw-bold text-orange">About OXRO</span>
              <h2 className="fw-bold display-6 text-navy mt-1 mb-3">
                Built for Riders Who Keep Cities Moving
              </h2>
              <p className="text-secondary lh-lg mb-4">
                Founded to simplify hyperlocal delivery, OXRO connects local stores, pharmacies,
                and restaurants with independent riders who value transparent payouts, smart route
                matching, and flexible working hours.
              </p>

              <div className="row g-3 mb-4">
                <div className="col-sm-6">
                  <div className="bg-white rounded-4 p-4 border h-100">
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <span className="sf-benefit-icon" style={{ width: 36, height: 36, borderRadius: 10 }}>
                        <Compass size={18} />
                      </span>
                      <h6 className="fw-bold text-navy mb-0">Our Mission</h6>
                    </div>
                    <p className="small text-secondary mb-0 lh-base">
                      Fair, transparent earnings paired with simple onboarding and neighborhood-first
                      dispatch.
                    </p>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="bg-white rounded-4 p-4 border h-100">
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <span className="sf-benefit-icon" style={{ width: 36, height: 36, borderRadius: 10 }}>
                        <Eye size={18} />
                      </span>
                      <h6 className="fw-bold text-navy mb-0">Our Vision</h6>
                    </div>
                    <p className="small text-secondary mb-0 lh-base">
                      Sustainable livelihoods, dependable on-road support, and tools built around
                      rider time.
                    </p>
                  </div>
                </div>
              </div>

              <div className="d-flex flex-wrap align-items-center gap-4 pt-2 border-top">
                <div>
                  <div className="fs-5 fw-bold text-navy">18,000+</div>
                  <div className="small text-muted">Active Riders</div>
                </div>
                <div className="vr d-none d-sm-block" />
                <div>
                  <div className="fs-5 fw-bold text-orange">28+</div>
                  <div className="small text-muted">Cities Across India</div>
                </div>
                <div className="vr d-none d-sm-block" />
                <div>
                  <div className="fs-5 fw-bold text-navy">4.8 ★</div>
                  <div className="small text-muted">Rider Satisfaction</div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="sf-rider-photo-card bg-white">
                <img
                  src="/images/hero-rider-2.jpg"
                  alt="OXRO delivery partner handing over parcel"
                  style={{ height: '470px' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Testimonials Section */}
      <section className="py-5" id="testimonials">
        <div className="container py-lg-4">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '560px' }}>
            <span className="text-uppercase small fw-bold text-orange">Rider Stories</span>
            <h2 className="fw-bold display-6 text-navy mt-1 mb-2">Loved by Delivery Partners</h2>
            <p className="text-secondary mb-0">
              Stories from riders delivering every day across neighborhoods with OXRO.
            </p>
          </div>

          <div className="row g-4">
            {TESTIMONIALS.map((item) => (
              <div className="col-md-4" key={item.id}>
                <div className="sf-card sf-card-hover p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex align-items-center gap-1 text-warning mb-3">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star key={idx} size={15} fill="currentColor" />
                      ))}
                    </div>
                    <p className="text-secondary lh-lg mb-4">“{item.quote}”</p>
                  </div>
                  <div className="d-flex align-items-center gap-3 pt-3 border-top">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="rounded-circle object-fit-cover"
                      style={{ width: 46, height: 46 }}
                    />
                    <div>
                      <div className="fw-bold text-navy small">{item.name}</div>
                      <div className="small text-muted">
                        {item.city} • {item.vehicle}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Clean Minimalist FAQ Section */}
      <section className="py-5 bg-surface" id="faq">
        <div className="container py-lg-4">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '560px' }}>
            <span className="text-uppercase small fw-bold text-orange">FAQ</span>
            <h2 className="fw-bold display-6 text-navy mt-1 mb-2">Frequently Asked Questions</h2>
            <p className="text-secondary mb-0">
              Clear answers on onboarding, weekly payouts, schedules, and documents.
            </p>
          </div>

          <div className="mx-auto sf-card overflow-hidden" style={{ maxWidth: '780px' }}>
            {PUBLIC_FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div className="sf-faq-item" key={index}>
                  <button
                    type="button"
                    className="w-100 text-start btn border-0 bg-white p-4 d-flex justify-content-between align-items-center fw-semibold text-navy"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={19}
                      className="text-orange flex-shrink-0 ms-3"
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-secondary small lh-lg bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Contact Section (Centered Editorial Header + Unified Split Card) */}
      <section className="py-5" id="contact">
        <div className="container py-lg-4">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '560px' }}>
            <span className="text-uppercase small fw-bold text-orange">Contact Us</span>
            <h2 className="fw-bold display-6 text-navy mt-1 mb-2">Partner with OXRO</h2>
            <p className="text-secondary mb-0">
              Questions about onboarding, payouts, or active cities? Send us a quick message.
            </p>
          </div>

          <div className="sf-contact-card overflow-hidden mx-auto" style={{ maxWidth: '1000px' }}>
            <div className="row g-0">
              <div className="col-lg-5 bg-navy text-white p-4 p-lg-5 d-flex flex-column justify-content-center">
                <div>
                  <span className="sf-hero-kicker mb-2">Rider Support</span>
                  <h4 className="fw-bold mb-3">Onboarding Desk</h4>
                  <p className="small text-white-50 lh-lg mb-4">
                    Our city support team is available seven days a week to help you get started on
                    the road.
                  </p>

                  <div className="d-flex flex-column gap-3">
                    <div className="d-flex align-items-center gap-3">
                      <span className="sf-icon-box-glass">
                        <Mail size={18} />
                      </span>
                      <div>
                        <div className="small text-white-50">Email</div>
                        <a
                          href="mailto:info@oxro.in"
                          className="fw-semibold small text-white text-decoration-none"
                        >
                          info@oxro.in
                        </a>
                      </div>
                    </div>

                    <div className="d-flex align-items-center gap-3">
                      <span className="sf-icon-box-glass">
                        <CalendarClock size={18} />
                      </span>
                      <div>
                        <div className="small text-white-50">Support Hours</div>
                        <div className="fw-semibold small">Mon – Sun, 7:00 AM – 11:00 PM</div>
                      </div>
                    </div>

                    <div className="d-flex align-items-center gap-3">
                      <span className="sf-icon-box-glass">
                        <Award size={18} />
                      </span>
                      <div>
                        <div className="small text-white-50">Address</div>
                        <div className="fw-semibold small">Salem, Tamil Nadu, India</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-7 p-4 p-lg-5 bg-white">
                <h5 className="fw-bold text-navy mb-1">Send Us a Message</h5>
                <p className="text-secondary small mb-4">
                  Share your city and question below.
                </p>

                <form onSubmit={handleQuickContactSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-navy">Full Name *</label>
                      <input
                        type="text"
                        className="form-control sf-input-clean"
                        placeholder="Enter your name"
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, name: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-navy">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        className="form-control sf-input-clean"
                        placeholder="you@example.com"
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, email: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-navy">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        className="form-control sf-input-clean"
                        placeholder="+91 98765 43210"
                        value={contactForm.phone}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, phone: e.target.value })
                        }
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-navy">City</label>
                      <input
                        type="text"
                        className="form-control sf-input-clean"
                        placeholder="Salem, Tamil Nadu"
                        value={contactForm.city}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, city: e.target.value })
                        }
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-semibold text-navy">Message *</label>
                      <textarea
                        rows="3"
                        className="form-control sf-input-clean"
                        placeholder="How can our rider support team help you?"
                        value={contactForm.message}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, message: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="col-12 pt-1">
                      <button
                        type="submit"
                        disabled={sendingContact}
                        className="btn btn-orange px-4 py-2 d-inline-flex align-items-center gap-2"
                      >
                        <Send size={17} />
                        {sendingContact ? 'Sending...' : 'Send Message'}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
