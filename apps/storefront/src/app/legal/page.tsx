import { placeholderSeo } from "@/content/seo";
import { Placeholder } from "@/components/ui/Placeholder";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(placeholderSeo("Legal"), "/legal");

export default function LegalPage() {
  return (
    <article className="section">
      <div className="container">
        <h1>Legal</h1>
        <nav aria-label="On this page">
          <a href="#privacy">Privacy</a> <a href="#terms">Terms</a>{" "}
          <a href="#refunds">Refunds</a>
        </nav>
        <section id="privacy">
          <h2>Privacy</h2>
          <Placeholder>
            <p>PLACEHOLDER: not legal text. The client lawyer supplies the real text (to confirm).</p>
          </Placeholder>
        </section>
        <section id="terms">
          <h2>Terms</h2>
          <Placeholder>
            <p>PLACEHOLDER: not legal text. The client lawyer supplies the real text (to confirm).</p>
          </Placeholder>
        </section>
        <section id="refunds">
          <h2>Refunds</h2>
          <Placeholder>
            <p>PLACEHOLDER: not legal text. The client lawyer supplies the real text (to confirm).</p>
          </Placeholder>
        </section>
      </div>
    </article>
  );
}
