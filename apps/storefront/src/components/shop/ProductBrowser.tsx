"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { collections, type Collection } from "@/content/catalogue";
import { Price } from "@/components/ui/Price";

export function ProductBrowser({ items }: { items: Collection[] }) {
  const [filter, setFilter] = useState("all");
  const visible = useMemo(
    () => (filter === "all" ? items : items.filter((item) => item.slug === filter)),
    [filter, items]
  );

  return (
    <div>
      <div className="filter-row" role="group" aria-label="Filter by collection">
        <button
          type="button"
          className="btn btn-secondary"
          aria-pressed={filter === "all"}
          onClick={() => setFilter("all")}
        >
          All collections
        </button>
        {collections.map((item) => (
          <button
            key={item.slug}
            type="button"
            className="btn btn-secondary"
            aria-pressed={filter === item.slug}
            onClick={() => setFilter(item.slug)}
          >
            {item.name}
          </button>
        ))}
      </div>
      {visible.map((collection) => (
        <section key={collection.slug} className="section" aria-labelledby={collection.slug}>
          <h2 id={collection.slug}>{collection.name}</h2>
          <article className="card" data-placeholder="true">
            <h3>{collection.product.title}</h3>
            <p>
              <Price amount={collection.product.variants[0].priceInr} />
            </p>
            <p>
              <Link href={`/products/${collection.product.slug}`}>View product</Link>
            </p>
            <p>
              <Link href={`/collections/${collection.slug}`}>Collection page</Link>
            </p>
          </article>
        </section>
      ))}
    </div>
  );
}
