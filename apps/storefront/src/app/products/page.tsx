import { collections } from "@/content/catalogue";
import { placeholderSeo } from "@/content/seo";
import { ProductBrowser } from "@/components/shop/ProductBrowser";
import { Placeholder } from "@/components/ui/Placeholder";
import { PageTitle } from "@/components/motion/PageTitle";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(placeholderSeo("Products"), "/products");

export default function ProductsPage() {
  return (
    <section className="section">
      <div className="container">
        <PageTitle>Shop</PageTitle>
        <Placeholder>
          <p>
            PLACEHOLDER: {collections.length} products, grouped by collection. Prices
            are placeholder rupees. Real catalogue to confirm.
          </p>
        </Placeholder>
        <ProductBrowser items={collections} />
      </div>
    </section>
  );
}
