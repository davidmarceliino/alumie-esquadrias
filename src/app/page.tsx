import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { Solutions } from "@/components/solutions";
import { Modes } from "@/components/modes";
import { ProjectsGallery } from "@/components/projects-gallery";
import { Faq } from "@/components/faq";
import { RevealObserver } from "@/components/reveal";
import { MotionBridge } from "@/components/motion";
import { ArrowRight, ArrowUpRight, Plus } from "@/components/ui";
import {
  COMPANY,
  CITY,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_E164,
  navLinks,
  processSteps,
  solutions,
  whatsapp,
} from "@/lib/site";

const heroMessage =
  "Olá, gostaria de solicitar um orçamento de esquadrias de alumínio.";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <div className="scroll-progress" aria-hidden="true" />
      <RevealObserver />
      <MotionBridge />

      <main id="conteudo" tabIndex={-1}>
        {/* ---------- hero ---------- */}
        <section id="top" className="hero" aria-labelledby="hero-title">
          <div className="hero-frame">
            <Image
              src="/images/hero.jpg"
              alt="Casa contemporânea de linhas horizontais com grandes esquadrias de alumínio e vidro iluminadas ao entardecer"
              fill
              priority
              sizes="100vw"
              className="hero-img"
            />
          </div>
          <div className="hero-shade" aria-hidden="true" />
          
          <div className="shell hero-inner">
            <p
              className="eyebrow eyebrow-light hero-fade"
              style={{ animationDelay: "0.3s" }}
            >
              <span className="whitespace-nowrap">Esquadrias de alumínio</span>{" "}
              <span className="whitespace-nowrap">· {CITY}</span>
            </p>
            
            <h1 id="hero-title" className="hero-title mt-5 md:mt-7">
              <span className="hero-line">
                Esquadrias que somem na arquitetura.
              </span>
            </h1>
            
            <div className="hero-foot">
              <p
                className="hero-fade max-w-xl text-[clamp(1rem,1.35vw,1.15rem)] leading-relaxed text-on-dark/95"
                style={{ animationDelay: "0.3s" }}
              >
                Projeto, fabricação e instalação de esquadrias sob medida para
                residências e edifícios que não abrem mão do detalhe.
              </p>
              <div
                className="hero-fade flex flex-wrap gap-3"
                style={{ animationDelay: "0.4s" }}
              >
                <a
                  href={whatsapp(heroMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Solicitar orçamento
                  <ArrowRight className="arrow size-4" />
                </a>
                <a href="#projetos" className="btn btn-ghost-dark">
                  Ver projetos
                </a>
              </div>
              
              <div
                className="hero-meta hero-fade"
                style={{ animationDelay: "0.5s" }}
              >
                <span className="hero-meta-item">
                  <strong>350+</strong> obras entregues
                </span>
                <span className="hero-meta-item">Campinas e região</span>
                <span className="hero-meta-item">Residencial · Corporativo</span>
                <span className="hero-scroll">Explore</span>
              </div>
            </div>
          </div>
        </section>
        
        {/* ---------- manifesto ---------- */}
        <section id="estudio" className="section" aria-labelledby="estudio-title">
          <div className="shell">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-6">
                <p className="eyebrow">01 / O estúdio</p>
                <h2
                  id="estudio-title"
                  className="reveal-text display mt-4 max-w-[13ch] text-[clamp(2.5rem,5.2vw,4.8rem)]"
                  data-reveal
                >
                  Precisão é o que fica quando o detalhe <em>desaparece</em>.
                </h2>
              </div>
              <div className="lg:col-span-5 lg:col-start-8 lg:pt-3">
                <p className="reveal-text text-[0.95rem] leading-relaxed text-muted" data-reveal>
                  Cada esquadria nasce do encontro entre desenho, engenharia e
                  matéria. Trabalhamos com perfis de alumínio de seção mínima,
                  vidros de alto desempenho e acabamentos que envelhecem bem —
                  para que o resultado final pareça simples.
                </p>
                <p className="reveal-text mt-5 text-[0.95rem] leading-relaxed text-muted" data-reveal>
                  Do primeiro desenho à última regulagem, a mesma equipe
                  acompanha o projeto. É assim que garantimos medida, prazo e
                  silêncio.
                </p>
              </div>
            </div>
            
            <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <div data-reveal className="reveal">
                  <div className="media aspect-[4/3] lg:aspect-[4/5]">
                    <Image
                      src="/images/manifesto.jpg"
                      alt="Sala de jantar integrada a um jardim interno por meio de portas de correr com perfis de alumínio"
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                    />
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
                <p className="reveal-text display max-w-[22ch] text-[clamp(1.7rem,2.6vw,2.5rem)] leading-[1.15]" data-reveal>
                  “A boa esquadria não pede atenção. Ela devolve a vista.”
                </p>
                <div className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6">
                  {[
                    { value: "350+", label: "obras entregues" },
                    { value: "01", label: "equipe do projeto à obra" },
                    { value: "04", label: "sistemas de esquadrias" },
                  ].map((stat, index) => (
                    <div
                      key={stat.label}
                      className={`reveal-text reveal-delay-${index + 1}`}
                      data-reveal
                    >
                      <p className="display text-[clamp(1.8rem,2.6vw,2.4rem)]">
                        {stat.value}
                      </p>
                      <p className="mt-2 text-xs leading-snug text-muted">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <Solutions />
        <Modes />
        <ProjectsGallery />
        
        {/* ---------- process ---------- */}
        <section id="processo" className="section bg-paper" aria-labelledby="processo-title">
          <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32 process-sticky-content">
                <p className="eyebrow">05 / Processo</p>
                <h2
                  id="processo-title"
                  className="reveal-text display mt-4 max-w-[12ch] text-[clamp(2.5rem,5.2vw,4.8rem)]"
                  data-reveal
                >
                  Da medida à <em>instalação</em>.
                </h2>
                <p className="reveal-text mt-6 max-w-md text-[0.95rem] leading-relaxed text-muted" data-reveal>
                  Um único time responde pelo projeto inteiro. Você acompanha
                  cada etapa, com prazos claros e acabamento conferido antes da
                  entrega.
                </p>
                <a
                  href={whatsapp(
                    "Olá, gostaria de agendar uma medição para um projeto de esquadrias.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reveal-text btn btn-primary mt-8"
                  data-reveal
                >
                  Agendar uma medição
                  <ArrowRight className="arrow size-4" />
                </a>
              </div>
            </div>
            
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="space-y-0 process-steps-wrapper">
                {processSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className={`process-step reveal-card reveal-card-delay-${index + 1}`}
                    data-reveal
                  >
                    <span className="process-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div data-reveal className="reveal mt-10">
                <div className="media aspect-[4/3] lg:aspect-[16/10]">
                  <Image
                    src="/images/processo.jpg"
                    alt="Profissional ajustando um perfil de alumínio em uma bancada de oficina"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* ---------- architects ---------- */}
        <section
          className="section on-dark bg-ink text-on-dark"
          aria-labelledby="parcerias-title"
        >
          <div className="shell">
            <p className="eyebrow eyebrow-light">06 / Parcerias</p>
            
            <div className="mt-8 grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-8">
              <div className="lg:col-span-6">
                <h2
                  id="parcerias-title"
                  className="reveal-text display max-w-[13ch] text-[clamp(2.5rem,5vw,4.6rem)]"
                  data-reveal
                >
                  Para quem projeta, o detalhe é <em>estrutura</em>.
                </h2>
                <p className="reveal-text mt-6 max-w-lg text-[0.95rem] leading-relaxed text-on-dark-muted" data-reveal>
                  Trabalhamos lado a lado com arquitetos e construtoras desde a
                  compatibilização do projeto. Especificação técnica, memorial e
                  acompanhamento de obra — sem ruído entre o desenho e a
                  execução.
                </p>
                
                <ul className="mt-8 border-y border-white/10">
                  {[
                    "Compatibilização de projeto",
                    "Especificação de perfis e vidros",
                    "Acompanhamento de obra",
                  ].map((item, index) => (
                    <li
                      key={item}
                      className={`reveal-text reveal-delay-${index + 1} flex items-center gap-4 border-b border-white/10 py-4 last:border-b-0`}
                      data-reveal
                    >
                      <Plus className="size-3.5 text-bronze-light" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                
                <a
                  href={whatsapp(
                    "Olá, sou arquiteto(a) e gostaria de falar com a equipe técnica sobre um projeto.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reveal-text btn btn-ghost-dark mt-8"
                  data-reveal
                >
                  Falar com a equipe técnica
                  <ArrowRight className="arrow size-4" />
                </a>
              </div>
              
              <div className="lg:col-span-5 lg:col-start-8">
                <div className="relative">
                  <div
                    className="absolute -inset-3 border border-white/15"
                    aria-hidden="true"
                  />
                  <div data-reveal className="reveal relative">
                    <div className="media aspect-[4/3]">
                      <Image
                        src="/images/arquitetos.jpg"
                        alt="Arquiteto desenhando uma planta técnica sobre uma mesa de madeira"
                        fill
                        sizes="(min-width: 1024px) 40vw, 100vw"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Faq />
        
        {/* ---------- contact ---------- */}
        <section id="contato" className="section bg-paper" aria-labelledby="contato-title">
          <div className="shell">
            <p className="eyebrow">08 / Contato</p>
            
            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
              <h2
                id="contato-title"
                className="reveal-text display max-w-[15ch] text-[clamp(2.6rem,6vw,6rem)] lg:col-span-8"
                data-reveal
              >
                Sua próxima abertura começa com uma <em>conversa</em>.
              </h2>
              
              <div className="lg:col-span-3 lg:col-start-10">
                <p className="reveal-text text-sm leading-relaxed text-muted" data-reveal>
                  Envie a planta ou as medidas do vão. Respondemos com uma
                  orientação técnica e um orçamento sem compromisso.
                </p>
                <a
                  href={whatsapp(heroMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary mt-6 w-full"
                >
                  Solicitar orçamento
                  <ArrowRight className="arrow size-4" />
                </a>
                <p className="reveal-text mt-4 text-xs leading-relaxed text-muted" data-reveal>
                  Atendimento em Campinas e região.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* ---------- footer ---------- */}
        <footer className="footer">
          <div className="shell">
            <div className="flex items-end justify-between gap-6">
              <p className="footer-word reveal-text" aria-hidden="true" data-reveal>
                {COMPANY}
                <span>.</span>
              </p>
              <span className="eyebrow eyebrow-light mb-2 hidden md:block">
                Esquadrias
              </span>
            </div>
            
            <div className="mt-10 grid gap-10 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="eyebrow eyebrow-light">Navegação</p>
                <nav className="mt-4 flex flex-col gap-2" aria-label="Rodapé">
                  {navLinks.map((link) => (
                    <a key={link.href} href={link.href} className="footer-link w-fit">
                      {link.label}
                    </a>
                  ))}
                  <a href="#medidas" className="footer-link w-fit">
                    Sob medida ou pronta
                  </a>
                  <a href="#faq" className="footer-link w-fit">
                    Dúvidas
                  </a>
                </nav>
              </div>

              <div>
                <p className="eyebrow eyebrow-light">Soluções</p>
                <nav className="mt-4 flex flex-col gap-2" aria-label="Soluções">
                  {solutions.map((solution) => (
                    <a
                      key={solution.id}
                      href={`#${solution.id}`}
                      className="footer-link w-fit"
                    >
                      {solution.title}
                    </a>
                  ))}
                </nav>
              </div>
              
              <div>
                <p className="eyebrow eyebrow-light">Contato</p>
                <div className="mt-4 flex flex-col items-start">
                  <a
                    href={whatsapp(heroMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    WhatsApp
                  </a>
                  <a href={`tel:${WHATSAPP_E164}`} className="footer-link">
                    {WHATSAPP_DISPLAY}
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    Instagram · @{INSTAGRAM_HANDLE}
                  </a>
                </div>
                <p className="mt-2 text-sm text-on-dark-muted">Campinas · São Paulo</p>
              </div>
              
              <div>
                <p className="eyebrow eyebrow-light">Atendimento</p>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-on-dark-muted">
                  Projeto, fabricação e instalação de esquadrias sob medida para
                  obras residenciais e corporativas.
                </p>
              </div>
            </div>
            
            <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
              <p>
                © 2026 {COMPANY} Esquadrias de Alumínio. Todos os direitos reservados.
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <p>
                  Fotografias:{" "}
                  <a
                    href="https://unsplash.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-on-dark"
                  >
                    Unsplash
                  </a>
                </p>
                <a
                  href="#top"
                  className="link-underline inline-flex items-center gap-1.5 text-on-dark"
                >
                  Voltar ao topo
                  <ArrowUpRight className="size-3" />
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}