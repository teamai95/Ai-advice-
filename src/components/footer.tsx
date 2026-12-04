import Link from "next/link";
import { LogoMark } from "./art";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer>
      <div className="wrap ft">
        <div className="fl2">
          <Link href="/" className="flogo" aria-label="Aii Advice home">
            <LogoMark />
          </Link>
          <h3 className="ftag">Less Busywork. More Business.</h3>
          <p className="fdesc">{site.description}</p>
          <div className="fcta">
            <Link href="/contact" className="fb fw">
              Book a Free Strategy Call
            </Link>
            <a href={site.phoneHref} className="fb">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="fb">
              {site.email}
            </a>
          </div>
        </div>
        <div className="fr">
          <div className="fcols">
            <div>
              <h5>Services</h5>
              <ul>
                {nav.services.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href}>{s.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5>Company</h5>
              <ul>
                <li>
                  <Link href="/services">Services</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
                <li>
                  <Link href="/privacy">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/terms">Terms &amp; Conditions</Link>
                </li>
                <li>
                  <Link href="/cookies">Cookie Policy</Link>
                </li>
              </ul>
            </div>
            <div>
              <h5>Socials</h5>
              <div className="soc">
                {/* TODO: replace "#" with the real profile URLs */}
                <a href="#" aria-label="LinkedIn">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M4 9h3v11H4zM5.5 4a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zM10 9h3v1.6c.6-1 1.7-1.8 3.3-1.8 3 0 3.7 2 3.7 4.6V20h-3v-5.8c0-1.4-.2-2.6-1.8-2.6S13 12.8 13 14.2V20h-3z" />
                  </svg>
                </a>
                <a href="#" aria-label="Instagram">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="4" y="4" width="16" height="16" rx="5" />
                    <circle cx="12" cy="12" r="3.6" />
                    <circle cx="17" cy="7" r=".6" />
                  </svg>
                </a>
                <a href="#" aria-label="Facebook">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M14 8V6.5c0-.7.3-1 1-1h2V2h-3c-3 0-4.5 1.8-4.5 4.5V8H7v3.5h2.5V22H14V11.5h2.8L17.3 8z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fcopy">
        Glasgow, Scotland
        <br />© {new Date().getFullYear()} Aii Advice. All rights reserved.
      </div>
    </footer>
  );
}
