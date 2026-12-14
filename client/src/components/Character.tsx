import { useEffect, useRef } from "react";

// Medidas da imagem da personagem (px da imagem original) para posicionar os olhos.
const CHAR = { W: 1856, H: 2304, eyeX: 928, eyeY: 650 };
const EYES = [
  { id: "L", box: [700, 598, 156, 104], iris: [48, 3, 98], src: "images/char/iris-L.webp", lid: "images/char/lid-L.webp", mask: "images/char/mask-L.png" },
  { id: "R", box: [996, 598, 171, 103], iris: [15, 1, 98], src: "images/char/iris-R.webp", lid: "images/char/lid-R.webp", mask: "images/char/mask-R.png" },
] as const;
const MAX_X = 12; // quanto a íris anda, em px da imagem original
const MAX_Y = 3;
const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export default function Character({ children }: { children?: React.ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const irisRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let lastMove = 0;

    const look = (nx: number, ny: number) => {
      irisRefs.current.forEach((el) => {
        if (el) el.style.transform = `translate(${((nx * MAX_X) / 98) * 100}%, ${((ny * MAX_Y) / 98) * 100}%)`;
      });
      if (!reduce && wrapRef.current) wrapRef.current.style.transform = `rotate(${nx * 1.2}deg) translateX(${nx * 6}px)`;
    };

    const onMove = (e: PointerEvent) => {
      lastMove = Date.now();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = wrapRef.current?.getBoundingClientRect();
        if (!r) return;
        const dx = e.clientX - (r.left + (CHAR.eyeX / CHAR.W) * r.width);
        const dy = e.clientY - (r.top + (CHAR.eyeY / CHAR.H) * r.height);
        const dist = Math.hypot(dx, dy) || 1;
        const pull = Math.min(dist / 260, 1); // cursor perto do rosto = olhar mais centralizado
        look((dx / dist) * pull, (dy / dist) * pull);
      });
    };

    // Sem mouse (celular) ela olha em volta de vez em quando.
    const idle = window.setInterval(() => {
      if (reduce || Date.now() - lastMove < 4000) return;
      const options = [[0, 0], [-0.9, 0.2], [0.9, 0.2], [-0.5, -0.6], [0.6, 0.5]];
      const [x, y] = options[Math.floor(Math.random() * options.length)];
      look(x, y);
    }, 2600);

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
      clearInterval(idle);
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative h-full origin-bottom transition-transform duration-500 ease-out" style={{ aspectRatio: `${CHAR.W} / ${CHAR.H}` }}>
      <img src="images/char/mariana-3d.webp" fetchPriority="high" alt="Personagem 3D da Mariana segurando um notebook" className="h-full w-full select-none" draggable={false} />
      {EYES.map((eye, i) => {
        const [x, y, w, h] = eye.box;
        const [ix, iy, s] = eye.iris;
        const mask = `url(${eye.mask})`;
        return (
          <div
            key={eye.id}
            aria-hidden
            className="absolute"
            style={{
              left: pct(x, CHAR.W),
              top: pct(y, CHAR.H),
              width: pct(w, CHAR.W),
              height: pct(h, CHAR.H),
              maskImage: mask,
              WebkitMaskImage: mask,
              maskSize: "100% 100%",
              WebkitMaskSize: "100% 100%",
            }}
          >
            <img
              ref={(el) => {
                irisRefs.current[i] = el;
              }}
              src={eye.src}
              alt=""
              className="absolute max-w-none transition-transform duration-150 ease-out"
              style={{ left: pct(ix, w), top: pct(iy, h), width: pct(s, w) }}
            />
            <img src={eye.lid} alt="" className="absolute inset-0 h-full w-full" />
          </div>
        );
      })}
      {children}
    </div>
  );
}
