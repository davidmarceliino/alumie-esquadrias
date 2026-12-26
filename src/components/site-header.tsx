"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CITY, COMPANY, navLinks, whatsapp } from "@/lib/site";
import { ArrowRight } from "@/components/ui";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      document.body.style.overflow = "hidden";
      const onKey = (event: KeyboardEvent) => {
        if (event.key === "Escape") setOpen(false);
      };
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("keydown", onKey);
        document.body.style.overflow = "";
      };
    }

    document.body.style.overflow = "";
    if (wasOpen.current) {
      wasOpen.current = false;
      toggleRef.current?.focus();
    }
  }, [open]);

  return (
    <>
      <header
        className="site-header"
        data-scrolled={scrolled}
        data-menu={open}
      >
        <div className="shell header-inner">
          <a href="#top" className="brand" aria-label={`${COMPANY} Esquadrias de Alumínio — início`}>
            <Image
              src="/images/brand/bueno-logo.png"
              alt=""
              width={662}
              height={167}
              priority
              className="brand-logo"
            />
          </a>

          <nav
            className="hidden items-center gap-6 md:flex lg:gap-8"
            aria-label="Navegação principal"
          >
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex lg:gap-6">
            <span className="header-meta hidden lg:inline">{CITY}</span>
            <a
              href={whatsapp("Olá, gostaria de solicitar um orçamento de esquadrias.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-header"
            >
              Orçamento
              <ArrowRight className="arrow size-3.5" />
            </a>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className="mobile-menu"
        data-open={open}
        aria-hidden={!open}
      >
        <nav className="mobile-nav" aria-label="Navegação móvel">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div>
          <a
            href={whatsapp("Olá, gostaria de solicitar um orçamento de esquadrias.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full"
            onClick={() => setOpen(false)}
          >
            Solicitar orçamento
            <ArrowRight className="arrow size-4" />
          </a>
          <div className="mt-6 flex flex-col gap-2">
            <span className="eyebrow">{CITY}</span>
            <span className="eyebrow">Projeto · Fabricação · Instalação</span>
          </div>
        </div>
      </div>
    </>
  );
}
