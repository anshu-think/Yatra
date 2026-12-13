import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Placeholder } from "@/components/ui/Placeholder";
import { TAGLINE, placeholderSeo } from "@/content/seo";
import { pageMetadata } from "@/lib/metadata";
import { Journey } from "@/components/journey/Journey";

export const metadata = pageMetadata(placeholderSeo("Our story"), "/story");

export default function StoryPage() {
  return (
    <article className="section">
      <div className="container">
        <Logo variant="stacked" tone="on-cream" />
        <p className="tagline">{TAGLINE}</p>
        <h1>Our story</h1>
        <Placeholder>
          <p>PLACEHOLDER: the brand story is not written yet. Real copy to confirm.</p>
        </Placeholder>
        <Journey />
        <p>
          <Link className="btn btn-primary" href="/products">
            Shop Yatra
          </Link>
        </p>
      </div>
    </article>
  );
}
