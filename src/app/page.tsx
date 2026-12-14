import { Blog } from "@/components/sections/blog";
import { ContactSection } from "@/components/sections/contact";
import { FaqSection } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Industries } from "@/components/sections/industries";
import { HomeProcess } from "@/components/sections/process";
import { ResultsAndReviews } from "@/components/sections/results-and-reviews";
import { ServicesCarousel } from "@/components/sections/services-carousel";
import { UseCases } from "@/components/sections/use-cases";
import { Tools } from "@/components/sections/tools";
import { home } from "@/content/home";

export default function HomePage() {
  return (
    <main id="home">
      <Hero
        home
        eyebrow="AI & Workflow Automation"
        title={
          <>
            Put Busywork on Autopilot.
            <br />
            Grow Faster With AI.
          </>
        }
        text="Combine practical AI agents and reliable workflows to take repetitive tasks off your team’s plate, helping you move faster without sacrificing quality or control."
        ctas={{
          primary: "Book a Discovery Call",
          secondary: { label: "Explore Solutions", href: "#solutions" },
        }}
      />
      <Tools />
      <ServicesCarousel />
      <UseCases id="solutions" animate cols={4} {...home.offload} />
      <HomeProcess />
      <Industries />
      <ResultsAndReviews />
      <ContactSection config="home" defaultService="Not sure yet" />
      <FaqSection home items={home.faqs} />
      <Blog />
    </main>
  );
}
