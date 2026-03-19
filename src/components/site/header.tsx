"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between rounded-full border px-5 py-3 transition duration-300 md:px-7",
          isScrolled ? "card-premium" : "bg-white/55 backdrop-blur-md",
        )}
      >
        <a href="#" className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-full bg-brand-strong text-sm font-bold text-white">
            VA
          </div>
          <div>
            <div className="font-display text-lg text-foreground">{siteConfig.name}</div>
            <div className="text-xs uppercase tracking-[0.22em] text-muted">Saúde visual</div>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground transition hover:text-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink href={`https://wa.me/${siteConfig.whatsapp}`} variant="ghost">
            WhatsApp
          </ButtonLink>
          <ButtonLink href="#contato">Agendar conversa</ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border bg-white/70 lg:hidden"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {isOpen ? (
        <div className="mx-auto mt-3 max-w-7xl rounded-[2rem] border bg-[rgba(255,253,248,0.94)] p-5 shadow-premium backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-2">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-foreground transition hover:bg-brand-soft"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <ButtonLink href="#contato" className="mt-3">
              Solicitar proposta
            </ButtonLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
