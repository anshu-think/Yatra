import Link from "next/link";
import { Glass } from "@/components/glass/Glass";
import { placeholderSeo } from "@/content/seo";
import { Placeholder } from "@/components/ui/Placeholder";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return pageMetadata(
    { ...placeholderSeo("Order confirmation"), robots: "noindex-follow" },
    `/order/${id}/confirmed`
  );
}

export default async function ConfirmedPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <article className="section">
      <div className="container">
        <h1>Test order placed</h1>
        <p>Order number {id}</p>
        <Placeholder>
          <p>PLACEHOLDER: line items appear here from the test order.</p>
          <p>PLACEHOLDER: totals appear here. Tax handling to confirm.</p>
          <p>PLACEHOLDER: the shipping address appears here.</p>
          <p>PLACEHOLDER Standard delivery.</p>
        </Placeholder>
        <p>No payment was taken and no email was sent. This is a test order.</p>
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
