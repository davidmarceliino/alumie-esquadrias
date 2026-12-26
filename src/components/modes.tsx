import { ArrowRight, Plus } from "@/components/ui";
import { modes, whatsapp } from "@/lib/site";

export function Modes() {
  return (
    <section id="medidas" className="section" aria-labelledby="medidas-title">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div data-reveal className="reveal reveal-text">
            <p className="eyebrow">03 / Sob medida ou pronta</p>
            <h2
              id="medidas-title"
              className="display mt-4 max-w-[14ch] text-[clamp(2.6rem,5.4vw,5rem)]"
            >
              Do jeito que a obra <em>pede</em>.
            </h2>
          </div>
          <p
            data-reveal
            className="reveal reveal-text reveal-delay-1 max-w-md text-[0.95rem] leading-relaxed text-muted lg:pb-2"
          >
            Duas formas de comprar a mesma qualidade: o vão exato, fabricado
            para o seu projeto, ou uma medida padrão de linha, com muito mais
            agilidade.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-8">
          {modes.map((mode, index) => (
            <article
              key={mode.num}
              className={`mode-card reveal-card reveal-card-delay-${index + 1}`}
              data-reveal
            >
              <p className="mode-num">{mode.num}</p>
              <h3 className="mode-title">{mode.title}</h3>
              <p className="mode-desc">{mode.description}</p>
              <ul className="mode-list">
                {mode.features.map((feature) => (
                  <li key={feature} className="mode-feature">
                    <Plus className="size-3.5 text-bronze-light" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href={whatsapp(mode.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-8 w-full lg:mt-auto"
              >
                {mode.cta}
                <ArrowRight className="arrow size-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}