// @ts-nocheck
// Seções de social media trazidas do portfólio de social media (mesma marcação e o mesmo script de lá),
// com o estilo restrito a .sm para não interferir no resto da página.
import { useEffect, useRef } from "react";
import "./social.css";

const HTML = String.raw`
<!-- CASES -->
<section class="sec" id="cases">
  <div class="wrap">

    <!-- CASE MAG -->
    <article class="case" id="case-mag">
      <div class="case-top">
        <div class="rv">
          <h3>MAG Peças e Serviços</h3>
          <p class="sum">Loja de peças para motores Cummins. Assumi o Instagram inteiro: <strong>o que postar, como postar e quem responde.</strong></p>
        </div>

        <div class="phone-col rv" style="--d:120ms">
          <p class="note n-left">o perfil real,<br>hoje<svg width="90" height="40" viewBox="0 0 90 40"><path d="M4 6 C 30 4, 60 14, 84 34 M84 34 l-10 -2 M84 34 l-2 -10"/></svg></p>
          <div class="phone" id="phoneMag">
            <div class="screen" role="region" aria-label="Perfil real da MAG no Instagram" tabindex="0"><img src="img/mag/perfil-real.webp" loading="lazy" decoding="async" alt="Print do perfil @magpecaseservicos no Instagram: 176 posts, 305 seguidores, destaques Sobre a MAG, Localização e Contato, e posts de Dia dos Pais, troca de filtros, nova marca, Boas Festas, Dia do Cliente e Independência"></div>
          </div>
        </div>
      </div>

      <div class="deliver">
        <div class="tile span-12 rv">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 20px;align-items:baseline">
            <div><h5>Uma peça por post, sempre no mesmo lugar.</h5></div>
          </div>
          <div class="strip" id="magStrip"></div>
        </div>

        <div class="chat-open span-12 rv">
          <div class="chat-text">
            <h5>Quem chama, recebe resposta.</h5>
          </div>
          <div class="dm" id="dm">
            <div class="dm-top"><span class="av">MAG</span><span><b>magpecaseservicos</b><small>online</small></span></div>
            <p class="msg in">Boa tarde! Vi o post do bico injetor K38. Tem pra pronta entrega?</p>
            <p class="msg out">Boa tarde! Tem sim 😊 Me passa o número do motor que eu confiro a referência certinha com o balcão.</p>
            <p class="msg in">KTA38, uso em gerador.</p>
            <p class="msg out">Perfeito, essa é a peça. Te mando o orçamento pelo WhatsApp em 5 min, pode ser?</p>
            <div class="typing" aria-hidden="true"><i></i><i></i><i></i></div>
            <button class="replay link-line" type="button" hidden>Ver de novo ↺</button>
          </div>
        </div>
      </div>
    </article>

  </div>
</section>

<!-- CRIAÇÕES -->
<section class="sec alt" id="criacoes">
  <div class="wrap">
    <div class="sec-head rv">
      <div><h2>Mais coisas que eu desenhei.</h2></div>
    </div>
  </div>
  <div class="rail" aria-label="Criações"><div class="rail-track" id="works"></div></div>
</section>

<!-- viewer -->
<div class="viewer" id="viewer" hidden role="dialog" aria-modal="true" aria-label="Visualizador de posts">
  <div class="v-card">
    <div class="v-bars" id="vBars"></div>
    <div class="v-head">
      <span class="av"><img id="vAv" src="" alt=""></span>
      <span><b id="vTitle"></b><small id="vSub"></small></span>
      <button class="x" type="button" id="vClose" aria-label="Fechar">×</button>
    </div>
    <div class="v-media">
      <button class="v-tap prev" type="button" aria-label="Anterior"></button>
      <img id="vImg" src="" alt="">
      <button class="v-tap next" type="button" aria-label="Próximo"></button>
    </div>
    <p class="v-cap" id="vCap"></p>
    <div class="v-nav"><button type="button" id="vPrev">← Anterior</button><button type="button" id="vPause">Pausar</button><button type="button" id="vNext">Próximo →</button></div>
  </div>
</div>
`;

export default function SocialSections() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = root.current;
    if (!host || host.dataset.ready) return;
    host.dataset.ready = "1";
    // o React não gerencia este bloco: o conteúdo é inserido aqui para não ser sobrescrito em novas renderizações
    host.innerHTML = HTML;
const R = (n, f) => Array.from({length:n}, (_, i) => f(i + 1));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches && !reduce;

/* ---------- conteúdo ---------- */
const SETS = {
  magProdutos: { title:'MAG · Série de produtos', sub:'7 posts · Instagram', av:'img/mag/story-logo.webp',
    items: [['Alternador Cummins'],['Alternador ZM'],['Bico injetor Cummins'],['Bico injetor K38'],['Bico injetor NTA855'],['Bico injetor QSK60'],['Turbina KTA']].map(([c],i)=>({src:`img/mag/produto-${i+1}.webp`, cap:c, alt:`Post da MAG: ${c}`})) },
  ia: { title:'Jornal Ponto · Como a IA escreve?', sub:'Carrossel · 6 slides', av:'img/novos/ia-1.webp', cover:{bg:'#3B1EBF',fg:'#FFF4E2',ac:'#D8FF5C',name:'Como a IA escreve?'}, tag:'carrossel',
    desc:'Carrossel explicativo para um jornal estudantil: o que é um modelo de linguagem, como ele escolhe palavra por palavra, de onde vem o treino e por que erra. Fecha pedindo comentário.',
    items: ['Capa com pergunta','Ela não pensa como a gente','Palavra por palavra','De onde vem tanto texto','Por que ela erra','Chamada: comente, salve, compartilhe'].map((c,i)=>({src:`img/novos/ia-${i+1}.webp`, cap:c, alt:`Slide ${i+1}: ${c}`})) },
  feriado: { title:'Padaria Trigal · Carnaval', sub:'Aviso de feriado', av:'img/novos/feriado-1.webp', cover:{bg:'#F6C445',fg:'#4A2A14',ac:'#E8573B',name:'Carnaval na Trigal'}, tag:'post',
    desc:'Aviso de feriado com clima de festa: as datas de fechamento em destaque e o retorno com dia e hora, para ninguém dar viagem perdida.',
    items:[{src:'img/novos/feriado-1.webp', cap:'Fechados de 14 a 17/02, voltamos quarta às 6h', alt:'Post de Carnaval da Padaria Trigal'}] },
  oficinas: { title:'Casa Cultura Rio Negro · Oficinas', sub:'Série · 4 posts', av:'img/novos/oficinas-1.webp', cover:{bg:'#A44F2B',fg:'#F3E7D3',ac:'#1F3D33',name:'Oficinas de férias'}, tag:'serie',
    desc:'Série para divulgar as oficinas de férias: uma cor por oficina e as informações sempre na mesma ordem (professor, datas, horário, local e vagas).',
    items: ['Cerâmica','Fotografia no celular','Escrita criativa','Serigrafia'].map((c,i)=>({src:`img/novos/oficinas-${i+1}.webp`, cap:`Oficina de ${c}`, alt:`Post da oficina de ${c}`})) },
  sonora: { title:'Festival Sonora 2026', sub:'Cartaz e crachá', av:'img/novos/sonora-1.webp', cover:{bg:'#0B0B12',fg:'#ffffff',ac:'#FF2E88',name:'Sonora 2026'}, tag:'evento',
    desc:'Identidade de um festival de música: ondas sonoras coloridas sobre preto. Virou cartaz com data, local e entrada solidária, e crachá da equipe.',
    items:[{src:'img/novos/sonora-1.webp', cap:'Cartaz: 21 e 22 de março, Parque da Cidade', alt:'Cartaz do Festival Sonora'},{src:'img/novos/sonora-2.webp', cap:'Crachá da equipe de produção', alt:'Crachá do Festival Sonora'}] },
  sorteio: { title:'Floricultura Jasmim · Sorteio', sub:'Post de aniversário', av:'img/novos/sorteio-1.webp', cover:{bg:'#FFF8F0',fg:'#2E5E4E',ac:'#F4B6C2',name:'Sorteio de 5 anos'}, tag:'evento',
    desc:'Sorteio de aniversário com os prêmios em pódio, regras em três passos e a data do resultado bem visível.',
    items:[{src:'img/novos/sorteio-1.webp', cap:'Buquê, orquídea e suculentas · resultado 20/03', alt:'Post de sorteio da Floricultura Jasmim'}] },
  ninho: { title:'Ninho Coworking · Logo', sub:'Marca · logo e aplicações', av:'img/novos/ninho-1.webp', cover:{bg:'#22313F',fg:'#F5EFE6',ac:'#E9A23B',name:'ninho'}, tag:'marca',
    desc:'Logo para um coworking: um ninho de gravetos com um ovo, a ideia de lugar seguro para projetos nascerem. Aplicado em cartão e paleta.',
    items:[{src:'img/novos/ninho-1.webp', cap:'Símbolo, nome e assinatura', alt:'Logo Ninho Coworking'},{src:'img/novos/ninho-2.webp', cap:'Cartão de visita e paleta de cores', alt:'Aplicações da marca Ninho'}] },
};
const ORDER_WORKS = ['ia','feriado','oficinas','sonora','sorteio','ninho'];


/* ---------- monta feed, faixa e galeria ---------- */
const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };


const strip = document.getElementById('magStrip');
SETS.magProdutos.items.forEach((it,i) => strip.append(el(`<button type="button" data-set="magProdutos" data-i="${i}" data-cursor="Abrir"><img src="${it.src}" srcset="${it.src.replace('.webp','-sm.webp')} 480w, ${it.src} 900w" sizes="240px" alt="${it.alt}" loading="lazy" decoding="async"></button>`)));

const works = document.getElementById('works');
const card = (k, dup) => { const s = SETS[k], c = s.cover, n = s.items.length;
  const imgs = s.items.slice(0,3).reverse().map(it => `<img src="${it.src}" alt="" loading="lazy">`).join('');
  return `<button class="work" type="button" data-set="${k}" data-cursor="Ver" ${dup?'aria-hidden="true" tabindex="-1"':''} style="--cbg:${c.bg};--cfg:${c.fg};--cac:${c.ac}">
    <span class="cover"><span class="c-name">${c.name}</span><span class="c-stack">${imgs}</span><span class="c-n">${n>1?`${n} ${s.tag==='serie'?'posts':'slides'}`:'1 arte'}</span></span>
    <h4>${s.title}</h4></button>`; };
// a fila vai duas vezes para o carrossel girar sem emenda
works.innerHTML = ORDER_WORKS.map(k => card(k)).join('') + ORDER_WORKS.map(k => card(k, true)).join('');
// faixa infinita: rola sozinha e, ao passar de uma cópia, volta o equivalente (sem emenda, também ao arrastar)
{
  const rail = works.parentElement, N = ORDER_WORKS.length;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let hold = false;
  rail.addEventListener('pointerenter', () => (hold = true)); rail.addEventListener('pointerleave', () => (hold = false));
  rail.addEventListener('focusin', () => (hold = true)); rail.addEventListener('focusout', () => (hold = false));
  const loop = () => {
    const span = works.children[N].offsetLeft - works.children[0].offsetLeft;
    if (span > 0) {
      if (!hold && !calm) rail.scrollLeft += 0.7;
      if (rail.scrollLeft >= span) rail.scrollLeft -= span;
      else if (rail.scrollLeft <= 0) rail.scrollLeft += span;
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ---------- viewer de story ---------- */
const V = { el:document.getElementById('viewer'), img:document.getElementById('vImg'), bars:document.getElementById('vBars'), cap:document.getElementById('vCap'),
  t:document.getElementById('vTitle'), sub:document.getElementById('vSub'), av:document.getElementById('vAv'), pauseBtn:document.getElementById('vPause') };
let cur = null, idx = 0, raf = 0, start = 0, paused = false, elapsed = 0, lastFocus = null;
const DUR = 5000;
function show(i){
  idx = i; const it = cur.items[i];
  V.img.src = it.src; V.img.alt = it.alt; V.cap.textContent = it.cap;
  [...V.bars.children].forEach((b,j) => { b.className = j<i ? 'done' : ''; b.firstChild.style.width = j<i ? '100%' : '0'; });
  elapsed = 0; start = performance.now();
}
function tick(now){
  if (!paused && cur){
    const p = Math.min((elapsed + now - start) / DUR, 1);
    const bar = V.bars.children[idx]; if (bar) bar.firstChild.style.width = (p*100)+'%';
    if (p >= 1){ if (idx < cur.items.length-1) show(idx+1); else { close(); return; } }
  }
  raf = requestAnimationFrame(tick);
}
function open(key, i=0){
  cur = SETS[key]; if (!cur) return;
  lastFocus = document.activeElement;
  V.t.textContent = cur.title; V.sub.textContent = cur.sub; V.av.src = cur.av;
  V.bars.innerHTML = cur.items.map(() => '<i><b></b></i>').join('');
  V.el.hidden = false; requestAnimationFrame(() => V.el.classList.add('open'));
  document.body.style.overflow = 'hidden';
  paused = reduce; V.pauseBtn.textContent = paused ? 'Continuar' : 'Pausar';
  show(+i); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  document.getElementById('vClose').focus();
}
function close(){
  cancelAnimationFrame(raf); cur = null; V.el.classList.remove('open');
  setTimeout(() => { V.el.hidden = true; }, 300);
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}
const step = (d) => { if (!cur) return; const n = idx + d; if (n < 0) show(0); else if (n >= cur.items.length) close(); else show(n); };
const setPause = (p) => { if (!cur) return; if (p && !paused) elapsed += performance.now() - start; if (!p && paused) start = performance.now(); paused = p; V.pauseBtn.textContent = p ? 'Continuar' : 'Pausar'; };
document.addEventListener('click', e => { const b = e.target.closest('[data-set]'); if (b && !V.el.contains(b)) open(b.dataset.set, b.dataset.i || 0); });
document.getElementById('vClose').onclick = close;
document.getElementById('vPrev').onclick = () => step(-1);
document.getElementById('vNext').onclick = () => step(1);
V.el.querySelector('.v-tap.prev').onclick = () => step(-1);
V.el.querySelector('.v-tap.next').onclick = () => step(1);
V.pauseBtn.onclick = () => setPause(!paused);
V.el.addEventListener('click', e => { if (e.target === V.el) close(); });
document.addEventListener('keydown', e => { if (!cur) return;
  if (e.key==='Escape') close(); else if (e.key==='ArrowRight') step(1); else if (e.key==='ArrowLeft') step(-1); else if (e.key===' ') { e.preventDefault(); setPause(!paused); }
  else if (e.key==='Tab'){ const f=[...V.el.querySelectorAll('button')]; const a=f.indexOf(document.activeElement); if(e.shiftKey&&a<=0){e.preventDefault();f[f.length-1].focus()} else if(!e.shiftKey&&a===f.length-1){e.preventDefault();f[0].focus()} } });
const media = V.el.querySelector('.v-media');
media.addEventListener('pointerdown', () => setPause(true));
['pointerup','pointerleave'].forEach(t => media.addEventListener(t, () => { if (!reduce) setPause(false); }));
let sx = 0; media.addEventListener('touchstart', e => sx = e.touches[0].clientX, {passive:true});
media.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); }, {passive:true});

/* ---------- direct: conversa digitando ---------- */
const dm = document.getElementById('dm'), msgs = [...dm.querySelectorAll('.msg')], typing = dm.querySelector('.typing'), replay = dm.querySelector('.replay');
let dmRunning = false;
async function playDm(){
  if (dmRunning) return; dmRunning = true; replay.hidden = true;
  msgs.forEach(m => m.classList.remove('show'));
  const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));
  for (const m of msgs){
    if (m.classList.contains('out')){ dm.insertBefore(typing, m); typing.classList.add('show'); await wait(1200); typing.classList.remove('show'); }
    else await wait(700);
    m.classList.add('show');
  }
  dm.insertBefore(typing, replay); replay.hidden = false; dmRunning = false;
}
replay.onclick = playDm;
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting){ playDm(); o.disconnect(); } }), {threshold:.4}).observe(dm);

/* ---------- entrada ao rolar (só o que começa fora da tela) ---------- */
if (!reduce && 'IntersectionObserver' in window){
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.remove('pre'); io.unobserve(e.target); } }), {threshold:.12, rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.rv').forEach(n => { if (n.getBoundingClientRect().top > innerHeight){ n.classList.add('pre'); io.observe(n); } });
}
/* ---------- celular inclina com o mouse ---------- */
const ph = document.getElementById('phoneMag');
if (fine) { ph.addEventListener('mousemove', e => { const r = ph.getBoundingClientRect(); const px = (e.clientX-r.left)/r.width-.5, py = (e.clientY-r.top)/r.height-.5; ph.style.transform = `perspective(1200px) rotateY(${px*8}deg) rotateX(${-py*6}deg)`; });
  ph.addEventListener('mouseleave', () => ph.style.transform = ''); }
  }, []);
  return <div ref={root} className="sm" />;
}
