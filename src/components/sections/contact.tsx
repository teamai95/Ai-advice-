import { ContactArt } from "../art";
import { ContactForm } from "../contact-form";
import { Reveal } from "../reveal";
import { site } from "@/lib/site";

export function ContactSection({ defaultService }: { defaultService?: string }) {
  return (
    <section className="ct" id="contact">
      <ContactArt />
      <div className="wrap cgrid">
        <Reveal className="cl">
          <span className="eyebrow">Get started</span>
          <h2>Let’s Find What AI Can Take Off Your Plate</h2>
          <p className="lead">
            Book a free call or send us a message.
            <br />
            Tell us what slows your team down, and we’ll show you the fastest wins.
            <br />
            We reply within one business day.
          </p>
          <hr className="cdv" />
          <p className="c30">
            30 minutes, no pitch and no pressure. Just a focused look at your workflows.
          </p>
          <ul className="ticks">
            <li>Find your top 3 automation opportunities</li>
            <li>Review your current tools and stack</li>
            <li>Get a ballpark timeline and cost</li>
            <li>See real examples of agents we’ve built</li>
            <li>Leave with clear next steps</li>
          </ul>
          <div className="ci">
            <a href={site.phoneHref}>
              <i>CALL US:</i>
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`}>
              <i>EMAIL US:</i>
              {site.email}
            </a>
          </div>
        </Reveal>
        <ContactForm defaultService={defaultService} />
      </div>
    </section>
  );
}
