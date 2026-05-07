"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Building2 } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="largeSmall"
        background="fluid"
        cardStyle="solid"
        primaryButtonStyle="flat"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="One Imperial Place"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "gradient-bars",
      }}
      title="Your Premier Business Address"
      description="Experience excellence at One Imperial Place. High-end executive suites, state-of-the-art facilities, and professional support in a prime location."
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/unfocused-background-modern-lobby_1203-1079.jpg",
          imageAlt: "Luxury Office Reception",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/discussing-results-project_1098-15233.jpg",
          imageAlt: "Modern Coworking Space",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-chairs-circle-used-aa-group-meeting-with-people-therapist-office-with-furniture-designed-therapy-session-against-alcoholism-drug-addiction-rehab-space_482257-30614.jpg",
          imageAlt: "Corporate Building Exterior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-businessman-office-table-looking-thoughtfully-window_1098-19179.jpg",
          imageAlt: "Executive Workspace",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-businessman-window-3_1262-1485.jpg",
          imageAlt: "Business Conference Area",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="About Us"
      title="Excellence in Every Detail"
      description="One Imperial Place is designed to elevate your professional standards. We provide more than just office space—we create environments where your business can thrive, innovate, and grow."
      subdescription="With over 20 years of experience in high-end commercial real estate, our dedicated team ensures your business has the support it deserves to reach new heights."
      icon={Building2}
      imageSrc="http://img.b2bpic.net/free-photo/business-meeting-cafe_53876-15162.jpg"
      mediaAnimation="opacity"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "High-Speed Connectivity",
          description: "Enterprise-grade fiber internet with redundant backup systems.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-modern-luxury-hotel-office-reception-lounge-hall_105762-1978.jpg",
          imageAlt: "Connectivity",
        },
        {
          title: "Professional Support",
          description: "Dedicated receptionist, secretarial services, and on-site IT support.",
          imageSrc: "http://img.b2bpic.net/free-photo/meeting-room-interior-modern-office-with-long-wooden-table-chairs-around-it_181624-21722.jpg",
          imageAlt: "Support",
        },
        {
          title: "Modern Conference Rooms",
          description: "Fully equipped meeting rooms with integrated AV technology.",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-office-chair-indoors_23-2151108762.jpg",
          imageAlt: "Rooms",
        },
      ]}
      title="World-Class Amenities"
      description="Everything you need to run your business efficiently, under one roof."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="A Legacy of Success"
      tag="Our Impact"
      metrics={[
        {
          id: "m1",
          value: "150+",
          description: "Satisfied Clients",
        },
        {
          id: "m2",
          value: "20+",
          description: "Years Experience",
        },
        {
          id: "m3",
          value: "5k+",
          description: "Events Hosted",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          handle: "@sarahj",
          testimonial: "The best decision we made for our business growth.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-mature-businessman-looking-away_23-2147955371.jpg",
        },
        {
          id: "2",
          name: "Michael Chen",
          handle: "@mchen",
          testimonial: "Exceptional service and beautiful office spaces.",
          imageSrc: "http://img.b2bpic.net/free-photo/content-beautiful-businesswoman-standing-window_1262-1778.jpg",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          handle: "@emilyr",
          testimonial: "Professional, clean, and perfectly located.",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-businesman-summer-city_1157-18994.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          handle: "@davidk",
          testimonial: "The support staff is absolutely incredible.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg",
        },
        {
          id: "5",
          name: "Laura Smith",
          handle: "@lauras",
          testimonial: "A truly modern business environment.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-psychologist-sitting-office_1098-21011.jpg",
        },
        {
          id: "6",
          name: "Mark Wilson",
          handle: "@markw",
          testimonial: "Unbeatable amenities and networking opportunities.",
          imageSrc: "http://img.b2bpic.net/free-photo/senior-businessman-outside-modern-office-building_1139-1076.jpg",
        },
      ]}
      title="Trusted by Professionals"
      description="Hear what our tenants have to say about their experience at One Imperial Place."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "TechCorp",
        "InnovateLab",
        "GrowthCo",
        "StartupXYZ",
        "GlobalSolutions",
        "DesignPeak",
        "NextGen",
      ]}
      title="Our Valued Partners"
      description="Joining a community of industry leaders."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Are there parking facilities?",
          content: "Yes, we offer secure on-site parking for all our tenants.",
        },
        {
          id: "f2",
          title: "Do you offer virtual offices?",
          content: "Yes, we have a range of virtual office solutions available.",
        },
        {
          id: "f3",
          title: "What are the lease terms?",
          content: "Our lease terms are flexible, ranging from month-to-month to multi-year.",
        },
      ]}
      sideTitle="Common Questions"
      sideDescription="Everything you need to know about our business center."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get in Touch"
      description="Ready to secure your new office? Contact our leasing team today."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "How can we help you?",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/facades-with-reflections_1127-2170.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="One Imperial Place"
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Use",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
