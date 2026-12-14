import { useEffect, useState } from "react";
import { X } from "lucide-react";

// Feeds de marca: 9 posts cada, com o produto renderizado em 3D.
type FeedData = { id: string; dir: string; name: string; handle: string; bio: string; accent: string; ink: string; avatarBg: string; avatarInk: string; avatarFont: string;
  title: [string, string]; desc: string; posts: string[] };
export const FEEDS: FeedData[] = [
  { id: "feed", dir: "tango", name: "TANGÔ", handle: "tango.bebidas", bio: "Refrigerante de tangerina com gás · zero açúcar 🍊", accent: "#FF7A1A", ink: "#A84800", avatarBg: "#0F4C45", avatarInk: "#FFF2DE", avatarFont: "'Anton',Impact,sans-serif",
    title: ["Um feed que", "dá sede"], desc: "Nove posts para o lançamento da TANGÔ, um refrigerante de tangerina: xadrez, tipografia gigante, jogo da velha, selo e cartela Pantone, com a lata gelada e coberta de gotas em todas as peças.",
    posts: ["Lata em destaque sobre xadrez verde e creme", "Gelaaada: tipografia esticada", "Jogo da velha com latas e tangerina", "Você merece: balões de conversa", "Todo dia é dia de TANGÔ", "Cítrico por fora, doce por dentro", "Gelado, cítrico e com gás", "Pantone Tangerina Tangô", "Muuuito refrescante"] },
  { id: "feed-bruma", dir: "bruma", name: "bruma", handle: "bruma.cafe", bio: "Café gelado em camadas · 300 e 500 ml ☕🧊", accent: "#C8813A", ink: "#8A5420", avatarBg: "#3A2216", avatarInk: "#FBF0DF", avatarFont: "Fraunces,serif",
    title: ["Um feed que", "dá vontade"], desc: "Nove posts para a BRUMA, um café gelado em camadas: listras, letras repetidas, os dois tamanhos lado a lado, as camadas da bebida e um mascote, sempre com o copo gelado, de tampa bolha e canudo listrado.",
    posts: ["Tem dias que pedem um gelado", "Qual é o tamanho da sua vontade?", "Vamos dividir um gelado?", "Gelado, gelado, gelado", "Mascote: bom dia, gelado!", "O gelado tem camadas", "Dois tamanhos, o mesmo gelo", "Quero, quero, quero", "Tem dias que só um gelado resolve"] },
];

export default function TangoFeed({ f }: { f: FeedData }) {
  const POSTS = f.posts;
  const src = (i: number) => `img/${f.dir}/post-${i + 1}.webp`;
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % 9));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o + 8) % 9));
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <section id={f.id} className="bg-[color:var(--paper)] py-16 md:py-24">
      <div className="container grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <h2 className="text-[clamp(40px,5vw,68px)] font-black leading-[0.95] tracking-[-0.04em]">
            {f.title[0]} <span className="font-serif-i font-normal" style={{ color: f.ink }}>{f.title[1]}</span>
          </h2>
          <p className="mt-5 max-w-md text-[color:var(--ink-soft)]">
            {f.desc}
          </p>
        </div>

        <div className="mx-auto w-full max-w-[560px] rounded-[28px] bg-white p-4 shadow-[0_40px_80px_-40px_rgba(20,20,43,0.35)] ring-1 ring-black/5 sm:p-6">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-full p-[3px] sm:h-20 sm:w-20" style={{ background: f.accent }}>
              <div className="grid h-full w-full place-items-center rounded-full border-[3px] border-white text-[15px] font-black sm:text-lg" style={{ background: f.avatarBg, color: f.avatarInk, fontFamily: f.avatarFont }}>{f.name}</div>
            </div>
            <div className="min-w-0">
              <p className="font-black">{f.handle}</p>
              <p className="text-[13px] text-[color:var(--ink-soft)]">{f.bio}</p>
              <p className="mt-1 text-[13px] font-bold">9 posts</p>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-[3px] overflow-hidden rounded-xl">
            {POSTS.map((alt, i) => (
              <button key={i} type="button" onClick={() => setOpen(i)} className="group relative aspect-[4/5] overflow-hidden" style={{ background: f.accent }} aria-label={`Abrir post: ${alt}`}>
                <img src={src(i)} srcSet={`${src(i).replace(".webp", "-sm.webp")} 480w, ${src(i)} 895w`} sizes="(min-width: 1024px) 240px, 34vw" alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={`Post da ${f.name}`} className="fixed inset-0 z-[90] grid place-items-center bg-black/85 p-4" onClick={() => setOpen(null)}>
          <button type="button" aria-label="Fechar" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white" onClick={() => setOpen(null)}><X className="h-5 w-5" /></button>
          <img src={src(open)} alt={POSTS[open]} className="max-h-[88vh] w-auto rounded-xl" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % 9); }} />
        </div>
      )}
    </section>
  );
}
