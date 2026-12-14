import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";

// Os 5 estudos de caso do portfólio de design. Tudo o que aparece nas telas é desenhado em HTML/CSS.
type Project = {
  id: string; n: string; name: string; area: string; segment: string; line: string;
  colors: [string, string][]; // [nome, hex]
  type: [string, string]; // fonte de título, fonte de texto
  bg: string; ink: string; accent: string;
  challenge: string; goal: string;
  research: string[]; process: string[];
  solution: string; applications: string[]; learned: string;
};

export const PROJECTS: Project[] = [
  {
    id: "origem", n: "01", name: "ORIGEM", area: "Branding e identidade visual", segment: "Cafeteria de cafés especiais brasileiros",
    line: "Uma marca de café que fala de terra, de gente e de origem, sem cair no clichê do grão marrom.",
    colors: [["Torra", "#3B2418"], ["Terracota", "#C65A2E"], ["Creme", "#F3E6D3"], ["Folha", "#6E7B4A"]],
    type: ["Fraunces", "Mulish"], bg: "#F3E6D3", ink: "#3B2418", accent: "#C65A2E",
    challenge: "Cafeterias de cafés especiais costumam se parecer: grão, xícara fumegante e tons de marrom. A ORIGEM precisava se diferenciar e mostrar que cada café tem uma região de origem por trás.",
    goal: "Criar uma identidade completa, do logotipo à fachada, que transmita autenticidade, sofisticação e proximidade, valorizando a cultura brasileira.",
    research: ["Público: adultos de 25 a 45 anos que tratam o café como pequeno ritual do dia.", "Concorrentes: marcas que repetem grão, xícara e lettering de quadro-negro.", "Referências: rótulos de vinho, mapas de relevo, cerâmica brasileira e azulejaria."],
    process: ["Moodboard com terra, cerâmica e curvas de nível de mapas.", "Três rotas de símbolo: selo, monograma O e horizonte.", "Escolha do horizonte: o O cortado por uma linha, como o sol nascendo atrás da serra.", "Testes de redução no copo, na sacola e no avatar do Instagram."],
    solution: "Um símbolo simples (o O com a linha do horizonte), o nome em serifa contemporânea e uma paleta tirada do solo: torra, terracota, creme e folha. Cada café ganha uma etiqueta com a região e a altitude da fazenda.",
    applications: ["Embalagens de 250 g (3 origens)", "Copos e luvas", "Sacola kraft", "Porta-copo e cartão fidelidade", "Loja on-line", "Cardápio digital"],
    learned: "Um bom símbolo nasce de uma ideia (o horizonte), não de um objeto óbvio (o grão). Testar a marca em tamanho pequeno logo no início evitou retrabalho.",
  },
  {
    id: "viva", n: "02", name: "VIVA", area: "UI/UX Design · App mobile", segment: "Bem-estar e hábitos saudáveis",
    line: "Um app de hábitos que comemora o pequeno progresso em vez de cobrar a sequência perfeita.",
    colors: [["Lima", "#D7F75B"], ["Violeta", "#6C4DFF"], ["Noite", "#15131F"], ["Menta", "#EEF9F0"]],
    type: ["Mulish", "Mulish"], bg: "#EEF9F0", ink: "#15131F", accent: "#6C4DFF",
    challenge: "Apps de hábitos costumam punir quem perde um dia: a sequência zera e a pessoa desiste. O público, jovens adultos com rotina corrida, precisava de algo mais gentil e fácil de usar.",
    goal: "Desenhar uma experiência intuitiva e acessível para organizar hábitos, acompanhar atividades e definir metas, com foco em constância e não em perfeição.",
    research: ["Personas: a estudante que trabalha e o recém-formado que quer voltar a se exercitar.", "Jornada: o abandono acontece no 3º ou 4º dia, quando a sequência quebra.", "Referências: apps de meditação, anéis de atividade e calendários de papel."],
    process: ["Arquitetura da informação com 4 áreas: Hoje, Hábitos, Metas e Perfil.", "Wireframes de baixa fidelidade do onboarding e do dashboard.", "Design system com cores, tipografia, botões, cartões e anéis de progresso.", "Protótipo navegável e roteiro de teste de usabilidade com 5 tarefas."],
    solution: "Um dashboard com anéis de progresso por hábito, onboarding em 3 telas e a 'semana flexível': a meta é semanal, então perder um dia não zera nada. Contraste alto, alvos de toque grandes e textos curtos.",
    applications: ["Cadastro e login", "Onboarding", "Dashboard 'Hoje'", "Lista de hábitos", "Metas da semana", "Histórico de evolução", "Perfil"],
    learned: "Mudar a regra (meta semanal em vez de sequência diária) resolveu mais do que qualquer ajuste visual. Acessibilidade pensada desde o wireframe sai mais barata.",
  },
  {
    id: "lumiere", n: "03", name: "LUMIÈRE", area: "Social media e estratégia de conteúdo", segment: "Skincare contemporâneo",
    line: "Um Instagram de skincare que ensina antes de vender, com uma grade que parece uma revista.",
    colors: [["Blush", "#F2C6BC"], ["Champanhe", "#E8D8C4"], ["Cacau", "#5A3E36"], ["Pérola", "#FFFBF7"]],
    type: ["Instrument Serif", "Mulish"], bg: "#FFFBF7", ink: "#5A3E36", accent: "#D98B7A",
    challenge: "Uma marca nova de skincare precisava ganhar reconhecimento em um mercado lotado, onde muitos perfis só postam produto e promoção.",
    goal: "Construir a presença digital da LUMIÈRE: educar o público, criar confiança e divulgar os produtos com uma comunicação sofisticada.",
    research: ["Público: mulheres de 22 a 38 anos que pesquisam ingredientes antes de comprar.", "Pilares: educar, mostrar a rotina, prova social e lançamento.", "Tom de voz: calmo, direto e sem promessa milagrosa."],
    process: ["Definição de posicionamento, tom de voz e 4 pilares de conteúdo.", "Grade de 9 posts planejada em blocos de cor para o feed respirar.", "Carrosséis educativos com 1 ideia por slide e CTA no último.", "Calendário mensal com dia, formato, pilar e legenda."],
    solution: "Uma grade em blush, champanhe e cacau, com títulos em serifa e fotos de produto em fundo liso. Carrosséis do tipo 'rotina em 3 passos', stories com enquete e uma campanha de lançamento do sérum.",
    applications: ["Linha de produtos e cartucho", "Perfil do Instagram", "Grade de publicações", "Carrosséis educativos", "Stories com enquete", "Campanha de lançamento"],
    learned: "Planejar a grade inteira antes de criar cada post deixa o perfil coerente. Conteúdo que ensina gera mais conversa no direct do que conteúdo que só vende.",
  },
  {
    id: "flow", n: "04", name: "FLOW", area: "Automação de atendimento · Produto digital", segment: "Atendimento nas redes para pequenos negócios",
    line: "Um assistente para Instagram e WhatsApp que responde o cliente na hora e passa para a equipe o que precisa de gente.",
    colors: [["Elétrico", "#3D5AFE"], ["Lilás", "#C9B8FF"], ["Noite", "#0F1222"], ["Névoa", "#F4F5FB"]],
    type: ["Mulish", "IBM Plex Mono"], bg: "#F4F5FB", ink: "#0F1222", accent: "#3D5AFE",
    challenge: "Pequenos negócios recebem as mesmas perguntas o dia inteiro no direct e no WhatsApp: horário, preço, entrega. Quem demora a responder perde a venda, e quem responde tudo à mão não tem tempo para mais nada.",
    goal: "Criar a marca e a plataforma FLOW: responder as dúvidas comuns na hora, organizar pedidos e agendamentos e passar para uma pessoa os casos que pedem atenção.",
    research: ["Levantamento das perguntas mais repetidas em 3 negócios: confeitaria, clínica e loja de roupas.", "Dores: mensagens sem resposta à noite, pedido perdido no meio da conversa e cliente irritado com robô que não entende.", "Referências: apps de mensagem, centrais de atendimento e painéis de gestão."],
    process: ["Mapa do fluxo: mensagem → saudação → dúvidas frequentes → triagem → atendente → agenda e pedidos.", "Roteiro das respostas no tom de voz de cada marca, com o botão 'falar com atendente' sempre visível.", "Desenho da automação com Make, IA e integração com Instagram e WhatsApp.", "Marca, design system e telas da caixa de entrada, da conversa e do painel."],
    solution: "A marca FLOW (um balão de conversa com uma onda: a conversa que flui) e uma plataforma com caixa de entrada única para Instagram e WhatsApp, etiquetas de status (respondido pelo assistente, aguardando atendente, pedido confirmado), respostas que usam o cardápio e os horários da marca e passagem para a equipe com todo o histórico.",
    applications: ["Logotipo e ícone do app", "Caixa de entrada unificada", "Conversa com menu de respostas", "Encaminhamento para atendente", "Agenda e pedidos", "Painel de atendimento"],
    learned: "Automação boa deixa claro quando uma pessoa entra na conversa. O botão de falar com atendente, sempre à vista, é o que dá confiança ao cliente.",
  },
  {
    id: "nexo", n: "05", name: "ATELIÊ NEXO", area: "Branding e web design", segment: "Arquitetura e design de interiores",
    line: "Uma marca e um site institucional com cara de revista de arquitetura e navegação simples.",
    colors: [["Areia", "#E7DCCB"], ["Floresta", "#2F3E34"], ["Argila", "#B7835A"], ["Linho", "#FAF7F1"]],
    type: ["Fraunces", "Mulish"], bg: "#FAF7F1", ink: "#2F3E34", accent: "#B7835A",
    challenge: "Estúdios de arquitetura dependem das imagens dos projetos, mas muitos sites escondem o portfólio atrás de menus confusos e não deixam claro como pedir um orçamento.",
    goal: "Criar a marca do ATELIÊ NEXO e um site responsivo que transmita sofisticação, criatividade e confiança, e leve o visitante até o pedido de orçamento.",
    research: ["Público: casais e pequenos negócios reformando ou construindo.", "O que buscam no site: projetos parecidos com o deles, quem é a equipe e quanto custa começar.", "Referências: revistas de arquitetura, arcos e materiais naturais."],
    process: ["Conceito 'nexo': a conexão entre pessoas e espaços, representada por dois arcos que se encontram.", "Logotipo, paleta de materiais (areia, floresta, argila) e tipografia editorial.", "Wireframes das 7 páginas e protótipo navegável.", "Interface final responsiva, do celular ao desktop."],
    solution: "Um símbolo de dois arcos entrelaçados, tipografia serifada elegante e um site com projetos em destaque, apresentação do estúdio, serviços, equipe, depoimentos e um formulário de orçamento curto, em 3 passos.",
    applications: ["Logotipo e variações", "Papel timbrado, envelope e cartões", "Caderno de projeto", "Site institucional", "Versão para celular", "Pedido de orçamento"],
    learned: "No site de um estúdio, a imagem é o conteúdo: menos texto e mais espaço fizeram os projetos aparecerem. Um formulário em etapas parece menor e mais fácil de completar.",
  },
];

// renders 3D e telas de cada projeto (em public/img/projetos)
const IMG: Record<string, { shots: [string, string][]; desk?: string; mob: string[] }> = {
  origem: { shots: [["origem-p1", "Embalagem de 250 g: Cerrado Mineiro"], ["origem-p2", "Copo para levar com luva da marca"], ["origem-p3", "Loja on-line da ORIGEM"]], desk: "origem-site", mob: ["origem-menu"] },
  viva: { shots: [["viva-p1", "App VIVA: tela Hoje com o progresso da semana"], ["viva-p2", "Garrafa da marca"]], mob: ["viva-onb", "viva-hoje", "viva-semana"] },
  lumiere: { shots: [["lumiere-p1", "Sérum iluminador: vidro com conta-gotas"], ["lumiere-p2", "Creme hidratante: pote com tampa dourada"], ["lumiere-p3", "Perfil do Instagram da Lumière"]], mob: ["lumiere-ig", "lumiere-story"] },
  flow: { shots: [["flow-p1", "Ícone do app FLOW"], ["flow-p2", "Atendimento automático no WhatsApp"], ["flow-p3", "Caixa de entrada unificada no computador"]], desk: "flow-inbox", mob: ["flow-chat"] },
  nexo: { shots: [["nexo-p1", "Caneca do ateliê"], ["nexo-p2", "Caderno de projeto"], ["nexo-p3", "Site institucional"]], desk: "nexo-site", mob: ["nexo-mobile"] },
};
const src = (n: string) => `img/projetos/${n}.webp`;

/* ---------------- marcas ---------------- */

// símbolo da ORIGEM: o "O" com a linha do horizonte
const OrigemMark = ({ c = "#3B2418", s = 64 }: { c?: string; s?: number }) => (
  <svg viewBox="0 0 64 64" width={s} height={s} aria-hidden>
    <circle cx="32" cy="32" r="26" fill="none" stroke={c} strokeWidth="6" />
    <path d="M6 36 C 20 30, 44 30, 58 36" fill="none" stroke={c} strokeWidth="4" strokeLinecap="round" />
    <circle cx="32" cy="27" r="6" fill={c} />
  </svg>
);

// símbolo do ATELIÊ NEXO: dois arcos que se encontram
const NexoMark = ({ c = "#2F3E34", s = 40 }: { c?: string; s?: number }) => (
  <svg viewBox="0 0 64 48" width={s} height={(s * 48) / 64} aria-hidden>
    <path d="M6 46 V24 a14 14 0 0 1 28 0 V46" fill="none" stroke={c} strokeWidth="5" />
    <path d="M30 46 V24 a14 14 0 0 1 28 0 V46" fill="none" stroke={c} strokeWidth="5" opacity=".55" />
  </svg>
);

// VIVA: anel de progresso com um "check"
const VivaMark = ({ c = "#15131F", c2 = "#6C4DFF", s = 48 }: { c?: string; c2?: string; s?: number }) => (
  <svg viewBox="0 0 64 64" width={s} height={s} aria-hidden>
    <path d="M32 6 A26 26 0 1 1 9.6 45.2" fill="none" stroke={c2} strokeWidth="7" strokeLinecap="round" />
    <path d="M20 26 L31 42 L45 20" fill="none" stroke={c} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// LUMIÈRE: o sol nascendo no horizonte, a luz da pele
const LumiereMark = ({ c = "#5A3E36", s = 48 }: { c?: string; s?: number }) => (
  <svg viewBox="0 0 64 64" width={s} height={s} aria-hidden fill="none" stroke={c} strokeWidth="4" strokeLinecap="round">
    <path d="M16 44 A16 16 0 0 1 48 44 M8 44 H56" />
    {[-60, -30, 0, 30, 60].map((a) => { const r = ((a - 90) * Math.PI) / 180; return <path key={a} d={`M${32 + Math.cos(r) * 22} ${44 + Math.sin(r) * 22} L${32 + Math.cos(r) * 30} ${44 + Math.sin(r) * 30}`} />; })}
  </svg>
);

// FLOW: balão de conversa com uma onda, a conversa que flui
const FlowMark = ({ c = "#3D5AFE", c2 = "#FFFFFF", s = 48 }: { c?: string; c2?: string; s?: number }) => (
  <svg viewBox="0 0 64 64" width={s} height={s} aria-hidden>
    <path d="M14 8 H50 a10 10 0 0 1 10 10 V38 a10 10 0 0 1 -10 10 H28 L16 58 V48 H14 a10 10 0 0 1 -10 -10 V18 a10 10 0 0 1 10 -10 Z" fill={c} />
    <path d="M14 30 C 22 20, 28 40, 36 30 S 48 22, 52 28" fill="none" stroke={c2} strokeWidth="5" strokeLinecap="round" />
  </svg>
);

// logotipo completo (símbolo + nome) de cada marca, em qualquer combinação de cor
const WORD: Record<string, { text: string; style: React.CSSProperties }> = {
  origem: { text: "ORIGEM", style: { fontFamily: "'Fraunces Variable', Fraunces, serif", fontWeight: 600, letterSpacing: "0.08em" } },
  viva: { text: "viva", style: { fontWeight: 900, letterSpacing: "-0.04em" } },
  lumiere: { text: "Lumière", style: { fontFamily: "'Instrument Serif', serif", fontStyle: "italic" } },
  flow: { text: "flow", style: { fontWeight: 900, letterSpacing: "-0.04em" } },
  nexo: { text: "ATELIÊ NEXO", style: { fontFamily: "'Fraunces Variable', Fraunces, serif", fontWeight: 600, letterSpacing: "0.12em" } },
};
function BrandMark({ id, c, c2, s }: { id: string; c: string; c2: string; s: number }) {
  if (id === "origem") return <OrigemMark c={c} s={s} />;
  if (id === "viva") return <VivaMark c={c} c2={c2} s={s} />;
  if (id === "lumiere") return <LumiereMark c={c} s={s} />;
  if (id === "flow") return <FlowMark c={c2} c2={c === c2 ? "#fff" : c} s={s} />;
  return <NexoMark c={c} s={s} />;
}
function Lockup({ id, c, c2, size = 1 }: { id: string; c: string; c2: string; size?: number }) {
  const w = WORD[id];
  return (
    <span className="inline-flex items-center gap-[0.35em]" style={{ color: c, fontSize: `${28 * size}px` }}>
      <BrandMark id={id} c={c} c2={c2} s={44 * size} />
      <span className="leading-none" style={w.style}>{w.text}</span>
    </span>
  );
}

// prancha de identidade: logotipo nas variações de fundo, símbolo e ícone
function IdentityBoard({ p }: { p: Project }) {
  const light = p.bg, dark = p.ink;
  const tiles: [string, string, string, string][] = [
    ["Principal", "#FFFFFF", p.ink, p.accent],
    ["Negativo", dark, light, p.accent],
    ["Cor da marca", p.accent, "#FFFFFF", p.id === "flow" ? "#0F1222" : "#FFFFFF"],
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {tiles.map(([label, bg, c, c2], k) => (
        <div key={label} className={`relative flex min-h-[150px] items-center justify-center rounded-2xl p-6 ring-1 ring-black/10 ${k === 0 ? "sm:col-span-2 min-h-[200px]" : ""}`} style={{ background: bg }}>
          <Lockup id={p.id} c={c} c2={c2} size={k === 0 ? 1.5 : 1} />
          <span className="absolute left-3 top-3 font-mono text-[10px] font-bold tracking-[0.14em] opacity-60" style={{ color: c }}>{label.toUpperCase()}</span>
        </div>
      ))}
      <div className="flex min-h-[150px] items-center justify-center gap-6 rounded-2xl bg-white/60 p-6 ring-1 ring-black/10 sm:col-span-2">
        <BrandMark id={p.id} c={p.ink} c2={p.accent} s={72} />
        <span className="grid h-20 w-20 place-items-center rounded-[22px] shadow-lg" style={{ background: p.accent }}><BrandMark id={p.id} c={p.id === "flow" ? p.accent : "#FFFFFF"} c2={p.id === "flow" ? "#FFFFFF" : light} s={44} /></span>
        <span className="grid h-14 w-14 place-items-center rounded-full ring-1 ring-black/10" style={{ background: light }}><BrandMark id={p.id} c={p.ink} c2={p.accent} s={30} /></span>
      </div>
    </div>
  );
}

/* ---------------- projetor: a vitrine dos projetos ---------------- */

export function Projector() {
  const [i, setI] = useState(0);
  const p = PROJECTS[i];
  const go = (d: number) => setI((v) => (v + d + PROJECTS.length) % PROJECTS.length);
  return (
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
      <div>
        <h3 aria-live="polite" className="text-[clamp(40px,5vw,64px)] font-black leading-[0.95] tracking-[-0.04em]">{p.name}</h3>
        <p className="mt-2 font-serif-i text-xl text-[color:var(--ink-soft)]">{p.area}</p>
        <p className="mt-4 max-w-md text-[17px] leading-relaxed text-[color:var(--ink-soft)]">{p.line}</p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a href={`#caso-${p.id}`} className="inline-flex items-center gap-2 rounded-full bg-[color:var(--ink)] px-5 py-3 text-sm font-bold text-[color:var(--paper)] transition hover:bg-[color:var(--coral)]">
            Ver estudo de caso <ArrowUpRight className="h-4 w-4" />
          </a>
          <button type="button" onClick={() => go(-1)} aria-label="Projeto anterior" className="grid h-11 w-11 place-items-center rounded-full border border-[color:var(--ink)]/20 transition hover:bg-[color:var(--ink)] hover:text-[color:var(--paper)]"><ArrowLeft className="h-4 w-4" /></button>
          <button type="button" onClick={() => go(1)} aria-label="Próximo projeto" className="grid h-11 w-11 place-items-center rounded-full border border-[color:var(--ink)]/20 transition hover:bg-[color:var(--ink)] hover:text-[color:var(--paper)]"><ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>

      <div className="relative">
        <div className="relative z-10 aspect-[16/10] overflow-hidden rounded-2xl shadow-[0_40px_80px_-30px_rgba(24,24,24,0.45)] ring-1 ring-black/5">
          <img key={p.id} src={src(IMG[p.id].shots[0][0])} alt={IMG[p.id].shots[0][1]} loading="lazy" decoding="async" className="projector-in h-full w-full object-cover" />
          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_100%,rgba(255,255,255,0.35),transparent_55%)]" />
        </div>
      </div>
    </div>
  );
}

/* ---------------- página do estudo de caso ---------------- */

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-current/15 py-12 md:grid-cols-[220px_1fr] md:gap-12">
      <div>
        <p className="font-mono text-[11px] font-bold tracking-[0.18em] opacity-60">{n}</p>
        <h3 className="mt-1 text-2xl font-black tracking-[-0.02em]">{title}</h3>
      </div>
      <div className="min-w-0 text-[17px] leading-relaxed">{children}</div>
    </section>
  );
}

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-2">
    {items.map((t) => (
      <li key={t} className="flex gap-3">
        <span className="mt-[0.75em] h-px w-4 shrink-0 bg-current opacity-50" />
        <span>{t}</span>
      </li>
    ))}
  </ul>
);

// wireframe de baixa fidelidade: só blocos, no formato do projeto
const Wire = ({ mobile }: { mobile: boolean }) => (
  <div className="flex flex-wrap gap-4">
    {Array.from({ length: mobile ? 3 : 2 }, (_, k) => (
      <div key={k} className={`rounded-xl border-2 border-dashed border-current/30 p-3 ${mobile ? "h-64 w-36" : "h-48 w-full sm:w-[46%]"}`}>
        <div className="mb-2 h-3 w-1/2 rounded bg-current/15" />
        <div className={`mb-2 rounded bg-current/10 ${mobile ? "h-20" : "h-16"}`} />
        <div className="space-y-1.5">
          {[90, 70, 80, 55].map((w) => <div key={w} className="h-2 rounded bg-current/10" style={{ width: `${w}%` }} />)}
        </div>
        <div className="mt-3 h-6 w-2/3 rounded-full bg-current/20" />
      </div>
    ))}
  </div>
);

export function CaseStudy() {
  const [id, setId] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const read = () => {
      const m = location.hash.match(/^#caso-([a-z]+)$/);
      setId(m && PROJECTS.some((p) => p.id === m[1]) ? m[1] : null);
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);

  useEffect(() => {
    if (!id) return;
    document.body.style.overflow = "hidden";
    panel.current?.scrollTo(0, 0);
    panel.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && (location.hash = "#projetos");
    addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", esc);
    };
  }, [id]);

  if (!id) return null;
  const i = PROJECTS.findIndex((p) => p.id === id);
  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const mobile = p.id === "viva" || p.id === "lumiere";
  const img = IMG[p.id];

  return (
    <div
      ref={panel}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={`Estudo de caso ${p.name}`}
      className="case-in fixed inset-0 z-[80] overflow-y-auto outline-none"
      style={{ background: p.bg, color: p.ink }}
    >
      <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 backdrop-blur-md sm:px-10" style={{ background: `${p.bg}cc` }}>
        <a href="#projetos" className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-white" style={{ background: p.ink }}>
          <ArrowLeft className="h-4 w-4" /> Voltar
        </a>
        <a href="#projetos" aria-label="Fechar estudo de caso" className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-current/20"><X className="h-4 w-4" /></a>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-10">
        <header className="pt-8 pb-12">
          <h2 className="mt-2 text-[clamp(52px,9vw,120px)] font-black leading-[0.9] tracking-[-0.05em]" style={p.type[0] === "Mulish" ? undefined : { fontFamily: `'${p.type[0]} Variable', '${p.type[0]}', serif`, fontWeight: 600 }}>{p.name}</h2>
          <p className="mt-4 max-w-2xl text-xl leading-snug opacity-80">{p.line}</p>
          <p className="mt-3 text-sm opacity-60">Segmento: {p.segment}</p>
        </header>

        <img src={src(img.shots[0][0])} alt={img.shots[0][1]} loading="lazy" decoding="async" className="aspect-[3/2] w-full rounded-3xl object-cover shadow-[0_40px_80px_-30px_rgba(0,0,0,0.35)]" />

        <div className="mt-12">
          <Block n="02" title="O desafio"><p>{p.challenge}</p></Block>
          <Block n="03" title="Objetivo"><p>{p.goal}</p></Block>
          <Block n="04" title="Pesquisa e referências"><List items={p.research} /></Block>
          <Block n="05" title="Processo criativo">
            <List items={p.process} />
            <p className="mt-8 font-mono text-[11px] font-bold tracking-[0.18em] opacity-60">WIREFRAMES DE BAIXA FIDELIDADE</p>
            <div className="mt-3"><Wire mobile={mobile} /></div>
          </Block>
          <Block n="06" title="Solução desenvolvida">
            <p>{p.solution}</p>
            <p className="mt-8 font-mono text-[11px] font-bold tracking-[0.18em] opacity-60">LOGOTIPO E VARIAÇÕES</p>
            <div className="mt-3"><IdentityBoard p={p} /></div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[0.18em] opacity-60">PALETA</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {p.colors.map(([name, hex]) => (
                    <div key={hex} className="overflow-hidden rounded-xl ring-1 ring-black/10">
                      <div className="h-16" style={{ background: hex }} />
                      <p className="bg-white/70 px-2 py-1.5 text-[12px] font-bold text-[#181818]">{name} <span className="font-mono font-normal opacity-60">{hex}</span></p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[0.18em] opacity-60">TIPOGRAFIA</p>
                <p className="mt-3 text-5xl leading-none" style={{ fontFamily: `'${p.type[0]} Variable', '${p.type[0]}', serif`, fontWeight: p.type[0] === "Mulish" ? 900 : 500 }}>Aa</p>
                <p className="mt-2 text-sm">Títulos: <b>{p.type[0]}</b></p>
                <p className="text-sm">Textos: <b>{p.type[1]}</b></p>
              </div>
            </div>
          </Block>
          <Block n="07" title="Aplicações">
            <div className="mb-8 grid gap-4">
              {img.shots.slice(1).map(([n, cap]) => (
                <figure key={n}>
                  <img src={src(n)} alt={cap} loading="lazy" className="aspect-[3/2] w-full rounded-2xl object-cover shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]" />
                  <figcaption className="mt-2 text-sm opacity-70">{cap}</figcaption>
                </figure>
              ))}
            </div>
            <p className="font-mono text-[11px] font-bold tracking-[0.18em] opacity-60">TELAS</p>
            {img.desk && <img src={src(`tela-${img.desk}`)} alt={`Tela de ${p.name} no computador`} loading="lazy" className="mt-3 w-full rounded-xl shadow-[0_20px_50px_-25px_rgba(0,0,0,0.4)] ring-1 ring-black/10" />}
            <div className="mt-4 flex flex-wrap gap-4">
              {img.mob.map((n) => <img key={n} src={src(`tela-${n}`)} alt={`Tela de ${p.name} no celular`} loading="lazy" className="w-[calc(50%-8px)] rounded-[26px] border-[6px] border-[#111] shadow-[0_20px_50px_-25px_rgba(0,0,0,0.5)] sm:w-[200px]" />)}
            </div>
          </Block>
          <Block n="08" title="Resultado e aprendizados">
            <p>{p.learned}</p>
          </Block>
        </div>

        <a href={`#caso-${next.id}`} className="group mt-8 flex items-center justify-between gap-4 rounded-3xl p-8 text-white transition-transform hover:-translate-y-1" style={{ background: next.accent }}>
          <span>
            <span className="block font-mono text-[11px] font-bold tracking-[0.18em] opacity-80">PRÓXIMO PROJETO</span>
            <span className="mt-1 block text-4xl font-black tracking-[-0.03em]">{next.name}</span>
          </span>
          <ArrowRight className="h-8 w-8 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  );
}
