import Link from "next/link";
import { Glass } from "@/components/glass/Glass";
import { catalogue } from "@/content/catalogue";
import { placeholderSeo } from "@/content/seo";
import { Placeholder } from "@/components/ui/Placeholder";
import { Price } from "@/components/ui/Price";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(placeholderSeo("Shipping and returns"), "/shipping-returns");

export default function ShippingPage() {
  return (
    <article className="section">
      <div className="container">
        <h1>Shipping and returns</h1>
        <Placeholder>
          <p>PLACEHOLDER: delivery is India only. Times are to confirm.</p>
          <p>
            {catalogue.shipping.name} <Price amount={catalogue.shipping.priceInr} />
          </p>
          <p>PLACEHOLDER: returns are to confirm. Refunds are described on the Legal page.</p>
        </Placeholder>
        <p>
          <Link href="/legal#refunds">Refunds</Link>
        </p>
        <p>
          <Glass shape="pill">
            <Link className="btn btn-primary" href="/products">
              Shop Yatra
            </Link>
          </Glass>
        </p>
      </div>
    </article>
  );
}
