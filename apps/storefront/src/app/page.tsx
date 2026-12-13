import Link from "next/link";
import { collections } from "@/content/catalogue";
import { seo, SITE_NAME } from "@/content/seo";
import { Hero } from "@/components/hero/Hero";
import { openingStill } from "@/components/hero/hero.config";
import { MagnetButton } from "@/components/motion/MagnetButton";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { PackStage } from "@/components/pack/PackStage";
import { Placeholder } from "@/components/ui/Placeholder";
import { Price } from "@/components/ui/Price";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(seo.home, "/");

export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href={openingStill.preloadSrc}
        imageSrcSet={openingStill.avif}
        imageSizes="100vw"
        type="image/avif"
        fetchPriority="high"
      />
      <Hero />
      <section className="section" aria-labelledby="home-title">
        <div className="container">
          <h1 id="home-title" className="home-title">{SITE_NAME}</h1>
          <SectionHeading>The four collections</SectionHeading>
          <div className="grid" data-grid>
            {collections.map((collection) => (
              <article
                key={collection.slug}
                className="card span-4 span-tablet-4 span-desktop-3"
                data-placeholder="true"
              >
                <h3>{collection.name}</h3>
                <p>PLACEHOLDER: Collection line to confirm.</p>
                <p>PLACEHOLDER: Notes to confirm vs formulation.</p>
                <p>
                  <Price amount={collection.product.variants[0].priceInr} />
                </p>
                <p>
                  <Link href={`/products#${collection.slug}`}>View the group</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading>PLACEHOLDER: How it is made.</SectionHeading>
          <Placeholder>
            <p>PLACEHOLDER: process steps to confirm.</p>
          </Placeholder>
        </div>
      </section>
      <PackStage />
      <section className="section">
        <div className="container">
          <SectionHeading>PLACEHOLDER: Ingredients.</SectionHeading>
          <Placeholder>
            <p>PLACEHOLDER: ingredient photos to confirm.</p>
          </Placeholder>
          <p>
            <Link className="btn btn-primary" href="/ingredients">
              Ingredients
            </Link>
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading>PLACEHOLDER: The journey.</SectionHeading>
          <Placeholder>
            <p>PLACEHOLDER: story chapters to confirm.</p>
          </Placeholder>
          <p>
            <Link href="/story">Our story</Link>
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading>PLACEHOLDER: no real reviews yet</SectionHeading>
        </div>
      </section>
      <section className="section surface-dark">
        <div className="container">
          <SectionHeading>PLACEHOLDER: Ready when you are.</SectionHeading>
          <p>
            <MagnetButton className="btn btn-inverted" href="/products">
              Shop Yatra
            </MagnetButton>
          </p>
        </div>
      </section>
    </>
  );
}
