import Link from "next/link";
import { collections } from "@/content/catalogue";
import { TAGLINE } from "@/content/seo";
import { Logo } from "@/components/ui/Logo";
import { MotionToggle } from "@/components/ui/MotionToggle";

export function Footer() {
  return (
    <footer className="site-footer" data-glass-lock="css">
      <div className="container footer-grid">
        <div className="span-4 span-desktop-4">
          <Logo variant="stacked" tone="reversed" />
          <p className="tagline footer-tagline">{TAGLINE}</p>
          <p>TEST RUN. Placeholder products and policies. No real payments.</p>
          <MotionToggle />
        </div>
        <nav className="span-4 span-desktop-4" aria-label="Footer">
          <p className="nav-label">Collections</p>
          {collections.map((item) => (
            <p key={item.slug}>
              <Link href={`/collections/${item.slug}`}>{item.name}</Link>
            </p>
          ))}
          <p>
            <Link href="/products">Shop Yatra</Link>
          </p>
        </nav>
        <nav className="span-4 span-desktop-4" aria-label="Policies">
          <p>
            <Link href="/shipping-returns">Shipping and returns</Link>
          </p>
          <p>
            <Link href="/legal">Legal</Link>
          </p>
          <p>
            <Link href="/faq-contact">FAQ and Contact</Link>
          </p>
          <p>
            <Link href="/ingredients">Ingredients</Link>
          </p>
          <p>
            <Link href="/burning-and-safety">Burning and safety</Link>
          </p>
          <p>
            <Link href="/story">Our story</Link>
          </p>
        </nav>
      </div>
    </footer>
  );
}
