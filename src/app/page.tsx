import type { Metadata } from "next";
import { HomePage } from "@/components/site/home-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Saúde visual para escolas, municípios e parceiros",
  description:
    "Programas de saúde visual com atendimento oftalmológico itinerante, óculos e operação humanizada para escolas, secretarias e instituições parceiras.",
  alternates: {
    canonical: "/",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.supportEmail,
  telephone: siteConfig.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rio de Janeiro",
    addressRegion: "RJ",
    addressCountry: "BR",
  },
  areaServed: "Brasil",
  description: siteConfig.description,
  sameAs: [],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "A Ver Além atende apenas escolas públicas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "O foco principal está em redes públicas e iniciativas de impacto, mas o modelo também pode ser adaptado para projetos institucionais, fundações e parceiros estratégicos.",
      },
    },
    {
      "@type": "Question",
      name: "Quais regiões podem ser atendidas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A operação parte do Rio de Janeiro e pode ser estruturada para outros municípios conforme escopo, viabilidade logística e modelo de parceria.",
      },
    },
    {
      "@type": "Question",
      name: "A empresa entrega apenas triagem ou o ciclo completo?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A proposta da Ver Além é trabalhar o ciclo completo: diagnóstico, exames, orientação, escolha de armações, entrega de óculos e leitura de impacto.",
      },
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HomePage />
    </>
  );
}
