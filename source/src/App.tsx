import React from 'react';
import portrait from './photos/doctor-portrait.jpg';

const WA = 'https://wa.me/201227748260?text=%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%AD%D8%AC%D8%B2%20%D9%85%D9%88%D8%B9%D8%AF';
const TEL1 = 'tel:+201227748260';
const TEL2 = 'tel:+201127620067';
const MAIL = 'mailto:dr.louis.atallah@gmail.com';
const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('39 El-Emam Ali St, Ismailia Square, Heliopolis, Cairo');

type Svc = { ar: string; en: string; d: string; t: number };

const services: Svc[] = [
  { ar: 'الكشف الدوري', en: 'Routine exams', t: 0.1, d: 'فحص كامل مع أشعة، ومجاني مع العلاج للمريض الجديد.' },
  { ar: 'حشو الأسنان', en: 'Fillings', t: 0.26, d: 'علاج التسوس وترميم السن بحشو يحافظ على شكله ووظيفته.' },
  { ar: 'طوارئ الأسنان', en: 'Emergency', t: 0.41, d: 'استقبال حالات الألم والكسر والالتهاب في أسرع وقت.' },
  { ar: 'العناية والتنظيف', en: 'Hygiene', t: 0.59, d: 'تنظيف وإزالة الجير والعناية بصحة اللثة.' },
  { ar: 'التركيبات والفينير', en: 'Veneers', t: 0.74, d: 'أطقم أسنان وتركيبات وفينير لابتسامة متناسقة.' },
  { ar: 'تبييض الأسنان', en: 'Whitening', t: 0.9, d: 'تبييض لتفتيح لون الأسنان.' },
];

const quals = [
  'عضو الكلية الملكية للجراحين بإدنبرة، بريطانيا.',
  'دبلومة عليا في التركيبات الثابتة.',
  'دبلومة عليا في جراحة الفم والوجه والفكين.',
  'متخصص في جراحة الفم وزراعة الأسنان والتركيبات.',
];

const hours = [
  { d: 'السبت إلى الثلاثاء', t: '٤ مساءً إلى ١٠ مساءً' },
  { d: 'الاثنين والخميس', t: '٢ ظهراً إلى ٦ مساءً' },
];

const DEMO_CHIP = false; /* flip to true to show the unofficial-demo chip in the header */

const ar = (n: number) => String(n).replace(/[0-9]/g, (x) => '٠١٢٣٤٥٦٧٨٩'[+x]);

const MOLAR = 'M32 4c8 0 14 4 16 11 3 9 2 19-1 28-2 7-3 13-5 18-1 3-4 3-5 0l-3-10c-1-3-4-3-5 0l-3 10c-1 3-4 3-5 0-2-5-3-11-5-18-3-9-4-19-1-28C18 8 24 4 32 4Z';

/* ---------------- motion hooks ---------------- */

function useReveal() {
  React.useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    root.classList.add('e-anim');
    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    const show = (el: Element) => el.classList.add('is-in');
    if (!('IntersectionObserver' in window)) { els.forEach(show); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    els.forEach((el) => io.observe(el));
    const t = window.setTimeout(() => els.forEach(show), 2200);
    return () => { io.disconnect(); window.clearTimeout(t); };
  }, []);
}

/* scroll-linked: writes --p (0 at entry, 1 at exit) on [data-fx] elements */
function useScrollFx() {
  React.useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const nodes = Array.from(document.querySelectorAll('[data-fx]')) as HTMLElement[];
    if (!nodes.length) return;
    let raf = 0;
    const run = () => {
      raf = 0;
      const vh = window.innerHeight || 800;
      for (const el of nodes) {
        const r = el.getBoundingClientRect();
        const p = (vh - r.top) / (vh + r.height);
        el.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(4));
      }
    };
    const on = () => { if (!raf) raf = window.requestAnimationFrame(run); };
    run();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);
}


/* pinned scene: --p runs 0 -> 1 while the tall section is held still */
function usePinFx() {
  React.useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const els = Array.from(document.querySelectorAll('[data-pin]')) as HTMLElement[];
    if (!els.length) return;
    let raf = 0;
    const run = () => {
      raf = 0;
      const vh = window.innerHeight || 800;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        const span = Math.max(1, r.height - vh);
        const p = -r.top / span;
        el.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(4));
      }
    };
    const on = () => { if (!raf) raf = window.requestAnimationFrame(run); };
    run();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);
}

/* the header gets out of the way on the way down, comes back on the way up */
function useDir() {
  React.useEffect(() => {
    const el = document.querySelector('.e-top') as HTMLElement | null;
    if (!el) return;
    let last = window.scrollY;
    let raf = 0;
    const run = () => {
      raf = 0;
      const y = window.scrollY;
      const dy = y - last;
      if (Math.abs(dy) > 6) {
        el.classList.toggle('is-hide', dy > 0 && y > 260);
        last = y;
      }
    };
    const on = () => { if (!raf) raf = window.requestAnimationFrame(run); };
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); if (raf) window.cancelAnimationFrame(raf); };
  }, []);
}

/* a ring that follows the pointer and a slight magnetic pull on the primary actions */
function useCursor() {
  React.useEffect(() => {
    const fine = window.matchMedia && window.matchMedia('(pointer:fine)').matches;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;
    document.documentElement.classList.add('e-cursor-on');
    const ring = document.createElement('div');
    ring.className = 'e-cursor';
    ring.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ring);
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0, alive = true;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      const t = (e.target as HTMLElement).closest('a,button,[data-magnet]') as HTMLElement | null;
      ring.classList.toggle('is-hot', !!t);
    };
    const tick = () => {
      if (!alive) return;
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      ring.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      raf = window.requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    raf = window.requestAnimationFrame(tick);
    const mags = Array.from(document.querySelectorAll('[data-magnet]')) as HTMLElement[];
    const pull = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      el.style.setProperty('--mx', (dx * 9).toFixed(1) + 'px');
      el.style.setProperty('--my', (dy * 7).toFixed(1) + 'px');
    };
    const out = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
    };
    mags.forEach((m) => { m.addEventListener('pointermove', pull); m.addEventListener('pointerleave', out); });
    return () => {
      alive = false;
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      mags.forEach((m) => { m.removeEventListener('pointermove', pull); m.removeEventListener('pointerleave', out); });
      ring.remove();
      document.documentElement.classList.remove('e-cursor-on');
    };
  }, []);
}

/* counts up when the element enters the viewport; markup already holds the final value */
function useCount() {
  React.useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const els = Array.from(document.querySelectorAll('[data-count]')) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        io.unobserve(el);
        const to = parseInt(el.getAttribute('data-count') || '0', 10);
        const t0 = performance.now();
        const dur = 1100;
        const step = (now: number) => {
          const k = Math.min(1, (now - t0) / dur);
          const v = Math.round(to * (1 - Math.pow(1 - k, 3)));
          el.textContent = ar(v);
          if (k < 1) window.requestAnimationFrame(step); else el.textContent = ar(to);
        };
        el.textContent = ar(0);
        window.requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    els.forEach((el) => io.observe(el));
    const t = window.setTimeout(() => els.forEach((el) => {
      const v = el.getAttribute('data-count');
      if (v && el.textContent === ar(0)) el.textContent = ar(parseInt(v, 10));
    }), 3000);
    return () => { io.disconnect(); window.clearTimeout(t); };
  }, []);
}

function useStuck(px: number) {
  const [stuck, setStuck] = React.useState(false);
  React.useEffect(() => {
    let raf = 0;
    const read = () => { raf = 0; setStuck(document.documentElement.scrollTop > px); };
    const on = () => { if (!raf) raf = window.requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); if (raf) window.cancelAnimationFrame(raf); };
  }, [px]);
  return stuck;
}

/* ---------------- graphics ---------------- */

function Arrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="e-arrow">
      <path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Clock() {
  return (
    <svg viewBox="0 0 40 40" width="30" height="30" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="15" stroke="currentColor" strokeWidth="1.3" opacity=".4" />
      <path d="M20 11v9l6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function Pin() {
  return (
    <svg viewBox="0 0 40 40" width="30" height="30" fill="none" aria-hidden="true">
      <path d="M20 35s11-10.4 11-18a11 11 0 1 0-22 0c0 7.6 11 18 11 18Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <circle cx="20" cy="16.5" r="4" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

/* the dental arch: a curve that draws itself with one tooth per treatment */
function ArchMap({ still }: { still?: boolean }) {
  const P = [[72, 348], [250, 34], [950, 34], [1128, 348]];
  const at = (t: number) => {
    const u = 1 - t;
    const [x0, y0] = P[0], [x1, y1] = P[1], [x2, y2] = P[2], [x3, y3] = P[3];
    const x = u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3;
    const y = u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3;
    return { x, y };
  };
  return (
    <svg className="e-arch-svg" viewBox="0 0 1200 382" role="img"
      aria-label="خريطة الأسنان: ست خدمات موزعة على قوس الأسنان">
      <path className={"e-arch-line" + (still ? "" : " e-draw")} pathLength={1} d="M72 348C250 34 950 34 1128 348" fill="none"
        stroke="currentColor" strokeWidth="1" />
      <path className={"e-arch-line2" + (still ? "" : " e-draw")} pathLength={1} d="M104 366C266 82 934 82 1096 366" fill="none"
        stroke="currentColor" strokeWidth="1" opacity=".45" />
      {services.map((s, i) => {
        const p = at(s.t);
        return (
          <g key={s.en} className="e-hot" transform={`translate(${p.x} ${p.y})`}
            style={{ '--t': (0.04 + i * 0.135).toFixed(3) } as React.CSSProperties}>
            <g transform="translate(-27 -71) scale(.85)">
              <path className={"e-hot-tooth" + (still ? "" : " e-draw")} pathLength={1}
                d={MOLAR} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </g>
            <circle className="e-hot-dot" r="14" cy="42" />
            <text className="e-hot-n" y="47" textAnchor="middle">{ar(i + 1)}</text>
            <line className="e-hot-lead" x1="0" y1="62" x2="0" y2="82" stroke="currentColor" strokeWidth="1" />
            <text className="e-hot-label" y="102" textAnchor="middle">{s.ar}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* the credential medallion: portrait inside drawn rings, teeth in orbit */
function Medallion() {
  return (
    <div className="e-medal">
      <svg viewBox="0 0 520 520" aria-hidden="true">
        <circle className="e-draw" pathLength={1} cx="260" cy="260" r="252" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle className="e-medal-dash" cx="260" cy="260" r="228" fill="none" stroke="currentColor" strokeWidth="1"
          strokeDasharray="1.5 11" strokeLinecap="round" />
        <circle className="e-draw" pathLength={1} cx="260" cy="260" r="196" fill="none" stroke="currentColor" strokeWidth=".8" opacity=".7" />
        {[0, 90, 180, 270].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x = 260 + 224 * Math.cos(rad);
          const y = 260 + 224 * Math.sin(rad);
          return (
            <g key={deg} transform={`translate(${x} ${y}) rotate(${deg + 90})`}>
              <g transform="translate(-32 -42) scale(.62)">
                <path d={MOLAR} fill="var(--surface)" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </g>
            </g>
          );
        })}
      </svg>
      <div className="e-medal-photo">
        <img src={portrait} alt="د. لويس عطاالله لبيب" width={720} height={720} />
      </div>
    </div>
  );
}

export function App() {
  useReveal();
  useScrollFx();
  useCount();
  usePinFx();
  useDir();
  useCursor();
  const stuck = useStuck(24);

  return (
    <div className="e" dir="rtl" lang="ar">
      <svg className="e-grain" aria-hidden="true">
        <filter id="eNoise">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#eNoise)" opacity="0.11" />
      </svg>
      <a className="e-skip" href="#treatments">تخطَّ إلى العلاجات</a>

      <header className={'e-top' + (stuck ? ' is-stuck' : '')}>
        <div className="e-top-in">
          <a className="e-brand" href="#top">
            <span className="e-mono">ل</span>
            <span className="e-brand-t"><b>د. لويس عطاالله</b><i>عيادة أسنان · مصر الجديدة</i></span>
          </a>
          {DEMO_CHIP ? <span className="e-demo-chip"><i />نسخة تجريبية غير رسمية</span> : null}
          <nav className="e-nav" aria-label="أقسام الصفحة">
            <a href="#treatments">العلاجات</a>
            <a href="#about">المؤهلات</a>
            <a href="#visit">المواعيد</a>
            <a href="#contact">التواصل</a>
          </nav>
          <a className="e-btn e-btn-solid e-btn-sm" href={WA} target="_blank" rel="noopener">احجز على واتساب</a>
        </div>
      </header>

      <main id="top">
        {/* ---------- hero ---------- */}
        <section className="e-hero">
          <div className="e-hero-bg" aria-hidden="true"><i /><i /><i /></div>
          <div className="e-hero-grid">
            <div className="e-hero-copy">
              <p className="e-kicker"><i />عيادة أسنان · هليوبوليس، القاهرة</p>
              <h1 className="e-name">
                <span><b>د. لويس</b></span>
                <span><b>عطاالله لبيب</b></span>
              </h1>
              <p className="e-role">أخصائي جراحة الفم والتركيبات وزراعة الأسنان</p>
              <p className="e-lead">
                عضو الكلية الملكية للجراحين بإدنبرة، ودبلومة عليا في التركيبات الثابتة وفي جراحة الفم
                والوجه والفكين. كشف وأشعة مجاناً مع العلاج للمرضى الجدد.
              </p>
              <div className="e-actions">
                <a className="e-btn e-btn-solid" data-magnet href={WA} target="_blank" rel="noopener">احجز على واتساب<Arrow /></a>
                <a className="e-btn e-btn-ghost" data-magnet href={TEL1}>اتصل بالعيادة</a>
              </div>
              <dl className="e-facts">
                <div><dd><span data-count="6">٦</span></dd><dt>خدمات أسنان</dt></div>
                <div><dd><span data-count="3">٣</span></dd><dt>مؤهلات وشهادات</dt></div>
                <div><dd><span data-count="5">٥</span></dd><dt>أيام عمل أسبوعياً</dt></div>
              </dl>
            </div>

            <div className="e-hero-vis" data-fx="1">
              <div className="e-portrait">
                <img src={portrait} alt="د. لويس عطاالله لبيب في العيادة" width={960} height={960} />
                <span className="e-portrait-veil" aria-hidden="true" />
              </div>
              <div className="e-seal" aria-hidden="true">
                <svg viewBox="0 0 120 120">
                  <defs><path id="eSeal" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
                  <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth=".8" opacity=".5" />
                  <text><textPath href="#eSeal" startOffset="0">GIVING REASONS TO SMILE · عيادة أسنان ·</textPath></text>
                </svg>
                <b>للمرضى الجدد<br />كشف مجاناً</b>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- ticker ---------- */}
        <section className="e-ticker" aria-label="المؤهلات">
          <div className="e-ticker-track">
            {[0, 1].map((k) => (
              <div className="e-ticker-row" key={k} aria-hidden={k === 1}>
                <span>الكلية الملكية للجراحين بإدنبرة</span><i />
                <span>دبلومة عليا في التركيبات الثابتة</span><i />
                <span>جراحة الفم والوجه والفكين</span><i />
                <span>زراعة الأسنان</span><i />
                <span>Giving Reasons to Smile</span><i />
              </div>
            ))}
          </div>
        </section>

        {/* ---------- arch: pinned scene, the arch assembles as you scroll ---------- */}
        <section className="e-sec e-archsec" id="treatments" data-pin>
          <div className="e-pin-stage">
            <div className="e-pin-copy">
              <p className="e-label"><span className="e-secnum">٠١</span>العلاجات</p>
              <h2 className="e-h2">ست خدمات<br />على قوس واحد</h2>
              <p className="e-sub">
                من الكشف الدوري إلى التركيبات والتبييض، كل خدمة في مكانها من الأسنان. اسأل عن الخدمة
                اللي تحتاجها واحنا نحدد الموعد.
              </p>
              <ol className="e-pin-list">
                {services.map((s, i) => (
                  <li key={s.en} style={{ '--t': (0.04 + i * 0.135).toFixed(3) } as React.CSSProperties}>
                    <span className="e-pin-n">{ar(i + 1)}</span>
                    <div>
                      <h3>{s.ar}<em>{s.en}</em></h3>
                      <p>{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="e-pin-art" data-reveal>
              <ArchMap still />
              <div className="e-pin-rail" aria-hidden="true"><i /></div>
            </div>
          </div>
        </section>

        {/* ---------- anatomy ---------- */}
        <section className="e-anat" id="about">
          <div className="e-anat-in">
            <div className="e-anat-art" data-fx="1" data-reveal>
              <Medallion />
            </div>
            <div className="e-anat-copy">
              <p className="e-label">عن الطبيب</p>
              <h2 className="e-h2">المؤهلات،<br />وإيه اللي بنعمله</h2>
              <p className="e-sub">
                جراحة الفم وزراعة الأسنان والتركيبات، إلى جانب التركيبات الثابتة. كل ما هو مكتوب هنا
                منقول من صفحة الطبيب على الموقع القديم.
              </p>
              <ol className="e-quals">
                {quals.map((q, i) => (
                  <li key={q} data-reveal>
                    <span className="e-roman">{['i', 'ii', 'iii', 'iv'][i]}</span>
                    <p>{q}</p>
                  </li>
                ))}
              </ol>
              <a className="e-link" href={WA} target="_blank" rel="noopener">اسأل عن العلاج<Arrow size={14} /></a>
            </div>
          </div>
        </section>

        {/* ---------- offer ---------- */}
        <section className="e-offer">
          <div className="e-offer-in">
            <div className="e-offer-copy" data-reveal>
              <p className="e-label e-label-gold">للمرضى الجدد</p>
              <h2 className="e-offer-h">كشف وأشعة <em>مجاناً</em> مع العلاج</h2>
              <p className="e-offer-p">
                فحص كامل مع أشعة، ويُحسب مجاناً مع بداية العلاج. العرض مكتوب على موقع العيادة القديم،
                ويُفضَّل تأكيده في المكالمة.
              </p>
              <a className="e-btn e-btn-gold" href={WA} target="_blank" rel="noopener">اسأل عن العرض<Arrow /></a>
            </div>
            <div className="e-offer-art" aria-hidden="true">
              <svg viewBox="0 0 300 300">
                <circle className="e-ring" cx="150" cy="150" r="140" fill="none" stroke="currentColor" strokeWidth=".9" />
                <circle className="e-ring e-ring-2" cx="150" cy="150" r="104" fill="none" stroke="currentColor" strokeWidth=".9" />
                <circle className="e-ring e-ring-3" cx="150" cy="150" r="68" fill="none" stroke="currentColor" strokeWidth="1.2" />
                <g className="e-offer-tooth" transform="translate(150 146) scale(1.15) translate(-32 -42)">
                  <path d={MOLAR} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                </g>
                {[0, 60, 120, 180, 240, 300].map((a) => (
                  <line key={a} x1="150" y1="150" x2={150 + 150 * Math.cos((a * Math.PI) / 180)}
                    y2={150 + 150 * Math.sin((a * Math.PI) / 180)} stroke="currentColor" strokeWidth=".5" opacity=".28" />
                ))}
              </svg>
            </div>
          </div>
        </section>

        {/* ---------- statement ---------- */}
        <section className="e-statement">
          <div className="e-statement-in" data-fx="1">
            <svg className="e-arc" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true">
              <path className="e-draw" pathLength={1} d="M16 188C220 34 980 34 1184 188" fill="none" stroke="currentColor" strokeWidth="1.1" />
              <path className="e-draw" pathLength={1} d="M60 196C250 74 950 74 1140 196" fill="none" stroke="currentColor" strokeWidth=".8" opacity=".5" />
            </svg>
            <p className="e-st-k">Giving Reasons to Smile</p>
            <p className="e-st-t">نمنحك سبباً للابتسامة</p>
            <p className="e-st-s">
              كشف وأشعة مجاناً مع العلاج للمرضى الجدد، وست خدمات للأسنان في عيادة واحدة في هليوبوليس.
            </p>
            <a className="e-btn e-btn-solid" href={WA} target="_blank" rel="noopener">احجز على واتساب<Arrow /></a>
          </div>
        </section>

        {/* ---------- visit ---------- */}
        <section className="e-visit" id="visit">
          <div className="e-visit-in">
            <div className="e-card" data-reveal>
              <div className="e-card-head"><Clock /><div><p className="e-label">مواعيد العيادة</p><h2 className="e-h3">أوقات الاستقبال</h2></div></div>
              <ul className="e-hours">
                {hours.map((h) => (<li key={h.d}><span>{h.d}</span><b>{h.t}</b></li>))}
              </ul>
              <p className="e-fine">
                المواعيد كما هي مكتوبة على موقع العيادة القديم: خمسة أيام في الأسبوع، والجمعة
                مغلقة. يوم الاثنين مذكور في الفترتين، والأربعاء غير مذكور، فيفضل تأكيد الموعد
                بالتليفون.
              </p>
              <a className="e-link" href={TEL1}>اتصل لتأكيد الموعد<Arrow size={14} /></a>
            </div>

            <div className="e-card" id="contact" data-reveal>
              <div className="e-card-head"><Pin /><div><p className="e-label">العنوان</p><h2 className="e-h3">ميدان إسماعيلية، هليوبوليس</h2></div></div>
              <p className="e-addr">٣٩ شارع الإمام علي، ميدان إسماعيلية، هليوبوليس، القاهرة</p>
              <a className="e-maplink" href={MAPS} target="_blank" rel="noopener">افتح الموقع على الخريطة<Arrow size={14} /></a>
              <div className="e-rows">
                <a href={TEL1}><span>موبايل</span><b dir="ltr">0122 774 8260</b></a>
                <a href={TEL2}><span>موبايل ٢</span><b dir="ltr">0112 762 0067</b></a>
                <a href={MAIL}><span>إيميل</span><b dir="ltr">dr.louis.atallah@gmail.com</b></a>
              </div>
              <a className="e-btn e-btn-solid e-btn-wide" href={WA} target="_blank" rel="noopener">احجز على واتساب<Arrow /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="e-foot">
          <div className="e-foot-in">
          <div className="e-foot-brand">
            <span className="e-mono">ل</span>
            <div><b>د. لويس عطاالله لبيب</b><span>أخصائي جراحة الفم والتركيبات وزراعة الأسنان</span></div>
          </div>
          <nav className="e-foot-nav" aria-label="روابط">
            <a href="#treatments">العلاجات</a><a href="#about">المؤهلات</a>
            <a href="#visit">المواعيد</a><a href="#contact">التواصل</a>
          </nav>
          <div className="e-foot-meta">
            <a href={TEL1} dir="ltr">0122 774 8260</a>
            <a href={TEL2} dir="ltr">0112 762 0067</a>
          </div>
        </div>
        <p className="e-demo">
          هذا عرض تصميم غير رسمي، وليس الموقع الرسمي للعيادة. كل البيانات والمؤهلات والمواعيد منقولة
          من الموقع القديم للعيادة.
        </p>
      </footer>
    </div>
  );
}
