import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Linkedin, Instagram, Mail, MessageCircle } from "lucide-react";
import Character from "@/components/Character";
import SocialSections from "@/components/SocialSections";
import TangoFeed, { FEEDS } from "@/components/TangoFeed";
import { CaseStudy, Projector } from "@/components/Projects";

const EMAIL = "maryazevedo2036@gmail.com";
const WHATS = "5592993618244";

const nav = [
  ["projetos", "Projetos"],
  ["social", "Social"],
  ["servicos", "Serviços"],
  ["processo", "Processo"],
  ["ia", "IA"],
  ["sobre", "Sobre"],
  ["contato", "Contato"],
];

const services = [
  {
    title: "UI/UX Design", color: "var(--lilac)", span: "md:col-span-7",
    text: "Interfaces e experiências digitais intuitivas, funcionais e acessíveis.",
    items: ["Pesquisa de usuários", "Arquitetura da informação", "Wireframes", "Prototipação", "Design system", "Sites e aplicativos", "Design responsivo", "Testes de usabilidade"],
  },
  {
    title: "Branding e identidade visual", color: "var(--coral)", span: "md:col-span-5", light: true,
    text: "Marcas com personalidade, consistência e reconhecimento.",
    items: ["Posicionamento", "Logotipos", "Paleta e tipografia", "Elementos gráficos", "Manual de marca", "Aplicações"],
  },
  {
    title: "Social media design", color: "var(--lime)", span: "md:col-span-5",
    text: "Conteúdo visual estratégico para redes sociais.",
    items: ["Posts e carrosséis", "Stories", "Campanhas", "Direção de arte", "Calendário editorial", "Legendas e CTAs"],
  },
  {
    title: "Automação de atendimento", color: "var(--ink)", span: "md:col-span-7", light: true,
    text: "IA e automação nas redes sociais para responder clientes na hora, sem perder o toque humano.",
    items: ["Respostas automáticas no direct", "Atendimento no WhatsApp", "Dúvidas frequentes", "Triagem de pedidos e orçamentos", "Agendamentos", "Encaminhamento para atendente"],
  },
];

const processes = {
  design: [
    ["Descoberta e briefing", "Conversa para entender o negócio, os objetivos, o público e o que incomoda hoje.", "var(--lilac)"],
    ["Pesquisa e estratégia", "Mercado, concorrentes, referências e onde dá para se diferenciar.", "var(--sky)"],
    ["Conceito e direção criativa", "Moodboard, cores, tipografia e a personalidade da marca ou da interface.", "var(--blush)"],
    ["Desenvolvimento", "Logotipos, telas, peças de conteúdo e protótipos.", "var(--lime)"],
    ["Apresentação e refinamento", "Mostro as soluções, recebo o retorno e faço os ajustes combinados.", "var(--coral)"],
    ["Entrega e acompanhamento", "Arquivos organizados, manual de uso e orientação para aplicar.", "var(--sage)"],
  ],
  perfil: [
    ["Escuta", "Converso com quem atende o balcão. As perguntas que mais chegam viram a primeira pauta.", "var(--lilac)"],
    ["Calendário", "Monto a semana: produto, aviso, bastidor e data comemorativa, com dia e horário de cada post.", "var(--sky)"],
    ["Criação", "Arte no Canva ou Figma seguindo a linha visual da marca, mais a legenda com a chamada certa.", "var(--lime)"],
    ["Publicação", "Agendo no Meta Business Suite e reviso telefone, endereço e nome do produto antes de sair.", "var(--blush)"],
    ["Direct e leitura", "Respondo quem chama e anoto o que gerou conversa. Isso volta para o calendário da semana seguinte.", "var(--coral)"],
  ],
} as const;

const flow = [
  ["Cliente chama", "A mensagem chega pelo direct, pelo WhatsApp ou num comentário.", "Instagram · WhatsApp"],
  ["Resposta na hora", "Saudação automática com um menu das dúvidas mais comuns.", "Resposta automática"],
  ["Dúvidas frequentes", "Horário, preço, entrega e cardápio respondidos com as informações da marca.", "IA"],
  ["Triagem", "Separa o que é pedido, orçamento, agendamento ou reclamação.", "Make"],
  ["Atendente assume", "Casos delicados e vendas maiores vão para uma pessoa, com o histórico da conversa.", "Pessoa"],
  ["Agenda e pedidos", "Horários e pedidos confirmados caem direto na agenda ou na planilha.", "Agenda · Planilha"],
  ["Pós-atendimento", "Mensagem de acompanhamento e pedido de avaliação.", "Automação"],
];


const finePointer = () => window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });
const vars = (o: Record<string, string>) => o as React.CSSProperties;

function CursorRing() {
  const ring = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [big, setBig] = useState(false);
  useEffect(() => {
    if (!finePointer()) return;
    setOn(true);
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, frame = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      setBig(!!(e.target as HTMLElement).closest("a, button, [data-cursor]"));
    };
    const loop = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      frame = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", move, { passive: true });
    loop();
    return () => {
      removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);
  if (!on) return null;
  return (
    <div ref={ring} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100]">
      <div className={`rounded-full border-2 border-[color:var(--coral)] transition-all duration-300 ${big ? "h-12 w-12 bg-[color:var(--coral)]/15" : "h-6 w-6"}`} />
    </div>
  );
}

function Marquee({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const row = (
    <span className="flex shrink-0 items-center">
      {items.map((t) => (
        <span key={t} className="flex items-center">
          <span className={`px-7 text-4xl font-black tracking-[-0.03em] md:text-6xl ${reverse ? "font-serif-i !font-normal" : ""}`}>{t}</span>
          <span className="text-xl text-[color:var(--coral)]">✺</span>
        </span>
      ))}
    </span>
  );
  return (
    <div className="overflow-hidden py-2" aria-hidden>
      <div className={`flex w-max ${reverse ? "marquee-reverse" : "marquee"}`}>
        {row}
        {row}
      </div>
    </div>
  );
}

export default function Home() {
  const [active, setActive] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, show: false });
  const [tab, setTab] = useState<"design" | "perfil">("design");
  const [form, setForm] = useState({ nome: "", tipo: "UI/UX Design", msg: "" });

  useEffect(() => {
    const onScroll = () => {
      let cur = "";
      for (const [id] of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.35) cur = id;
      }
      setActive(innerHeight + scrollY >= document.body.scrollHeight - 4 ? "contato" : cur);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const a = navRef.current?.querySelector<HTMLElement>(`a[href="#${active}"]`);
    if (a) setPill({ left: a.offsetLeft, width: a.offsetWidth, show: true });
    else setPill((p) => ({ ...p, show: false }));
  }, [active]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("is-visible"), io.unobserve(e.target))),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const waText = `Olá, Mariana! Sou ${form.nome || "(seu nome)"} e quero conversar sobre ${form.tipo}. ${form.msg}`.trim();
  const waHref = `https://wa.me/${WHATS}?text=${encodeURIComponent(waText)}`;

  return (
    <div className="min-h-screen overflow-x-clip">
      <CursorRing />

      {/* MENU no topo */}
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 anim-fade-up" style={delay(500)}>
        <nav ref={navRef} aria-label="Seções" className="pointer-events-auto relative flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full bg-white/80 p-1.5 shadow-[0_12px_40px_-12px_rgba(24,24,24,0.3)] backdrop-blur-xl [scrollbar-width:none]">
          <span aria-hidden className="absolute top-1.5 bottom-1.5 rounded-full bg-[color:var(--ink)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ left: pill.left, width: pill.width, opacity: pill.show ? 1 : 0 }} />
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}
              className={`relative z-10 shrink-0 rounded-full px-3 py-2 text-[12px] font-semibold transition-colors duration-300 sm:px-4 sm:text-[13px] ${active === id ? "text-white" : "text-[color:var(--ink)]/60 hover:text-[color:var(--ink)]"}`}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      {/* HERO: a boneca 3D no centro, olhando para o cursor */}
      <section id="inicio" className="relative overflow-hidden lg:min-h-[100dvh]">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <span className="blob left-[-6%] top-[8%] h-[38vw] w-[38vw] bg-[color:var(--lilac)]" />
          <span className="blob right-[-8%] top-[-6%] h-[34vw] w-[34vw] bg-[color:var(--lime)]" />
          <span className="blob bottom-[-10%] left-[30%] h-[30vw] w-[40vw] bg-[color:var(--blush)]" />
        </div>

        <div className="container relative z-20 grid grid-cols-[minmax(0,1fr)] gap-6 pt-24 lg:min-h-[100dvh] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:pt-16">
          <div className="max-w-md lg:max-w-[360px] lg:pb-16 xl:max-w-[380px]">
            <h1 className="mt-5 leading-[0.92] tracking-[-0.045em]">
              <span className="font-serif-i block text-[40px] text-[color:var(--ink-soft)] anim-fade-up md:text-[56px]" style={delay(700)}>Oi, eu sou a</span>
              <span className="block text-[64px] font-black anim-fade-up md:text-[88px]" style={delay(820)}>Mariana</span>
            </h1>
            <p className="mt-3 text-[15px] font-bold anim-fade-up" style={delay(900)}>UI/UX Designer · Brand Designer · Social Media</p>
            <p className="mt-4 text-lg leading-snug text-[color:var(--ink-soft)] anim-fade-up" style={delay(1000)}>
              Transformo ideias em experiências visuais e marcas com personalidade, e automatizo o atendimento nas redes para a marca responder cada cliente na hora.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 anim-fade-up" style={delay(1150)}>
              <a href="#projetos" className="inline-flex items-center gap-2 rounded-full bg-[color:var(--ink)] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[color:var(--coral)]">
                Ver projetos <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#contato" className="rounded-full bg-white/80 px-6 py-3.5 text-sm font-bold ring-1 ring-black/10 transition hover:bg-white">Fale comigo</a>
            </div>
          </div>

          <div className="relative mx-auto h-[62vh] w-max max-w-full anim-rise-in lg:absolute lg:bottom-0 lg:left-[66%] lg:h-[min(84vh,50vw)] lg:-translate-x-1/2 xl:left-1/2">
            <Character />
          </div>

          {/* cartões soltos, como num quadro do Figma */}
          <div aria-hidden className="relative hidden h-[60vh] w-[250px] justify-self-end xl:block">
            <div className="float-a absolute right-0 top-[4%] w-56 rounded-2xl bg-white p-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.3)]" style={vars({ "--r": "-2deg" })}>
              <p className="text-[11px] font-bold text-[color:var(--ink-soft)]">Paleta · LUMIÈRE</p>
              <div className="mt-2 flex gap-1">{["#F2C6BC", "#E8D8C4", "#5A3E36", "#D98B7A"].map((c) => <span key={c} className="h-8 flex-1 rounded-md" style={{ background: c }} />)}</div>
            </div>
            <div className="float-b absolute left-[6%] top-[34%] flex items-center gap-2 rounded-2xl bg-white/90 p-2.5 pr-4 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.3)] backdrop-blur" style={vars({ "--r": "2deg" })}>
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-[color:var(--coral)] text-white">❤</span>
              <span className="text-[12px] leading-tight"><b>lumiere.skin</b> curtiu<br /><small className="text-[color:var(--ink-soft)]">seu carrossel · agora</small></span>
            </div>
            <div className="float-a absolute right-[10%] top-[58%] rounded-2xl bg-[color:var(--ink)] p-3 text-white shadow-[0_20px_40px_-20px_rgba(0,0,0,0.4)]" style={vars({ "--r": "3deg" })}>
              <p className="font-serif-i text-4xl leading-none">Aa</p>
              <p className="mt-1 text-[10px] opacity-70">Instrument Serif</p>
            </div>
            {/* cursor de colaboração, como no Figma */}
            <div className="float-b absolute left-[18%] top-[74%]" style={vars({ "--r": "0deg" })}>
              <svg width="20" height="20" viewBox="0 0 20 20"><path d="M2 2 L18 9 L10 11 L8 18 Z" fill="var(--coral)" stroke="#fff" strokeWidth="1.5" /></svg>
              <span className="ml-4 inline-block rounded-md bg-[color:var(--coral)] px-2 py-0.5 text-[11px] font-bold text-white">Mariana</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAIXA */}
      <section aria-label="Especialidades" className="relative z-10 border-y border-black/10 bg-[color:var(--paper)] py-5">
        <Marquee items={["UI/UX Design", "Branding", "Social Media", "Identidade visual", "Direção de arte", "Automação de atendimento"]} />
        <Marquee items={["Figma", "Canva", "Instagram", "Notion", "Make", "Meta Business Suite"]} reverse />
      </section>

      {/* PROJETOS */}
      <section id="projetos" className="relative py-24 md:py-32" style={{ background: "linear-gradient(180deg,var(--paper),#efe7da)" }}>
        <div className="container">
          <div className="reveal mb-14 flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-[clamp(44px,6vw,80px)] font-black leading-[0.95] tracking-[-0.04em]">
              Projetos <span className="font-serif-i font-normal text-[color:var(--coral)]">em cena</span>
            </h2>
            <p className="max-w-sm text-[color:var(--ink-soft)]">Cinco projetos, cada um mostrando uma parte do meu trabalho: branding, UI/UX, social media, automação de atendimento e web design.</p>
          </div>
          <Projector />
        </div>
      </section>

      {/* SOCIAL MEDIA (trabalhos reais, do portfólio antigo) */}
      <section id="social" className="bg-[color:var(--paper)] pt-24 md:pt-32">
        <div className="container reveal">
          <h2 className="text-[clamp(44px,6vw,80px)] font-black leading-[0.95] tracking-[-0.04em]">
            Social media <span className="font-serif-i font-normal text-[color:var(--coral)]">de verdade</span>
          </h2>
          <p className="mt-4 max-w-xl text-[color:var(--ink-soft)]">Perfis reais que eu cuidei, posts, carrosséis e identidades para eventos. Clique em qualquer trabalho para ver como story.</p>
        </div>
      </section>
      <SocialSections />
      {FEEDS.map((f) => <TangoFeed key={f.id} f={f} />)}

      {/* SERVIÇOS em bento */}
      <section id="servicos" className="py-24 md:py-32">
        <div className="container">
          <h2 className="reveal mb-12 text-[clamp(44px,6vw,80px)] font-black leading-[0.95] tracking-[-0.04em]">
            O que eu <span className="font-serif-i font-normal">faço</span>
          </h2>
          <div className="grid gap-4 md:grid-cols-12">
            {services.map((s, i) => (
              <article key={s.title} className={`reveal group relative overflow-hidden rounded-[28px] p-7 transition-transform duration-500 hover:-translate-y-1 md:p-9 ${s.span}`}
                style={{ ...vars({ "--d": `${i * 80}ms` }), background: s.color, color: s.light ? "#fff" : "var(--ink)" }}>
                <h3 className="mt-2 text-3xl font-black tracking-[-0.03em] md:text-4xl">{s.title}</h3>
                <p className="mt-3 max-w-md opacity-80">{s.text}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.items.map((it) => (
                    <li key={it} className="rounded-full px-3 py-1.5 text-[13px] font-bold" style={{ background: s.light ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.55)" }}>{it}</li>
                  ))}
                </ul>
                <span aria-hidden className="absolute -right-6 -top-6 text-[120px] leading-none opacity-15 transition-transform duration-700 group-hover:rotate-45">✺</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESSO */}
      <section id="processo" className="bg-[color:var(--ink)] py-24 text-white md:py-32">
        <div className="container">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-[clamp(44px,6vw,80px)] font-black leading-[0.95] tracking-[-0.04em]">
              Meu <span className="font-serif-i font-normal text-[color:var(--lime)]">processo</span>
            </h2>
            <div role="tablist" aria-label="Tipo de processo" className="flex rounded-full bg-white/10 p-1">
              {([["design", "Projetos de design"], ["perfil", "Perfil no Instagram"]] as const).map(([k, l]) => (
                <button key={k} role="tab" type="button" aria-selected={tab === k} onClick={() => setTab(k)}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition ${tab === k ? "bg-white text-[color:var(--ink)]" : "text-white/70 hover:text-white"}`}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <ol key={tab} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {processes[tab].map(([t, d, c], i) => (
              <li key={t} className={`projector-in rounded-[24px] p-6 ${/coral|sage/.test(c) ? "text-white" : "text-[color:var(--ink)]"}`} style={{ background: c, animationDelay: `${i * 70}ms` }}>
                <p className="font-serif-i text-5xl leading-none">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-xl font-black">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed opacity-80">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* IA E AUTOMAÇÃO */}
      <section id="ia" className="py-24 md:py-32" style={{ background: "linear-gradient(180deg,var(--blush),var(--paper))" }}>
        <div className="container">
          <div className="reveal max-w-2xl">
            <h2 className="text-[clamp(44px,6vw,80px)] font-black leading-[0.95] tracking-[-0.04em]">
              Por trás da <span className="font-serif-i font-normal text-[color:var(--coral)]">automação</span>
            </h2>
            <p className="mt-4 text-lg text-[color:var(--ink-soft)]">Automação de atendimento nas redes sociais: o cliente é respondido na hora, as dúvidas comuns se resolvem sozinhas e o que precisa de gente chega organizado para a equipe.</p>
          </div>
          <ol className="reveal mt-12 flex snap-x gap-3 overflow-x-auto pb-4 [scrollbar-width:thin]" aria-label="Fluxo de automação">
            {flow.map(([t, d, tool], i) => {
              const human = tool === "Pessoa";
              return (
                <li key={t} className="relative w-[220px] shrink-0 snap-start">
                  <div className={`h-full rounded-[22px] p-5 ${human ? "bg-[color:var(--coral)] text-white" : "bg-white"}`}>
                    <p className="font-mono text-[11px] font-bold opacity-80">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 text-lg font-black leading-tight">{t}</h3>
                    <p className="mt-2 text-[14px] opacity-80">{d}</p>
                  </div>
                  {i < flow.length - 1 && <span aria-hidden className="absolute -right-3 top-1/2 z-10 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-[color:var(--ink)] text-[11px] text-white">→</span>}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="py-24 md:py-32">
        <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <figure className="reveal relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-3 -rotate-3 rounded-[32px] bg-[color:var(--lilac)]" />
            <img src="images/foto-mariana.webp" loading="lazy" decoding="async" alt="Foto de Mariana Cardoso de blazer preto" className="relative w-full rounded-[28px] object-cover" />
          </figure>
          <div className="reveal">
            <h2 className="text-[clamp(44px,6vw,80px)] font-black leading-[0.95] tracking-[-0.04em]">
              Sobre <span className="font-serif-i font-normal">mim</span>
            </h2>
            <p className="mt-6 text-xl leading-relaxed">
              Sou técnica em Informática pelo IFAM e trabalho na ponte entre <b>design, tecnologia e estratégia</b>. Cuidei do Instagram de uma empresa, criei posts, carrosséis e identidades para eventos, e desenvolvo sites.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[color:var(--ink-soft)]">
              Acredito que um bom projeto une estética, funcionalidade e propósito. Por isso, antes de criar, eu procuro entender o negócio e quem vai usar, valorizando a experiência do usuário e a identidade de cada marca. Hoje estudo Desenvolvimento Web Full Stack (Eldorado) e Cibersegurança (Santander).
            </p>
          </div>
        </div>
      </section>

      {/* DESENVOLVIMENTO */}
      <section id="dev" className="bg-[color:var(--paper)] py-24 md:py-32">
        <div className="container">
          <a
            href="https://portfolio-mariana-self.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="reveal group grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16"
          >
            <div>
              <h2 className="text-[clamp(40px,5.5vw,72px)] font-black leading-[0.95] tracking-[-0.04em]">
                Também <span className="font-serif-i font-normal text-[color:var(--coral)]">programo</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-[color:var(--ink-soft)]">
                Sou desenvolvedora full stack júnior: crio sites e sistemas com React, TypeScript e Firebase. Os projetos de código estão no meu portfólio de desenvolvimento.
              </p>
              <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-[color:var(--ink)] px-6 py-3 text-sm font-bold text-white">
                Ver portfólio de dev <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
            <div className="overflow-hidden rounded-[24px] border border-black/10 shadow-[0_30px_60px_-20px_rgba(43,26,32,0.35)]">
              <img src="img/portfolio-dev.webp" alt="Página inicial do portfólio de desenvolvimento de Mariana" loading="lazy" className="block w-full transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
          </a>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="relative overflow-hidden bg-[color:var(--coral)] py-24 text-white md:py-32">
        <span aria-hidden className="absolute -right-20 -top-20 text-[360px] leading-none opacity-10">✺</span>
        <div className="container relative grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-[clamp(52px,8vw,112px)] font-black leading-[0.9] tracking-[-0.05em]">
              Vamos <span className="font-serif-i font-normal">criar</span> algo?
            </h2>
            <ul className="mt-10 space-y-3 text-lg font-bold">
              <li><a href={`https://wa.me/${WHATS}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:underline"><MessageCircle className="h-5 w-5" /> WhatsApp · (92) 99361-8244</a></li>
              <li><a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-3 break-all hover:underline"><Mail className="h-5 w-5 shrink-0" /> {EMAIL}</a></li>
              <li><a href="https://linkedin.com/in/mariana-cardoso-b891a734b" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:underline"><Linkedin className="h-5 w-5" /> LinkedIn <ArrowUpRight className="h-4 w-4" /></a></li>
              <li><a href="https://www.instagram.com/ioomaris" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:underline"><Instagram className="h-5 w-5" /> @ioomaris <ArrowUpRight className="h-4 w-4" /></a></li>
            </ul>
          </div>
          <form onSubmit={(e) => e.preventDefault()} className="rounded-[28px] bg-white p-6 text-[color:var(--ink)] md:p-8" aria-label="Pedido de orçamento">
            <p className="text-2xl font-black">Pedido de orçamento</p>
            <p className="mt-1 text-sm text-[color:var(--ink-soft)]">Preencha e a mensagem abre pronta no WhatsApp.</p>
            <label className="mt-6 block text-sm font-bold" htmlFor="f-nome">Seu nome</label>
            <input id="f-nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} className="mt-1 w-full rounded-xl border border-black/15 px-4 py-3 text-base outline-none focus:border-[color:var(--ink)]" placeholder="Como posso te chamar?" />
            <label className="mt-4 block text-sm font-bold" htmlFor="f-tipo">Tipo de projeto</label>
            <select id="f-tipo" value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })} className="mt-1 w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-base outline-none focus:border-[color:var(--ink)]">
              {["UI/UX Design", "Branding e identidade visual", "Social media", "Automação de atendimento", "Site institucional"].map((o) => <option key={o}>{o}</option>)}
            </select>
            <label className="mt-4 block text-sm font-bold" htmlFor="f-msg">Conte um pouco</label>
            <textarea id="f-msg" rows={4} value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} className="mt-1 w-full rounded-xl border border-black/15 px-4 py-3 text-base outline-none focus:border-[color:var(--ink)]" placeholder="O que você precisa e para quando?" />
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--ink)] px-6 py-4 font-bold text-white transition hover:bg-[color:var(--coral)]">
              Enviar pelo WhatsApp <ArrowRight className="h-4 w-4" />
            </a>
          </form>
        </div>
      </section>

      <footer className="bg-[color:var(--ink)] py-8 text-white/60">
        <div className="container flex flex-wrap justify-end gap-3 text-sm">
          <a href="#inicio" className="hover:text-white">Voltar ao topo ↑</a>
        </div>
      </footer>

      <CaseStudy />
    </div>
  );
}
