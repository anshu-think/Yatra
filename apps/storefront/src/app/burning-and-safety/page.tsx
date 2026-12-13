import Link from "next/link";
import { Glass } from "@/components/glass/Glass";
import { placeholderSeo } from "@/content/seo";
import { Placeholder } from "@/components/ui/Placeholder";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(placeholderSeo("Burning and safety"), "/burning-and-safety");

const ITEMS = [
  "Use a non-flammable holder.",
  "Keep away from children and pets.",
  "Never leave burning unattended.",
  "Extinguish fully.",
];

export default function BurningPage() {
  return (
    <article className="section">
      <div className="container">
        <h1>Burning and safety</h1>
        <h2>Burn in a ventilated room.</h2>
        <ul>
          {ITEMS.map((item) => (
            <li key={item}>
              <Placeholder>
                <p>PLACEHOLDER: {item} Client to review.</p>
              </Placeholder>
            </li>
          ))}
        </ul>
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
