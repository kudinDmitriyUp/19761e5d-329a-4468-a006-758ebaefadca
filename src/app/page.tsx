"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TagAboutCard from '@/components/sections/about/TagAboutCard';
import FeatureCardFive from '@/components/sections/feature/FeatureCardFive';
import TestimonialCardFour from '@/components/sections/testimonial/TestimonialCardFour';
import MetricCardEight from '@/components/sections/metrics/MetricCardEight';
import ContactInline from '@/components/sections/contact/ContactInline';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { ChefHat, Leaf, Sparkles, Users, Flame } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="small"
      sizing="mediumSizeExtraSmallSpacing"
      background="radialGradient"
      cardStyle="solid-bordered"
      primaryButtonStyle="layered-depth"
      secondaryButtonStyle="solid"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Anadolu"
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765287172184-e56ird5x.jpg"
          logoAlt="Anadolu Turkish Restaurant"
          navItems={[
            { name: "Home", id: "home" },
            { name: "Menu", id: "menu" },
            { name: "About", id: "about" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Reserve Table",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardScroll
          tag="Premium Turkish Cuisine"
          title="Experience Authentic Turkish Dining"
          description="Discover the flavors of Turkey in the heart of Beverly Hills. From traditional kebabs to delicate pastries, we bring Mediterranean elegance to your table."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765287172990-n8btijzv.jpg"
          imageAlt="Luxury Turkish restaurant interior"
          buttons={[
            { text: "View Menu", href: "menu" },
            { text: "Reserve Now", href: "contact" }
          ]}
        />
      </div>

      <div id="menu" data-section="menu">
        <ProductCardTwo
          title="Featured Dishes"
          description="Handcrafted selections from our exclusive Turkish menu, prepared daily with premium ingredients"
          tag="Chef's Recommendations"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground="noInvert"
          gridVariant="three-columns-all-equal-width"
          containerStyle="default"
          products={[
            {
              id: "1",
              brand: "Signature",
              name: "Lamb Shish Kebab",
              price: "$28",
              rating: 5,
              reviewCount: "142",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765287174028-og5c6vyk.jpg",
              imageAlt: "Lamb shish kebab"
            },
            {
              id: "2",
              brand: "Specialty",
              name: "Mezze Platter",
              price: "$32",
              rating: 5,
              reviewCount: "98",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765287174724-uji1krsb.jpg",
              imageAlt: "Turkish mezze appetizer platter"
            },
            {
              id: "3",
              brand: "Dessert",
              name: "Baklava Selection",
              price: "$12",
              rating: 5,
              reviewCount: "187",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765287175510-64q8udag.jpg",
              imageAlt: "Turkish baklava dessert"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TagAboutCard
          tag="Our Story"
          title="Bringing Istanbul to Beverly Hills"
          paragraphs={[
            "Anadolu Turkish Restaurant is a culinary journey through the heart of Turkey. Our chef, trained in traditional Turkish cooking methods, brings authentic flavors and time-honored recipes to Los Angeles.",
            "Every dish is crafted with premium ingredients sourced from trusted suppliers, ensuring the highest quality in every bite. We believe in creating not just meals, but memorable dining experiences that transport you to the streets of Istanbul.",
            "Whether you're celebrating a special occasion or enjoying an intimate dinner, our warm hospitality and exquisite cuisine promise an unforgettable evening."
          ]}
          icon={Flame}
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="ambiance" data-section="ambiance">
        <FeatureCardFive
          title="Why Choose Anadolu"
          description="Premium dining experience with authentic Turkish hospitality"
          tag="Excellence in Dining"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground="noInvert"
          containerStyle="default"
          showIconBoxBackground={true}
          features={[
            { title: "Authentic Recipes", icon: ChefHat },
            { title: "Premium Ingredients", icon: Leaf },
            { title: "Elegant Ambiance", icon: Sparkles },
            { title: "Expert Service", icon: Users }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFour
          title="What Our Guests Say"
          description="Authentic reviews from satisfied diners at Anadolu"
          tag="Guest Testimonials"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell",
              role: "Restaurant Critic",
              company: "Los Angeles Times",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765287177346-u6wlpvuc.png"
            },
            {
              id: "2",
              name: "James Rodriguez",
              role: "Hospitality Director",
              company: "Bevely Hills Events",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765287177932-kn7kjq3m.jpg"
            },
            {
              id: "3",
              name: "Emily Chen",
              role: "Food Blogger",
              company: "LA Eats & Culture",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765287178458-snopc064.jpg"
            },
            {
              id: "4",
              name: "Michael Thompson",
              role: "Business Owner",
              company: "Beverly Hills Ventures",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765287179130-qxsygns9.jpg"
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardEight
          title="A Legacy of Excellence in Turkish Cuisine"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765287176452-q0rz1xxf.jpg"
          imageAlt="Restaurant ambiance and setting"
          metricVariant="border"
          useInvertedBackground="noInvert"
          metrics={[
            { id: "1", value: "15+", title: "Years of Excellence" },
            { id: "2", value: "5000+", title: "Happy Customers Yearly" },
            { id: "3", value: "50+", title: "Signature Dishes" },
            { id: "4", value: "100%", title: "Premium Ingredients" }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactInline
          text="Ready to Experience Turkish Elegance?"
          animationType="entrance-slide"
          inputPlaceholder="Enter your email"
          buttonText="Reserve"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Anadolu"
          columns={[
            {
              items: [
                { label: "Menu", href: "menu" },
                { label: "About Us", href: "about" },
                { label: "Contact", href: "contact" }
              ]
            },
            {
              items: [
                { label: "Hours: Tue-Sun 5PM-11PM", href: "#" },
                { label: "Monday: Closed", href: "#" },
                { label: "Reservations: (310) 555-0147", href: "#" }
              ]
            },
            {
              items: [
                { label: "Beverly Hills, CA", href: "#" },
                { label: "Private Events Welcome", href: "#" },
                { label: "Catering Available", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}