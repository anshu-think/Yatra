import Link from "next/link";
import { placeholderSeo } from "@/content/seo";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(placeholderSeo("Order confirmation"), "/order/confirmed");

export default async function ConfirmedPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <section className="section">
      <div className="container">
        <h1>Test order placed</h1>
        <p>Order {id}</p>
        <p>No payment was taken and no email was sent. This is a test order.</p>
        <p>
          <Link className="btn btn-primary" href="/products">
            Shop Yatra
          </Link>
        </p>
      </div>
    </section>
  );
}
