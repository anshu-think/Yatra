import Link from "next/link";
import { Glass } from "@/components/glass/Glass";
import { notFound } from "next/navigation";
import { collectionBySlug, collections } from "@/content/catalogue";
import { seo } from "@/content/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Placeholder } from "@/components/ui/Placeholder";
import { Price } from "@/components/ui/Price";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return collections.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then((value) => {
    const entry = seo.collections[value.slug as keyof typeof seo.collections];
    if (!entry) return {};
    return pageMetadata(entry, `/collections/${value.slug}`);
  });
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = collectionBySlug(slug);
  const entry = seo.collections[slug as keyof typeof seo.collections];
  if (!collection || !entry) notFound();
  return (
    <article className="section">
      <div className="container">
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Products", path: "/products" },
            { name: collection.name, path: `/collections/${collection.slug}` },
          ])}
        />
        <p>
          <Link href="/products">Products</Link>
        </p>
        <h1>{collection.name}</h1>
        <Placeholder>
          <p>PLACEHOLDER. {collection.story}</p>
          <p>PLACEHOLDER scene: {collection.scene}</p>
          <p>PLACEHOLDER notes: {collection.notes.join(", ")}. Real blend to confirm.</p>
          <p>PLACEHOLDER mood: {collection.mood}.</p>
          <p>PLACEHOLDER. {collection.line}</p>
          <p>PLACEHOLDER status: {collection.profileStatus}.</p>
        </Placeholder>
        <h2>{collection.product.title}</h2>
        <p>
          <Price amount={collection.product.variants[0].priceInr} />
        </p>
        <p>
          <Glass shape="pill">
            <Link className="btn btn-primary" href={`/products/${collection.product.slug}`}>
              Shop Yatra
            </Link>
          </Glass>
        </p>
      </div>
    </article>
  );
}
