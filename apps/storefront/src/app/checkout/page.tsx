import { seo } from "@/content/seo";
import { pageMetadata } from "@/lib/metadata";
import { CheckoutForm } from "@/components/shop/CheckoutForm";

export const metadata = pageMetadata(seo.checkout, "/checkout");

export default function CheckoutPage() {
  return (
    <section className="section">
      <div className="container">
        <h1>Checkout</h1>
        <CheckoutForm />
      </div>
    </section>
  );
}
