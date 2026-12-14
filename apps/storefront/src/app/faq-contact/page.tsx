import { Glass } from "@/components/glass/Glass";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { placeholderSeo } from "@/content/seo";
import { ContactForm } from "@/components/shop/ContactForm";
import { CONTACT_EMAIL } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(placeholderSeo("FAQ and Contact"), "/faq-contact");

const QUESTIONS = [
  ["Ordering", "PLACEHOLDER: how ordering works is to confirm."],
  ["Delivery", "PLACEHOLDER: delivery times are to confirm."],
  ["Returns", "PLACEHOLDER: returns are to confirm."],
  ["Packaging", "PLACEHOLDER: packaging is to confirm."],
  ["Where can I learn more", "PLACEHOLDER: see Ingredients and Our story."],
  ["Contact", `Email us at ${CONTACT_EMAIL} (placeholder address).`],
];

export default function FaqPage() {
  return (
    <article className="section">
      <div className="container">
        <h1>FAQ and Contact</h1>
        {QUESTIONS.map(([title, body]) => (
          <Glass key={title} kind="card" shape="card" level="css">
          <details className="card" data-placeholder="true">
            <summary>
              <SectionHeading>{title}</SectionHeading>
            </summary>
            <p>{body}</p>
          </details>
          </Glass>
        ))}
        <ContactForm />
      </div>
    </article>
  );
}
