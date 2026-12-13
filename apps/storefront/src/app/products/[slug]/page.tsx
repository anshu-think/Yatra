import Link from "next/link";
import { notFound } from "next/navigation";
import { collections, productBySlug } from "@/content/catalogue";
import { productSeo } from "@/content/seo";
import { BuyBox } from "@/components/shop/BuyBox";
import { JsonLd } from "@/components/seo/JsonLd";
import { Placeholder } from "@/components/ui/Placeholder";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return collections.map((item) => ({ slug: item.product.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then((value) => {
    const found = productBySlug(value.slug);
    if (!found) return {};
    return pageMetadata(
      productSeo(found.product.title, found.collection.name),
      `/products/${found.product.slug}`
    );
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const found = productBySlug(slug);
  if (!found) notFound();
  const { collection, product } = found;
  const price = product.variants[0]?.priceInr ?? 0;
  return (
    <article className="section">
      <div className="container product-layout">
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Products", path: "/products" },
            { name: collection.name, path: `/collections/${collection.slug}` },
            { name: product.title, path: `/products/${product.slug}` },
          ])}
        />
        <JsonLd
          data={productJsonLd({
            name: product.title,
            description: `PLACEHOLDER. ${collection.line} Real blend to confirm.`,
            slug: product.slug,
            sku: product.variants[0]?.sku ?? "PLACEHOLDER",
            imagePath:
              collection.slug === "parvath-buti"
                ? "/hero/h2-1600.webp"
                : collection.slug === "vrindavan-kunj"
                  ? "/hero/h3-1600.webp"
                  : collection.slug === "kashi-ghat"
                    ? "/hero/h4-1600.webp"
                    : "/hero/h1-1600.webp",
            price,
            availability: "InStock",
          })}
        />
        <div>
          <p>
            <Link href="/products">Products</Link> /{" "}
            <Link href={`/collections/${collection.slug}`}>{collection.name}</Link>
          </p>
          <div className="notice" aria-hidden="true">
            PLACEHOLDER pack artwork
          </div>
        </div>
        <div>
          <h1>{product.title}</h1>
          <Placeholder>
            <p>PLACEHOLDER. {collection.line}</p>
            <p>PLACEHOLDER status: {collection.profileStatus}. Real blend to confirm.</p>
            <p>SKU family starts at {product.variants[0]?.sku}. PLACEHOLDER prices.</p>
          </Placeholder>
          <BuyBox handle={product.slug} variants={product.variants} />
          <p>Burn in a ventilated room.</p>
        </div>
      </div>
    </article>
  );
}
