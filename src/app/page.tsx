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
import { Building2, Phone, Clock } from "lucide-react";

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
        { name: "About", id: "#about" },
        { name: "Features", id: "#features" },
        { name: "Contact", id: "#contact" },
      ]}
      brandName="One Imperial Place"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{ variant: "gradient-bars" }}
      title="One Imperial Place Business Center"
      description="Prime office space and retail outlets located in the heart of Connaught Place, New Delhi. Elevate your business presence at our prestigious address."
      mediaItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/unfocused-background-modern-lobby_1203-1079.jpg", imageAlt: "Modern Lobby" },
        { imageSrc: "http://img.b2bpic.net/free-photo/discussing-results-project_1098-15233.jpg", imageAlt: "Meeting Space" },
        { imageSrc: "http://img.b2bpic.net/free-photo/elegant-businessman-office-table-looking-thoughtfully-window_1098-19179.jpg", imageAlt: "Executive Office" },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Location"
      title="Located at Janpath Road, New Delhi"
      description="Situated in the vibrant core of Connaught Place, One Imperial Place offers unparalleled connectivity and prestige for your business operations."
      subdescription="Our facility provides fully-serviced office spaces and retail outlets designed to meet the dynamic needs of modern professionals."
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
        { title: "Premium Office Suites", description: "Tailored professional workspaces with flexible layouts.", imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-modern-luxury-hotel-office-reception-lounge-hall_105762-1978.jpg" },
        { title: "State-of-the-Art Meeting Rooms", description: "Advanced conferencing tech for seamless collaboration.", imageSrc: "http://img.b2bpic.net/free-photo/meeting-room-interior-modern-office-with-long-wooden-table-chairs-around-it_181624-21722.jpg" },
        { title: "Retail Outlet Services", description: "High-visibility commercial spaces for your brand.", imageSrc: "http://img.b2bpic.net/free-photo/still-life-office-chair-indoors_23-2151108762.jpg" },
      ]}
      title="Our Premier Services"
      description="We offer comprehensive business solutions to help your organization scale successfully in the heart of the capital."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get in Touch"
      description="Join our professional community today. Contact our team for office leasing and facility inquiries."
      inputs={[
        { name: "name", type: "text", placeholder: "Your Name", required: true },
        { name: "email", type: "email", placeholder: "Your Email", required: true },
      ]}
      textarea={{ name: "message", placeholder: "Your inquiry...", rows: 4 }}
      imageSrc="http://img.b2bpic.net/free-photo/facades-with-reflections_1127-2170.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="One Imperial Place"
      columns={[
        {
          title: "Contact Details",          items: [
            { label: "Phone: 011 2334 1234", href: "tel:01123341234" },
            { label: "Hours: Until 8 PM", href: "#" },
            { label: "Janpath Rd, Connaught Place, New Delhi", href: "#" },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}