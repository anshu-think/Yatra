import { collections } from "@/content/catalogue";
import { seo } from "@/content/seo";
import { Placeholder } from "@/components/ui/Placeholder";
import { MagnetButton } from "@/components/motion/MagnetButton";
import { PageTitle } from "@/components/motion/PageTitle";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(seo.ingredients, "/ingredients");

export default function IngredientsPage() {
  const notes = Array.from(new Set(collections.flatMap((item) => item.notes)));
  return (
    <article className="section">
      <div className="container">
        <PageTitle>Ingredients</PageTitle>
        <Placeholder>
          <p>
            PLACEHOLDER: the formulation is unknown. Notes below are the approved
            scent-profile list, still to confirm against the client formula.
          </p>
        </Placeholder>
        <ul>
          {notes.map((note) => (
            <li key={note}>
              <SectionHeading>{note}</SectionHeading>
              <p>PLACEHOLDER. Real description to confirm.</p>
            </li>
          ))}
        </ul>
        <p>Ingredient claims appear here only when documented (to confirm).</p>
        <p>
          <MagnetButton className="btn btn-primary" href="/products">
            Shop Yatra
          </MagnetButton>
        </p>
      </div>
    </article>
  );
}
