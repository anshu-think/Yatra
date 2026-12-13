import { Logo } from "@/components/ui/Logo";
import { Journey } from "@/components/journey/Journey";
import { MagnetButton } from "@/components/motion/MagnetButton";
import { Placeholder } from "@/components/ui/Placeholder";
import { StoryAtmosphere } from "@/components/story/StoryAtmosphere";
import { placeholderSeo } from "@/content/seo";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(placeholderSeo("Our story"), "/story");

export default function StoryPage() {
  return (
    <article className="section story-page">
      <StoryAtmosphere />
      <div className="container story-copy">
        <Logo variant="stacked" tone="on-cream" />
        <h1>Our story</h1>
        <Placeholder>
          <p>PLACEHOLDER: the brand story is not written yet. Real copy to confirm.</p>
        </Placeholder>
        <Journey />
        <p>
          <MagnetButton className="btn btn-primary" href="/products">
            Shop Yatra
          </MagnetButton>
        </p>
      </div>
    </article>
  );
}
