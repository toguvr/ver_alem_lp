import {
  ArrowRight,
  BadgeCheck,
  Building2,
  ChartNoAxesCombined,
  Eye,
  HeartHandshake,
  Hospital,
  MessageCircle,
  School,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ContactForm } from "@/components/site/contact-form";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site";

const differentiators = [
  {
    title: "Operação completa no local",
    description:
      "A Ver Além planeja, instala e executa jornadas de atendimento dentro das escolas, reduzindo atrito e ampliando adesão.",
    icon: Hospital,
  },
  {
    title: "Credibilidade institucional",
    description:
      "Modelo desenhado para dialogar com secretarias, gestores, conselhos e parceiros privados com clareza, governança e previsibilidade.",
    icon: ShieldCheck,
  },
  {
    title: "Experiência humanizada",
    description:
      "Fluxos acolhedores para crianças, responsáveis e equipes pedagógicas, com comunicação simples e acompanhamento transparente.",
    icon: HeartHandshake,
  },
  {
    title: "Impacto mensurável",
    description:
      "Indicadores, relatórios e narrativa de impacto que ajudam a justificar investimento, continuidade e expansão territorial.",
    icon: ChartNoAxesCombined,
  },
];

const services = [
  {
    title: "Programas para prefeituras e secretarias",
    description:
      "Estruturação de ações de saúde visual para redes públicas com logística, cronograma, atendimento e entrega de óculos.",
    icon: Building2,
  },
  {
    title: "Atendimento oftalmológico em escolas",
    description:
      "Triagem, exames e fluxo de encaminhamento desenhados para maximizar cobertura e reduzir ausências em ambiente escolar.",
    icon: School,
  },
  {
    title: "Parcerias ESG e patrocínios de impacto",
    description:
      "Projetos para marcas e empresas que desejam associar reputação a resultado social verificável e bem comunicado.",
    icon: Sparkles,
  },
];

const testimonials = [
  {
    quote:
      "A proposta combina cuidado clínico, organização e uma execução que conversa com a realidade da rede pública. Isso muda o nível da parceria.",
    author: "Gestão educacional",
  },
  {
    quote:
      "O valor não está só no exame. Está em criar um processo que reduz barreira de acesso e devolve autonomia para quem precisa enxergar melhor.",
    author: "Parceiro institucional",
  },
  {
    quote:
      "A Ver Além trata saúde visual como estratégia de aprendizagem, permanência escolar e dignidade. Essa visão é rara.",
    author: "Apoiador do projeto",
  },
];

const steps = [
  "Diagnóstico da demanda e alinhamento com a instituição.",
  "Planejamento operacional, agenda e comunicação com a comunidade.",
  "Execução dos atendimentos oftalmológicos e escolha de armações.",
  "Entrega dos óculos, indicadores e próximos passos para expansão.",
];

const faqs = [
  {
    question: "A Ver Além atende apenas escolas públicas?",
    answer:
      "O foco principal está em redes públicas e iniciativas de impacto, mas o modelo também pode ser adaptado para projetos institucionais, fundações e parceiros estratégicos.",
  },
  {
    question: "Quais regiões podem ser atendidas?",
    answer:
      "A operação parte do Rio de Janeiro e pode ser estruturada para outros municípios conforme escopo, viabilidade logística e modelo de parceria.",
  },
  {
    question: "A empresa entrega apenas triagem ou o ciclo completo?",
    answer:
      "A proposta da Ver Além é trabalhar o ciclo completo: diagnóstico, exames, orientação, escolha de armações, entrega de óculos e leitura de impacto.",
  },
  {
    question: "Como funciona para empresas ou patrocinadores?",
    answer:
      "A parceria pode ser montada como apoio institucional, programa ESG, patrocínio temático ou ação com indicadores de reputação e transformação social.",
  },
];

export function HomePage() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=Olá%2C%20quero%20entender%20como%20a%20Ver%20Além%20pode%20atender%20minha%20instituição.`;

  return (
    <div className="page-shell min-h-screen">
      <a href="#conteudo" className="sr-only-focusable">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <section className="relative overflow-hidden px-6 pb-24 pt-10 md:pb-32">
          <div className="hero-ring absolute inset-x-0 top-12 mx-auto h-[32rem] max-w-5xl blur-2xl" />
          <div className="section-grid absolute inset-0 opacity-35" />
          <div className="mx-auto grid max-w-7xl items-center gap-14 pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:pt-24">
            <Reveal className="relative z-10">
              <span className="inline-flex rounded-full border border-brand/20 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-strong backdrop-blur">
                Saúde visual com padrão institucional
              </span>
              <h1 className="font-display mt-8 max-w-4xl text-5xl leading-[1.02] text-balance text-foreground md:text-7xl">
                Acesso à saúde visual com <span className="text-gradient">sofisticação operacional</span>,
                acolhimento e impacto mensurável.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted md:text-xl">
                A Ver Além desenha e executa programas de saúde visual para escolas,
                municípios e parceiros estratégicos que buscam credibilidade, eficiência e
                uma entrega realmente transformadora.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <ButtonLink href="#contato" className="gap-2">
                  Solicitar proposta <ArrowRight className="size-4" />
                </ButtonLink>
                <ButtonLink href={whatsappUrl} variant="secondary">
                  Falar no WhatsApp
                </ButtonLink>
              </div>
              <div className="mt-12 grid max-w-3xl gap-4 sm:grid-cols-3">
                {[
                  ["80%", "das crianças em idade escolar nunca fizeram exame oftalmológico."],
                  ["45M+", "de brasileiros precisam de óculos e seguem sem acesso adequado."],
                  ["360°", "de operação, do planejamento à entrega final."],
                ].map(([value, label]) => (
                  <div key={value} className="rounded-[1.75rem] border bg-white/65 p-5 backdrop-blur">
                    <div className="text-3xl font-semibold text-brand-strong">{value}</div>
                    <p className="mt-2 text-sm leading-6 text-muted">{label}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15} className="relative">
              <div className="card-premium relative overflow-hidden rounded-[2rem] border p-6 md:p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(29,111,114,0.18),_transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.84),rgba(232,237,240,0.74))]" />
                <div className="relative">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-[1.6rem] bg-brand-strong p-6 text-white">
                      <Eye className="size-8" />
                      <h2 className="mt-8 text-2xl font-semibold">Visão como vetor de aprendizagem</h2>
                      <p className="mt-4 text-sm leading-7 text-white/76">
                        Quando o acesso ao exame e ao óculos acontece com fluidez, a escola
                        ganha aderência, a família ganha segurança e o estudante recupera
                        capacidade de atenção, leitura e participação.
                      </p>
                    </div>
                    <div className="rounded-[1.6rem] bg-white/90 p-6">
                      <div className="flex items-center gap-3 text-sm font-semibold text-brand-strong">
                        <BadgeCheck className="size-5" />
                        Entrega premium, mesmo em escala
                      </div>
                      <ul className="mt-8 grid gap-4 text-sm leading-7 text-muted">
                        <li>Planejamento com gestores e instituições.</li>
                        <li>Atendimento oftalmológico em ambiente escolar.</li>
                        <li>Escolha de armações e entrega de óculos.</li>
                        <li>Relatórios e narrativa de impacto para continuidade.</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-3">
                    {[
                      "Acolhimento",
                      "Tecnologia aplicada",
                      "Governança operacional",
                    ].map((tag) => (
                      <div
                        key={tag}
                        className="rounded-[1.4rem] border border-white/70 bg-white/70 px-4 py-4 text-center text-sm font-medium text-foreground"
                      >
                        {tag}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="sobre" className="px-6 py-24">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.95fr_1.05fr]">
            <Reveal>
              <SectionHeading
                eyebrow="Posicionamento"
                title="Uma marca pensada para unir cuidado clínico, reputação e capacidade de execução."
                description="A Ver Além nasce da convicção de que saúde visual não pode depender de acesso improvável. Por isso, a empresa organiza jornadas completas de atendimento em contextos escolares e institucionais, reduzindo barreiras logísticas e elevando a percepção de valor para todos os envolvidos."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card-premium rounded-[2rem] border p-8">
                <div className="grid gap-6 md:grid-cols-2">
                  {[
                    [
                      "Propósito",
                      "Levar saúde visual com seriedade, escala e sensibilidade para quem mais precisa.",
                    ],
                    [
                      "Abordagem",
                      "Combinar eficiência operacional, experiência acolhedora e comunicação institucional madura.",
                    ],
                    [
                      "Valor percebido",
                      "Fazer a entrega parecer tão cuidadosa quanto o impacto que ela produz.",
                    ],
                    [
                      "Essência",
                      "Tecnologia, confiança, proximidade humana e autoridade na execução.",
                    ],
                  ].map(([title, text]) => (
                    <div key={title} className="rounded-[1.5rem] bg-white/82 p-5">
                      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                      <p className="mt-3 text-sm leading-7 text-muted">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="diferenciais" className="px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeading
                eyebrow="Diferenciais"
                title="Por que a Ver Além entrega mais valor do que uma ação pontual."
                description="O diferencial está em tratar saúde visual como uma operação de alta confiança, com desenho estratégico, comunicação clara e experiência coerente da primeira conversa à entrega dos óculos."
                align="center"
              />
            </Reveal>
            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {differentiators.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.06}>
                  <div className="card-premium h-full rounded-[2rem] border p-7">
                    <item.icon className="size-8 text-brand-strong" />
                    <h3 className="mt-8 text-2xl font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.14} className="mt-10 flex justify-center">
              <ButtonLink href={whatsappUrl}>Conversar com a equipe</ButtonLink>
            </Reveal>
          </div>
        </section>

        <section id="servicos" className="px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeading
                eyebrow="Soluções"
                title="Serviços estruturados para gerar confiança antes, durante e depois da execução."
                description="A marca foi reposicionada como parceira estratégica para instituições que precisam de uma entrega profissional, clara e replicável."
              />
            </Reveal>
            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {services.map((service, index) => (
                <Reveal key={service.title} delay={index * 0.08}>
                  <article className="relative overflow-hidden rounded-[2rem] border bg-brand-strong p-8 text-white shadow-premium">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(216,168,95,0.3),_transparent_30%)]" />
                    <div className="relative">
                      <service.icon className="size-10 text-accent" />
                      <h3 className="mt-10 text-2xl font-semibold">{service.title}</h3>
                      <p className="mt-4 text-sm leading-7 text-white/76">{service.description}</p>
                      <a
                        href="#contato"
                        className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent"
                      >
                        Solicitar apresentação <ArrowRight className="size-4" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-24">
          <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-brand-soft px-6 py-16 md:px-10">
            <Reveal>
              <SectionHeading
                eyebrow="Prova social"
                title="Uma operação que sustenta autoridade porque faz sentido para quem contrata e para quem recebe o cuidado."
                description="Mesmo quando a conversa começa pelo impacto, a decisão de compra costuma acontecer pela confiança. Por isso, o novo site reforça credibilidade, clareza de processo e maturidade institucional."
              />
            </Reveal>
            <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <Reveal>
                <div className="rounded-[2rem] bg-white p-8 shadow-premium">
                  <div className="grid gap-6 sm:grid-cols-2">
                    {[
                      ["Atendimento completo", "Do diagnóstico à entrega dos óculos."],
                      ["Modelo escalável", "Adaptável a municípios e redes maiores."],
                      ["Comunicação institucional", "Material claro para gestores e parceiros."],
                      ["Foco em resultado", "Aumento de acesso e leitura de impacto."],
                    ].map(([title, copy]) => (
                      <div key={title}>
                        <div className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-strong">
                          {title}
                        </div>
                        <p className="mt-2 text-sm leading-7 text-muted">{copy}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
              <div className="grid gap-6">
                {testimonials.map((item, index) => (
                  <Reveal key={item.author} delay={index * 0.06}>
                    <blockquote className="card-premium rounded-[2rem] border p-7">
                      <p className="text-lg leading-8 text-foreground">“{item.quote}”</p>
                      <footer className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-brand-strong">
                        {item.author}
                      </footer>
                    </blockquote>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal delay={0.1} className="mt-10">
              <ButtonLink href="#contato">Quero entender a implantação</ButtonLink>
            </Reveal>
          </div>
        </section>

        <section id="como-funciona" className="px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeading
                eyebrow="Como funciona"
                title="Um processo simples para reduzir atrito e acelerar decisão."
                description="O fluxo foi desenhado para deixar claro o caminho da parceria, minimizar dúvidas e tornar o contato comercial mais eficiente."
                align="center"
              />
            </Reveal>
            <div className="mt-14 grid gap-6 lg:grid-cols-4">
              {steps.map((step, index) => (
                <Reveal key={step} delay={index * 0.06}>
                  <div className="rounded-[2rem] border bg-white/74 p-7">
                    <div className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-strong">
                      Etapa {index + 1}
                    </div>
                    <p className="mt-6 text-base leading-7 text-foreground">{step}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeading
                eyebrow="FAQ"
                title="Perguntas que ajudam a tirar objeções e reforçam relevância semântica para SEO."
                description="A seção abaixo foi escrita para responder dúvidas de gestores, parceiros e patrocinadores, fortalecendo conversão e cobertura de intenção de busca."
              />
            </Reveal>
            <div className="mt-14 grid gap-5">
              {faqs.map((item, index) => (
                <Reveal key={item.question} delay={index * 0.05}>
                  <details className="rounded-[2rem] border bg-white/78 p-6 shadow-sm open:shadow-premium">
                    <summary className="cursor-pointer list-none text-lg font-semibold text-foreground">
                      {item.question}
                    </summary>
                    <p className="mt-4 max-w-4xl text-sm leading-7 text-muted">{item.answer}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="px-6 py-24">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <div className="rounded-[2.4rem] bg-brand-strong p-8 text-white shadow-premium md:p-10">
                <span className="inline-flex rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/75">
                  Conversão
                </span>
                <h2 className="font-display mt-7 text-4xl text-balance md:text-5xl">
                  Vamos estruturar uma proposta consistente para a sua instituição.
                </h2>
                <p className="mt-5 text-base leading-8 text-white/76">
                  Se você representa prefeitura, escola, secretaria, fundação ou empresa
                  parceira, este é o ponto de entrada ideal para discutir escopo, cidade,
                  cronograma e formato de implantação.
                </p>
                <div className="mt-10 grid gap-4 text-sm text-white/78">
                  <div className="flex items-center gap-3">
                    <MessageCircle className="size-5 text-accent" />
                    WhatsApp para resposta rápida e alinhamento inicial.
                  </div>
                  <div className="flex items-center gap-3">
                    <Building2 className="size-5 text-accent" />
                    Atendimento consultivo para instituições e parceiros de impacto.
                  </div>
                </div>
                <div className="mt-10">
                  <ButtonLink href={whatsappUrl} variant="secondary">
                    Ir para o WhatsApp
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card-premium rounded-[2.4rem] border p-8 md:p-10">
                <h3 className="text-2xl font-semibold text-foreground">Solicite atendimento</h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  Preencha o formulário e envie um briefing inicial. A estrutura está pronta
                  para integração com CRM, automações e fluxos comerciais.
                </p>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <a
        href={whatsappUrl}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-brand-strong px-5 py-3 text-sm font-semibold text-white shadow-premium transition hover:-translate-y-0.5 hover:bg-brand"
      >
        <MessageCircle className="size-4" />
        WhatsApp
      </a>
      <Footer />
    </div>
  );
}
