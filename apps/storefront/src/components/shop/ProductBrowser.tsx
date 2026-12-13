"use client";

import Link from "next/link";
import { collections, type Collection } from "@/content/catalogue";
import { Glass } from "@/components/glass/Glass";
import { Price } from "@/components/ui/Price";

export function ProductBrowser({ items }: { items: Collection[] }) {
  return (
    <div>
      <nav className="jump-tabs" aria-label="Collections">
        <a href="/products">All</a>
        {collections.map((item) => (
          <a key={item.slug} href={`#${item.slug}`}>
            {item.name}
          </a>
        ))}
      </nav>
      {items.map((collection, index) => (
        <section
          key={collection.slug}
          className="section"
          id={collection.slug}
          aria-labelledby={`${collection.slug}-title`}
        >
          <p className="nav-label">
            Collection {index + 1} of {items.length}
          </p>
          <h2 id={`${collection.slug}-title`}>{collection.name}</h2>
          <p data-placeholder="true">PLACEHOLDER: Collection line to confirm.</p>
          <p data-placeholder="true">PLACEHOLDER: Notes to confirm vs formulation.</p>
          <Glass kind="card" shape="card" level="css">
          <article className="card">
            <h3>{collection.product.title}</h3>
            <p>{collection.product.variants[0].title}</p>
            <p>
              <Price amount={collection.product.variants[0].priceInr} />
            </p>
            <p>PLACEHOLDER: stock to confirm.</p>
            <p>
              <Link href={`/products/${collection.product.slug}`}>View product</Link>
            </p>
          </article>
          </Glass>
        </section>
      ))}
    </div>
  );
}
