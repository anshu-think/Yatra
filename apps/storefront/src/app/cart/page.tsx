import Link from "next/link";
import { Glass } from "@/components/glass/Glass";
import { seo } from "@/content/seo";
import { pageMetadata } from "@/lib/metadata";
import { CartView } from "@/components/shop/CartView";

export const metadata = pageMetadata(seo.cart, "/cart");

export default function CartPage() {
  return (
    <section className="section">
      <div className="container">
        <h1>Your cart</h1>
        <CartView />
        <p>
          <Glass shape="pill">
            <Link className="btn btn-primary" href="/checkout">
              Checkout
            </Link>
          </Glass>
        </p>
        <p>
          <Link className="btn btn-secondary" href="/products">
            Shop Yatra
          </Link>
        </p>
      </div>
    </section>
  );
}
