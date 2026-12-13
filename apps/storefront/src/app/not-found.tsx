import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Glass } from "@/components/glass/Glass";
import { placeholderSeo } from "@/content/seo";

const missing = placeholderSeo("Page not found");

// Next already emits one noindex tag for this page. A robots export adds a second.
export const metadata: Metadata = {
  title: missing.title,
  description: missing.description,
};

export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <Logo variant="mark" tone="on-cream" />
        <h1>Page not found</h1>
        <p>PLACEHOLDER: this address is not on the test site.</p>
        <p>
          <Glass shape="pill">
            <Link className="btn btn-primary" href="/products">
              Shop Yatra
            </Link>
          </Glass>
        </p>
      </div>
    </section>
  );
}
