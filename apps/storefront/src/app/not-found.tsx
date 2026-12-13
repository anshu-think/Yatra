import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { placeholderSeo } from "@/content/seo";

const missing = placeholderSeo("Page not found");

export default function NotFound() {
  return (
    <section className="section">
      <title>{missing.title}</title>
      <meta name="description" content={missing.description} />
      <meta name="robots" content="noindex, follow" />
      <div className="container">
        <Logo variant="mark" tone="on-cream" />
        <h1>Page not found</h1>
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
