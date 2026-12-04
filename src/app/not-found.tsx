import Link from "next/link";
import { Arrow } from "@/components/icons-ui";
import { HeroArt } from "@/components/art";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="page">
      <section className="hero pgh">
        <HeroArt />
        <div className="wrap">
          <span className="pill">404</span>
          <h1>This page doesn’t exist</h1>
          <p>The page you’re looking for may have moved or never existed.</p>
          <div className="cta">
            <Link href="/" className="btn btn-p">
              Back to home <Arrow />
            </Link>
            <Link href="/contact" className="btn btn-o">
              Contact us
            </Link>
          </div>
        </div>
        <i className="hnotch" />
      </section>
    </main>
  );
}
