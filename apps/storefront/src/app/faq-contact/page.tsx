import { placeholderSeo } from "@/content/seo";
import { ContactForm } from "@/components/shop/ContactForm";
import { Placeholder } from "@/components/ui/Placeholder";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(placeholderSeo("FAQ and Contact"), "/faq-contact");

const QUESTIONS = [
  ["Ordering", "PLACEHOLDER: how ordering works is to confirm."],
  ["Delivery", "PLACEHOLDER: delivery times are to confirm."],
  ["Returns", "PLACEHOLDER: returns are to confirm."],
  ["Packaging", "PLACEHOLDER: packaging is to confirm."],
  ["Where can I learn more", "PLACEHOLDER: see Ingredients and Our story."],
  ["Contact", "PLACEHOLDER: contact@example.invalid"],
];

export default function FaqPage() {
  return (
    <article className="section">
      <div className="container">
        <h1>FAQ and Contact</h1>
        {QUESTIONS.map(([title, body]) => (
          <section key={title}>
            <h2>{title}</h2>
            <Placeholder>
              <p>{body}</p>
            </Placeholder>
          </section>
        ))}
        <ContactForm />
      </div>
    </article>
  );
}
