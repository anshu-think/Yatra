import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { TAGLINE } from "@/content/seo";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <Logo variant="mark" tone="on-cream" />
        <h1>Page not found</h1>
        <p className="tagline">{TAGLINE}</p>
        <p>PLACEHOLDER: this address is not on the test site.</p>
        <p>
          <Link className="btn btn-primary" href="/products">
            Shop Yatra
          </Link>
        </p>
      </div>
    </section>
  );
}
