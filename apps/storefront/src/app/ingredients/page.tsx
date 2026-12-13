import Link from "next/link";
import { collections } from "@/content/catalogue";
import { seo } from "@/content/seo";
import { Placeholder } from "@/components/ui/Placeholder";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(seo.ingredients, "/ingredients");

export default function IngredientsPage() {
  const notes = Array.from(new Set(collections.flatMap((item) => item.notes)));
  return (
    <article className="section">
      <div className="container">
        <h1>Ingredients</h1>
        <Placeholder>
          <p>
            PLACEHOLDER: the formulation is unknown. Notes below are the approved
            scent-profile list, still to confirm against the client formula.
          </p>
        </Placeholder>
        <ul>
          {notes.map((note) => (
            <li key={note}>
              <h2>{note}</h2>
              <p>PLACEHOLDER. Real description to confirm.</p>
            </li>
          ))}
        </ul>
        <p>Ingredient claims appear here only when documented (to confirm).</p>
        <p>
          <Link className="btn btn-primary" href="/products">
            Shop Yatra
          </Link>
        </p>
      </div>
    </article>
  );
}
