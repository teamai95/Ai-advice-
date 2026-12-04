import { Blog } from "@/components/sections/blog";
import { ContactSection } from "@/components/sections/contact";
import { FaqSection } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Industries } from "@/components/sections/industries";
import { HomeProcess } from "@/components/sections/process";
import { ResultsAndReviews } from "@/components/sections/results-and-reviews";
import { ServicesCarousel } from "@/components/sections/services-carousel";
import { HomeSolutions } from "@/components/sections/solutions";
import { Tools } from "@/components/sections/tools";
import { home } from "@/content/home";

export default function HomePage() {
  return (
    <main id="home">
      <Hero
        home
        eyebrow="AI Automation & Growth Partner"
        title={
          <>
            Put Your Busywork on Autopilot.
            <br />
            Grow Faster with AI.
          </>
        }
        text="We build AI agents, assistant workflows and AI-powered SEO that capture leads, answer customers and handle admin, so your team can focus on work that grows the business."
      />
      <Tools />
      <ServicesCarousel />
      <HomeSolutions />
      <HomeProcess />
      <Industries />
      <ResultsAndReviews />
      <ContactSection />
      <FaqSection home items={home.faqs} />
      <Blog />
    </main>
  );
}
