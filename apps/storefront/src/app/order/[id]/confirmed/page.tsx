import Link from "next/link";
import { Glass } from "@/components/glass/Glass";
import { Price } from "@/components/ui/Price";
import { placeholderSeo } from "@/content/seo";
import { pageMetadata } from "@/lib/metadata";
import { confirmationHeading, readOrder } from "@/lib/order-receipt";

export const dynamic = "force-dynamic";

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
  const result = await readOrder(id);
  return (
    <article className="section">
      <div className="container">
        <h1>{confirmationHeading(result.status)}</h1>
        {result.status === "ok" ? (
          <>
            <p>Order {result.receipt.displayId}</p>
            <ul>
              {result.receipt.lines.map((line) => (
                <li key={`${line.title}-${line.variant}`}>
                  {line.title}
                  {line.variant ? ` — ${line.variant}` : ""} × {line.quantity}{" "}
                  <Price amount={line.amount} placeholder={false} />
                </li>
              ))}
            </ul>
            <p>
              Subtotal <Price amount={result.receipt.subtotal} placeholder={false} />
            </p>
            {result.receipt.shipping.map((method) => (
              <p key={method.name}>
                {method.name} <Price amount={method.amount} placeholder={false} />
              </p>
            ))}
            <p>
              Tax <Price amount={result.receipt.tax} placeholder={false} />
            </p>
            <p>
              Total <Price amount={result.receipt.total} placeholder={false} />
            </p>
          </>
        ) : (
          <p>
            {result.status === "missing"
              ? "This order was not found."
              : "This order can't be loaded right now."}
          </p>
        )}
        <p>Payment is manual. No payment was taken.</p>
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
