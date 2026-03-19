import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-brand-strong text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div className="max-w-xl">
          <div className="font-display text-3xl">{siteConfig.name}</div>
          <p className="mt-4 text-sm leading-7 text-white/72">
            Operação especializada em saúde visual escolar, com abordagem técnica,
            humanizada e escalável para municípios, instituições e parceiros privados.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
            Navegação
          </h2>
          <div className="mt-4 grid gap-3 text-sm text-white/78">
            {siteConfig.navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <Link href="/insights">Insights</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
            Contato
          </h2>
          <div className="mt-4 grid gap-3 text-sm text-white/78">
            <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>
            <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
            <a href={`https://wa.me/${siteConfig.whatsapp}`}>WhatsApp comercial</a>
            <span>{siteConfig.location}</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-5 text-center text-xs tracking-[0.08em] text-white/55">
        © 2026 Ver Além. Saúde visual com impacto real e padrão institucional premium.
      </div>
    </footer>
  );
}
