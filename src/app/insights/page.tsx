import type { Metadata } from "next";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Hub editorial preparado para artigos sobre saúde visual escolar, prevenção, impacto social e gestão de programas institucionais.",
  alternates: {
    canonical: "/insights",
  },
};

export default function InsightsPage() {
  return (
    <div className="page-shell min-h-screen">
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-24">
        <span className="inline-flex rounded-full bg-brand-soft px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-strong">
          Conteúdo estratégico
        </span>
        <h1 className="font-display mt-7 text-5xl text-balance text-foreground md:text-6xl">
          Hub preparado para ampliar autoridade orgânica da marca.
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-muted">
          Esta rota foi criada para receber futuramente conteúdos sobre saúde visual,
          evasão escolar, programas municipais, prevenção e impacto social. Ela já está
          pronta para apoiar a estratégia de SEO editorial da Ver Além.
        </p>
      </main>
      <Footer />
    </div>
  );
}
