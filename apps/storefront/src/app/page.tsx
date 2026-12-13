import Link from "next/link";
import { collections } from "@/content/catalogue";
import { seo } from "@/content/seo";
import { PackStage } from "@/components/pack/PackStage";
import { Placeholder } from "@/components/ui/Placeholder";
import { Price } from "@/components/ui/Price";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(seo.home, "/");

export default function HomePage() {
  return (
    <>
      <section className="hero-pending" aria-label="Hero pending updated spec">
        <div className="container">
          <h1>HERO - PENDING UPDATED SPEC</h1>
          <Placeholder>
            <p>
              PLACEHOLDER: the home hero is on hold. One button, Start your Yatra,
              is the same on every scene and links to /shop. The arrow is not
              built yet. On scene 4 it will read Explore the collections and also
              link to /shop.
            </p>
          </Placeholder>
          <p>
            <Link className="btn btn-primary" href="/shop">
              Start your Yatra
            </Link>
          </p>
        </div>
      </section>
      <PackStage />
      <section className="section">
        <div className="container">
          <h2>PLACEHOLDER: what Yatra is.</h2>
          <Placeholder>
            <p>PLACEHOLDER: what Yatra is. Real brand copy to confirm.</p>
          </Placeholder>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2>The four collections</h2>
          <div className="grid" data-grid>
            {collections.map((collection) => (
              <article
                key={collection.slug}
                className="card span-4 span-tablet-4 span-desktop-3"
                data-placeholder="true"
              >
                <h3>{collection.name}</h3>
                <p>
                  <Price amount={collection.product.variants[0].priceInr} />
                </p>
                <p>
                  <Link href={`/products/${collection.product.slug}`}>View product</Link>
                </p>
              </article>
            ))}
          </div>
          <p>
            <Link className="btn btn-primary" href="/products">
              Shop Yatra
            </Link>
          </p>
        </div>
      </section>
      <section className="section surface-dark">
        <div className="container">
          <h2>PLACEHOLDER: Ready when you are.</h2>
          <p>
            <Link className="btn btn-inverted" href="/products">
              Shop Yatra
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
