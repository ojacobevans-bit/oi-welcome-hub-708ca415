import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  HeartHandshake,
  Lightbulb,
  MessageCircle,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
  WandSparkles,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Culto de Jovens Vivo | Mais de 500 dinâmicas prontas" },
      {
        name: "description",
        content:
          "Mais de 500 dinâmicas organizadas por objetivo para líderes e pastores de jovens. Escolha, prepare e conduza encontros com mais participação.",
      },
      { property: "og:title", content: "Culto de Jovens Vivo" },
      {
        property: "og:description",
        content: "Seu culto de jovens cheio de vida, sem passar a semana inteira pensando no que fazer.",
      },
    ],
  }),
  component: Index,
});

const painPoints = [
  {
    title: "O culto começa, mas ninguém se solta.",
    description:
      'Os jovens chegam calados, sentam no fundo e participam só quando são "obrigados".',
    icon: Users,
  },
  {
    title: "Domingo chegou e você ainda não sabe o que vai fazer.",
    description:
      "Você pesquisa de última hora, improvisa e fica com a sensação de que poderia ter sido melhor.",
    icon: Clock3,
  },
  {
    title: "A mesma dinâmica de sempre.",
    description:
      "Quando a novidade acaba, o grupo perde o interesse e a frequência cai.",
    icon: WandSparkles,
  },
  {
    title: "Os jovens convivem, mas não criam vínculo.",
    description:
      "Eles se veem toda semana, mas continuam sem se conhecer de verdade.",
    icon: HeartHandshake,
  },
  {
    title: "Falta tempo, falta ideia e sobra cobrança.",
    description:
      "Você lidera por amor ao ministério, mas carrega tudo sozinho e se sente sobrecarregado.",
    icon: CalendarDays,
  },
];

const categories = [
  ["Quebra-gelo", "Comece o culto com o grupo à vontade."],
  ["Integração e comunhão", "Crie amizades e fortaleça os vínculos."],
  ["Descontração", "Inclua momentos leves e divertidos."],
  ["Com a Bíblia", "Atividades baseadas em histórias, personagens e princípios bíblicos."],
  ["Fé e propósito", "Converse sobre escolhas, vida com Deus e identidade."],
  ["Reflexão", "Promova conversas que geram aprendizado."],
  ["Jogos e desafios", "Gincanas e competições para envolver todos."],
  ["Conexão espiritual", "Dinâmicas para aprofundar a participação."],
  ["Datas especiais", "Ideias para o calendário do ano inteiro."],
];

const faqs = [
  ["O material é digital?", "Sim. Você recebe tudo em formato digital e pode acessar pelo celular, tablet ou computador."],
  ["Como recebo o acesso?", "Logo após a confirmação do pagamento, você recebe as instruções de acesso por e-mail."],
  ["Por quanto tempo terei acesso?", "No Plano Completo, o acesso é vitalício, sem mensalidade."],
  ["Preciso ter experiência como líder?", "Não. Cada dinâmica explica como aplicar, então serve tanto para quem está começando quanto para quem já lidera há anos."],
  ["As dinâmicas servem para qualquer culto de jovens?", "O material é organizado por objetivo e pode ser adaptado ao estilo da sua igreja e ao tamanho do seu grupo."],
  ["Posso usar em pequenos grupos e células?", "Sim. As atividades podem ser adaptadas para grupos grandes e pequenos."],
  ["Qual a diferença entre o Essencial e o Completo?", "O Essencial traz a biblioteca de dinâmicas. O Completo inclui também os quatro bônus, as atualizações semanais e o acesso vitalício."],
  ["E se eu não gostar?", "Você tem 7 dias de garantia. Se o material não for o que esperava, pode solicitar o reembolso dentro desse prazo."],
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
        <Sparkles className="h-3.5 w-3.5" />
        {eyebrow}
      </span>
      <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function Index() {
  return (
    <main className="overflow-hidden bg-[#fbfcf9] text-slate-900">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <a href="#" className="flex items-center gap-3" aria-label="Culto de Jovens Vivo - início">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400 text-emerald-950 shadow-lg shadow-emerald-950/10">
              <HeartHandshake className="h-6 w-6" />
            </span>
            <span className="text-sm font-black leading-tight text-white sm:text-base">
              CULTO DE
              <br />
              JOVENS VIVO
            </span>
          </a>
          <a
            href="#ofertas"
            className="hidden rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-100 sm:inline-flex"
          >
            Ver planos <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </div>
      </header>

      <section className="relative isolate bg-[#092d28] pb-20 pt-32 text-white sm:pb-28 sm:pt-40">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_28%,rgba(52,211,153,0.2),transparent_32%),radial-gradient(circle_at_12%_85%,rgba(16,185,129,0.14),transparent_30%)]" />
        <div className="absolute -right-32 top-24 -z-10 h-96 w-96 rounded-full border border-emerald-300/10" />
        <div className="absolute -right-20 top-36 -z-10 h-72 w-72 rounded-full border border-emerald-300/10" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.04fr_0.96fr]">
          <div>
            <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-xs font-bold tracking-wide text-emerald-200 sm:text-sm">
              <Sparkles className="h-4 w-4" /> Para líderes e pastores de jovens
            </span>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.7rem]">
              Seu culto de jovens cheio de <span className="text-emerald-300">vida</span>, sem você passar a semana inteira pensando no que fazer.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-emerald-50/80 sm:text-xl">
              Receba mais de <strong className="text-white">500 dinâmicas organizadas por objetivo</strong>, com roteiros prontos para aplicar no próximo culto, mesmo que você tenha pouco tempo e nenhuma experiência.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#ofertas"
                className="group inline-flex items-center justify-center rounded-full bg-emerald-300 px-7 py-4 text-base font-black text-emerald-950 shadow-xl shadow-emerald-950/30 transition hover:-translate-y-1 hover:bg-emerald-200"
              >
                Quero transformar meus cultos
                <ArrowRight className="ml-3 h-5 w-5 transition group-hover:translate-x-1" />
              </a>
              <span className="text-sm text-emerald-100/70">Acesso imediato · Pagamento único · 7 dias de garantia</span>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-emerald-100/80">
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-300" /> Mais ideias, menos improviso</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-300" /> Passo a passo simples</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-emerald-300/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#123e36] p-3 shadow-2xl shadow-black/30">
              <div className="relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-[1.45rem] bg-[linear-gradient(145deg,#174f43,#0b2e29_65%,#09251f)] px-7 text-center">
                <div className="absolute -left-10 top-8 h-40 w-40 rounded-full bg-emerald-300/10 blur-2xl" />
                <div className="absolute -right-8 bottom-0 h-48 w-48 rounded-full bg-lime-300/10 blur-2xl" />
                <div className="relative mb-5 flex h-20 w-20 items-center justify-center rounded-3xl border border-emerald-200/30 bg-emerald-200/10 text-emerald-200">
                  <Play className="ml-1 h-9 w-9 fill-current" />
                </div>
                <p className="relative text-xs font-bold uppercase tracking-[0.22em] text-emerald-200">Apresentação do material</p>
                <h2 className="relative mt-3 text-2xl font-black text-white sm:text-3xl">Mais participação. Menos improviso.</h2>
                <p className="relative mt-3 max-w-sm text-sm leading-6 text-emerald-50/70">Área reservada para inserir seu vídeo de apresentação de 60 a 90 segundos.</p>
                <span className="relative mt-6 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white/80">Vídeo demonstrativo</span>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-5 hidden rounded-2xl border border-emerald-100 bg-white p-4 text-slate-900 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800"><BookOpen className="h-5 w-5" /></span>
                <span><strong className="block text-lg font-black">+500</strong><span className="text-xs text-slate-500">ideias para seus encontros</span></span>
              </div>
            </div>
          </div>
        </div>
        <a href="#dores" className="mx-auto mt-16 flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-100/60 transition hover:text-white">
          Continue conhecendo <ArrowDown className="h-4 w-4" />
        </a>
      </section>

      <section id="dores" className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="A realidade de quem lidera" title="Você reconhece alguma dessas situações?" description="Liderar um grupo de jovens é especial — mas isso não significa que preparar cada encontro precise ser uma tarefa solitária." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {painPoints.map((item, index) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="group rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_12px_35px_-28px_rgba(15,23,42,0.25)] transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl">
                  <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800 transition group-hover:bg-emerald-100">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="mb-3 block text-xs font-black uppercase tracking-[0.15em] text-emerald-700">0{index + 1}</span>
                  <h3 className="text-xl font-extrabold leading-snug text-slate-950">{item.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{item.description}</p>
                </article>
              );
            })}
          </div>
          <div className="mt-10 rounded-3xl bg-[#0d342d] px-6 py-8 text-center text-white sm:px-10">
            <p className="text-xl font-bold sm:text-2xl">Você não precisa de mais esforço.</p>
            <p className="mt-2 text-2xl font-black text-emerald-300 sm:text-3xl">Precisa de um caminho pronto.</p>
          </div>
        </div>
      </section>

      <section id="solucao" className="bg-[#f0f6f0] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Conheça a solução" title="Apresentamos o Culto de Jovens Vivo" description="Uma biblioteca de dinâmicas e roteiros pensada para quem lidera jovens na vida real, com pouco tempo e muita vontade de ver o grupo crescer. Em vez de pesquisar, você escolhe pelo objetivo, aplica e conduz o encontro com mais tranquilidade." />
          <div className="mb-20 grid gap-5 md:grid-cols-3">
            {[
              ["01", "Escolha o objetivo do culto", "Quebrar o gelo, integrar, refletir, trabalhar a Palavra ou celebrar uma data especial.", Lightbulb],
              ["02", "Abra a dinâmica e siga o passo a passo", "Cada atividade apresenta o que você precisa, quanto tempo leva e como conduzir.", BookOpen],
              ["03", "Aplique e envolva o grupo", "Crie espaço para mais risadas, conversas e participação entre os jovens.", Users],
            ].map(([number, title, description, Icon]) => {
              const StepIcon = Icon as typeof Lightbulb;
              return (
                <article key={number as string} className="rounded-3xl border border-emerald-900/10 bg-white p-7 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black tracking-widest text-emerald-700">{number as string}</span>
                    <StepIcon className="h-7 w-7 text-emerald-700" />
                  </div>
                  <h3 className="mt-8 text-xl font-black text-slate-950">{title as string}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{description as string}</p>
                </article>
              );
            })}
          </div>

          <div className="grid items-start gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <span className="inline-flex rounded-full bg-emerald-200 px-4 py-2 text-xs font-black uppercase tracking-[0.15em] text-emerald-950">Dentro da biblioteca</span>
              <h3 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Ideias para diferentes momentos do seu ministério.</h3>
              <p className="mt-5 leading-7 text-slate-600">Encontre a atividade certa para o propósito do encontro, seja para descontrair, fortalecer amizades ou abrir espaço para uma conversa com significado.</p>
              <div className="mt-8 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-white p-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800"><BookOpen className="h-5 w-5" /></span>
                <span><strong className="block text-sm font-black text-slate-900">+500 dinâmicas</strong><span className="text-xs text-slate-500">Organizadas para facilitar sua escolha</span></span>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {categories.map(([title, description], index) => (
                <div key={title} className="flex gap-4 rounded-2xl border border-emerald-900/10 bg-white p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-sm font-black text-emerald-800">{String(index + 1).padStart(2, "0")}</span>
                  <div><h4 className="font-extrabold text-slate-950">{title}</h4><p className="mt-1 text-sm leading-6 text-slate-600">{description}</p></div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 rounded-[2rem] bg-[#0d342d] p-8 text-white sm:p-10">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-emerald-300">Feito para servir sua realidade</p>
                <h3 className="mt-3 text-2xl font-black sm:text-3xl">Para quem é o Culto de Jovens Vivo?</h3>
                <p className="mt-3 max-w-3xl leading-7 text-emerald-50/75">Líderes de jovens, pastores, auxiliares, líderes de células e pequenos grupos — inclusive quem está começando agora no ministério.</p>
              </div>
              <Users className="hidden h-20 w-20 text-emerald-300/80 md:block" />
            </div>
          </div>
        </div>
      </section>

      <section id="ofertas" className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Escolha seu acesso" title="Escolha como você quer começar" description="Pagamento único · Acesso imediato · Sem mensalidade" />
          <div className="grid items-stretch gap-6 lg:grid-cols-2">
            <article className="flex flex-col rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
              <div className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Plano essencial</div>
              <h3 className="mt-3 text-2xl font-black text-slate-950">ESSENCIAL</h3>
              <div className="mt-7 flex items-end gap-2"><span className="text-5xl font-black tracking-tight text-slate-950">R$ 12,90</span></div>
              <p className="mt-2 text-sm text-slate-500">Pagamento único</p>
              <div className="my-8 h-px bg-slate-100" />
              <ul className="space-y-4 text-sm leading-6 text-slate-700">
                <li className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" /> Biblioteca com +500 dinâmicas organizadas por objetivo</li>
                <li className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" /> Acesso imediato</li>
              </ul>
              <a href="#checkout" className="mt-auto inline-flex items-center justify-center rounded-full border-2 border-emerald-800 px-6 py-4 font-black text-emerald-900 transition hover:bg-emerald-50">Quero o Essencial <ArrowRight className="ml-2 h-5 w-5" /></a>
            </article>

            <article className="relative flex flex-col rounded-[2rem] border-2 border-emerald-500 bg-[#0d342d] p-8 text-white shadow-2xl shadow-emerald-950/15 sm:p-10">
              <div className="absolute right-7 top-0 -translate-y-1/2 rounded-full bg-emerald-300 px-5 py-2 text-xs font-black uppercase tracking-wider text-emerald-950 shadow-lg">Mais escolhido</div>
              <div className="text-xs font-black uppercase tracking-[0.2em] text-emerald-300">A experiência completa</div>
              <h3 className="mt-3 text-2xl font-black">COMPLETO</h3>
              <p className="mt-5 text-sm text-emerald-100/60 line-through">De R$ 127,00</p>
              <div className="mt-1 flex items-end gap-2"><span className="text-5xl font-black tracking-tight text-white">R$ 24,90</span></div>
              <p className="mt-2 text-sm text-emerald-100/70">Pagamento único</p>
              <div className="my-7 h-px bg-white/15" />
              <ul className="space-y-5 text-sm leading-6 text-emerald-50/90">
                <li className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" /><span><strong className="text-white">Biblioteca com +500 dinâmicas</strong></span></li>
                <li className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" /><span><strong className="text-white">Bônus 1: Planejador Anual do Líder</strong><br />Organize temas, encontros e objetivos do ano inteiro.</span></li>
                <li className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" /><span><strong className="text-white">Bônus 2: 50 Reflexões e Ilustrações</strong><br />Histórias curtas para mensagens e conversas com o grupo.</span></li>
                <li className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" /><span><strong className="text-white">Bônus 3: Kit Datas Especiais</strong><br />Ideias para Páscoa, Natal, retiros e datas da igreja.</span></li>
                <li className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" /><span><strong className="text-white">Bônus 4: Roteiros de Culto Prontos</strong><br />Abertura, dinâmica, reflexão e encerramento passo a passo.</span></li>
                <li className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" /> Atualizações semanais</li>
                <li className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" /> Acesso vitalício</li>
                <li className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" /> 7 dias de garantia</li>
              </ul>
              <a href="#checkout" className="mt-9 inline-flex items-center justify-center rounded-full bg-emerald-300 px-6 py-4 font-black text-emerald-950 shadow-lg transition hover:-translate-y-1 hover:bg-emerald-200">Quero o Completo <ArrowRight className="ml-2 h-5 w-5" /></a>
              <p className="mt-4 text-center text-xs text-emerald-100/60">Compra segura · Acesso imediato por e-mail</p>
            </article>
          </div>
          <div id="checkout" className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-4 text-center text-sm text-slate-500">
            Os botões estão preparados para receber os links de checkout dos planos.
          </div>
        </div>
      </section>

      <section className="bg-[#f0f6f0] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Histórias que inspiram" title="Quem já aplica, recomenda" description="Este espaço foi preparado para receber relatos verdadeiros de líderes que utilizam o material." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {["Líder de jovens", "Auxiliar de jovens", "Líder de célula", "Pastor de jovens"].map((role, index) => (
              <article key={role} className="rounded-3xl border border-slate-200 bg-white p-6">
                <div className="mb-5 flex gap-1 text-amber-400" aria-label="Área reservada para avaliação"><span>★</span><span>★</span><span>★</span><span>★</span><span>★</span></div>
                <p className="text-sm leading-6 text-slate-500">Adicione aqui um depoimento real de quem já utilizou o material, com autorização para divulgação.</p>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <strong className="block text-sm text-slate-900">[Nome do participante]</strong>
                  <span className="mt-1 block text-xs text-slate-500">{role} · [Cidade/UF]</span>
                </div>
                <span className="mt-4 inline-flex rounded-full bg-amber-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-800">Inserir depoimento real {index + 1}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="Tire suas dúvidas" title="Perguntas frequentes" description="Tudo o que você precisa saber antes de começar." />
          <div className="space-y-3">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-emerald-300 open:shadow-sm sm:p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-bold text-slate-900 marker:content-none">
                  {question}
                  <ChevronDown className="h-5 w-5 shrink-0 text-emerald-800 transition group-open:rotate-180" />
                </summary>
                <p className="mt-4 max-w-3xl pr-8 text-sm leading-7 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0d342d] px-5 py-20 text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-300 text-emerald-950"><ShieldCheck className="h-8 w-8" /></span>
          <p className="mt-7 text-xs font-black uppercase tracking-[0.2em] text-emerald-300">Sua compra protegida</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">7 dias para testar sem risco</h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-emerald-50/75 sm:text-lg">Acesse o material, escolha uma dinâmica e aplique no seu próximo encontro. Se por qualquer motivo você sentir que não é para você, poderá solicitar o reembolso em até 7 dias após a compra, conforme as condições legais aplicáveis.</p>
          <p className="mt-7 text-xl font-black text-emerald-300 sm:text-2xl">Você só continua se valer a pena.</p>
          <a href="#ofertas" className="mt-9 inline-flex items-center justify-center rounded-full bg-emerald-300 px-8 py-4 font-black text-emerald-950 shadow-xl transition hover:-translate-y-1 hover:bg-emerald-200">Quero começar agora <ArrowRight className="ml-3 h-5 w-5" /></a>
        </div>
      </section>

      <footer className="bg-[#08251f] px-5 py-9 text-emerald-50/65 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-black tracking-wide text-white">CULTO DE JOVENS VIVO</p>
            <p className="mt-2 text-xs">© 2026 Culto de Jovens Vivo. Todos os direitos reservados.</p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold">
            <a href="#privacidade" className="transition hover:text-emerald-300">Política de Privacidade</a>
            <a href="#termos" className="transition hover:text-emerald-300">Termos de Uso</a>
            <a href="mailto:contato@seudominio.com" className="transition hover:text-emerald-300">Contato</a>
          </nav>
        </div>
        <p className="mx-auto mt-6 max-w-7xl border-t border-white/10 pt-5 text-[11px] leading-5 text-emerald-100/40">Antes de publicar, conecte os links de checkout, substitua os espaços de depoimentos por relatos reais autorizados e configure os links das políticas e o e-mail de contato.</p>
      </footer>
    </main>
  );
}
