import { ArrowRight, Plus } from "@/components/ui";
import { faqs, whatsapp } from "@/lib/site";

export function Faq() {
  return (
    <section id="faq" className="section bg-paper" aria-labelledby="faq-title">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="eyebrow">07 / Dúvidas</p>
          <h2
            id="faq-title"
            className="reveal-text display mt-4 max-w-[11ch] text-[clamp(2.5rem,5.2vw,4.8rem)]"
            data-reveal
          >
            Perguntas <em>frequentes</em>.
          </h2>
          <p
            className="reveal-text mt-6 max-w-md text-[0.95rem] leading-relaxed text-muted"
            data-reveal
          >
            Mais de 350 obras entregues em Campinas e região. Reunimos as
            dúvidas mais comuns sobre esquadrias de alumínio sob medida,
            projeto, fabricação e instalação.
          </p>
          <a
            href={whatsapp(
              "Olá, tenho uma dúvida sobre esquadrias de alumínio sob medida.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal-text btn btn-primary mt-8"
            data-reveal
          >
            Falar no WhatsApp
            <ArrowRight className="arrow size-4" />
          </a>
        </div>

        <div className="faq-list lg:col-span-6 lg:col-start-7">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className={`faq-item reveal-card reveal-card-delay-${index + 1}`}
              data-reveal
              open={index === 0}
            >
              <summary className="faq-question">
                <span>{faq.question}</span>
                <Plus className="faq-icon size-4" aria-hidden="true" />
              </summary>
              <p className="faq-answer">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
