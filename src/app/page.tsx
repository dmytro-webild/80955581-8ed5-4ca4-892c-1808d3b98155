"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="small"
        sizing="medium"
        background="floatingGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Lawn By Moe"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Meticulous Lawn & Tree Care"
      description="Professional tree removal, lawn maintenance, and expert landscaping with a focus on thorough cleanup. We treat every yard like it's our own."
      testimonials={[
        {
          name: "Local Resident",
          handle: "@client",
          testimonial: "Most important they did proper cleanup on job is done.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/caucasian-male-giving-note-african-american-male-park_181624-17026.jpg",
        },
        {
          name: "Mark S.",
          handle: "@mark_s",
          testimonial: "Very professional and accurate work.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/distracted-man-with-map-sunset_1153-408.jpg",
        },
        {
          name: "Sarah L.",
          handle: "@sarah_l",
          testimonial: "Hardworking team, quick cleanup and great results.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/colleagues-work-having-lunch_23-2148894055.jpg",
        },
        {
          name: "James P.",
          handle: "@jamesp",
          testimonial: "They go above and beyond expectations.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/workers-taking-break-outdoors_23-2147562552.jpg",
        },
        {
          name: "Linda W.",
          handle: "@linda_w",
          testimonial: "Always on time and very affordable.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-men-working-project_23-2148920575.jpg",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/asian-man-cutting-trees-using-electrical-chainsaw_1150-5896.jpg"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-attractive-caucasian-smiling-woman_93675-135824.jpg",
          alt: "Portrait of attractive caucasian smiling woman",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-handsome-confident-stylish-hipster-lambersexual-modelmodern-man-dressed-white-shirt-fashion-male-posing-street-background-near-skyscrapers-sunglasses_158538-20763.jpg",
          alt: "Portrait of handsome confident stylish hipster",
        },
        {
          src: "http://img.b2bpic.net/free-photo/joyful-happy-student-guy-calling-phone-park_1262-20582.jpg",
          alt: "Joyful happy student guy calling on phone",
        },
        {
          src: "http://img.b2bpic.net/free-photo/sign-handsome-doodle-filter-occupation_1134-980.jpg",
          alt: "sign handsome doodle filter occupation",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-outdoors-portrait-young-attractive-bearded-caucasian-male-gardener-blue-t-shirt-smiling-camera-planting-seeds-garden-watering-plants_176420-19925.jpg",
          alt: "Close up outdoors portrait of young gardener",
        },
      ]}
      avatarText="Trusted by 50+ local neighbors"
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Built on Professionalism and Hard Work"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "Tree Removal",
          description: "Professional and accurate removal services.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-cutting-plant-leaves_23-2148905236.jpg",
        },
        {
          title: "Lawn Care",
          description: "Expert mowing, trimming, and maintenance.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-young-serious-bearded-man-blue-y-shirt-gloves-concentrated-working-garden-planting-sprouts-flowerpot-gardener-spending-day-his-countryside-house_176420-19926.jpg",
        },
        {
          title: "Garden & Backyard",
          description: "Total restoration for your outdoor space.",
          imageSrc: "http://img.b2bpic.net/free-photo/brown-wooden-bench-near-green-plants_250224-381.jpg",
        },
      ]}
      title="Our Professional Services"
      description="Comprehensive outdoor solutions to keep your property looking its best year-round."
    />
  </div>

  <div id="highlights" data-section="highlights">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          value: "38+",
          title: "Happy Clients",
          description: "Satisfied homeowners served.",
          imageSrc: "http://img.b2bpic.net/free-photo/people-drinking-coffee-spacious-cafeteria_23-2150424010.jpg",
        },
        {
          id: "2",
          value: "100%",
          title: "Cleanup Guarantee",
          description: "We leave your space better than we found it.",
          imageSrc: "http://img.b2bpic.net/free-photo/darkhaired-man-using-portable-powered-leaf-blower-blow-beveled-leaves-from-footpath-back-yard_7502-10567.jpg",
        },
        {
          id: "3",
          value: "5+",
          title: "Years Experience",
          description: "Years of dedication to local lawns.",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-gardening-composition-table_23-2148223987.jpg",
        },
      ]}
      title="Why Choose Lawn By Moe"
      description="Proven results that speak for themselves."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "John Doe",
          role: "Homeowner",
          testimonial: "Very professional and accurate work.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-smiling-curly-woman-showing-devil-horns-sign_74855-3963.jpg",
        },
        {
          id: "2",
          name: "Jane Smith",
          role: "Gardener",
          testimonial: "Hardworking team, quick cleanup.",
          imageSrc: "http://img.b2bpic.net/free-photo/kids-learnign-about-environment_23-2149176587.jpg",
        },
        {
          id: "3",
          name: "Alex R.",
          role: "Local",
          testimonial: "They go above and beyond expectations.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-beautiful-dark-skinned-bearded-caucasian-farmer-smiling-working-garden-collects-lettuce-leaves-getting-ready-evening-meetup-with-friends-his-house_176420-19898.jpg",
        },
        {
          id: "4",
          name: "Sam B.",
          role: "Homeowner",
          testimonial: "Always on time and very affordable.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-caucasian-girl-with-headphones-laughing-autumn-garden-blonde-female-student-posing-with-book-smiling_197531-25999.jpg",
        },
        {
          id: "5",
          name: "Misty K.",
          role: "Client",
          testimonial: "Excellent service and results.",
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-woman-cute-clothes-reaching-plants-greenhouse_197531-12329.jpg",
        },
      ]}
      title="What Our Clients Say"
      description="Trusted by your local neighbors."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you handle tree removal?",
          content: "Yes, our team is professionally trained for tree removal.",
        },
        {
          id: "f2",
          title: "How do you handle cleanup?",
          content: "We ensure every site is thoroughly cleaned once the job is finished.",
        },
        {
          id: "f3",
          title: "Do you provide quotes?",
          content: "We offer fair and affordable quotes for all projects.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Get clear answers about our services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "HomeOwner Association",
        "Local Property Group",
        "Community Board",
        "Neighborhood Watch",
        "Green Living Alliance",
        "City Beautification",
        "Tree Maintenance Inc",
      ]}
      title="Trusted Local Partner"
      description="Reliable services for homeowners everywhere."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      text="Ready to transform your backyard? Get in touch today for a professional quote."
      buttons={[
        {
          text: "Call Now",
          href: "tel:5550123",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Lawn By Moe"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
