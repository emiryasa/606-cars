'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const MAX = 4;

// shots: [{ src, view, alt }]
export default function Gallery({ shots }) {
  const last = shots.length - 1;
  const strip = useRef(null), dialog = useRef(null), stage = useRef(null), img = useRef(null);
  const [at, setAt] = useState(0); // şeritteki fotoğraf
  const [n, setN] = useState(0); // büyütülen fotoğraf
  const [scale, setScale] = useState(1);
  const v = useRef({ s: 1, x: 0, y: 0 }).current;
  const touch = useRef({ fingers: new Map(), start: null, moved: false }).current;

  // Şerit: kaydırma tarayıcının kendi kaydırması, düğmeler sadece konum verir
  const go = (i, behavior = matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth') => strip.current.scrollTo({ left: i * strip.current.clientWidth, behavior });

  // Büyük fotoğraf: tıkla, tekerlek, iki parmak veya düğmeyle yakınlaştır; sürükleyerek gez
  const draw = glide => {
    const st = stage.current, im = img.current;
    const room = (size, box) => Math.max(0, (size * v.s - box) / 2);
    const mx = room(im.offsetWidth, st.clientWidth), my = room(im.offsetHeight, st.clientHeight);
    v.x = Math.min(mx, Math.max(-mx, v.x));
    v.y = Math.min(my, Math.max(-my, v.y));
    st.classList.toggle('glide', !!glide);
    st.classList.toggle('in', v.s > 1);
    im.style.transform = `translate(${v.x}px,${v.y}px) scale(${v.s})`;
    setScale(v.s);
  };
  // px, py: yakınlaşırken yerinde kalacak nokta (ekran koordinatı)
  const zoom = (to, px = stage.current.clientWidth / 2, py = stage.current.clientHeight / 2, glide = true) => {
    to = Math.min(MAX, Math.max(1, to));
    const cx = px - stage.current.clientWidth / 2, cy = py - stage.current.clientHeight / 2;
    v.x = cx - (cx - v.x) * to / v.s;
    v.y = cy - (cy - v.y) * to / v.s;
    v.s = to;
    draw(glide);
  };
  const load = i => {
    setN(Math.min(last, Math.max(0, i)));
    v.s = 1; v.x = v.y = 0;
    draw();
  };

  // Her çizimde yenilenir ki dinleyiciler güncel n ve at değerini görsün
  useEffect(() => {
    const st = stage.current;
    const wheel = e => { e.preventDefault(); zoom(v.s * Math.exp(-e.deltaY * .002), e.clientX, e.clientY, false); };
    // pencereden dinle: düğme pasifleşince odak düşer, tuşlar dialog'a ulaşmaz
    const key = e => {
      if (!dialog.current.open) return;
      const act = { ArrowLeft: () => load(n - 1), ArrowRight: () => load(n + 1), '+': () => zoom(v.s * 1.6), '-': () => zoom(v.s / 1.6) }[e.key];
      if (act) { e.preventDefault(); act(); }
    };
    const resize = () => { draw(); go(at, 'instant'); };
    st.addEventListener('wheel', wheel, { passive: false });
    addEventListener('keydown', key);
    addEventListener('resize', resize);
    return () => { st.removeEventListener('wheel', wheel); removeEventListener('keydown', key); removeEventListener('resize', resize); };
  });

  const mid = () => { const [a, b] = touch.fingers.values(); return { d: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
  const down = e => {
    stage.current.setPointerCapture(e.pointerId);
    touch.fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (touch.fingers.size === 1) { touch.start = { x: e.clientX, y: e.clientY }; touch.moved = false; } else touch.moved = true;
  };
  const moveTo = e => {
    const f = touch.fingers.get(e.pointerId);
    if (!f) return;
    const before = touch.fingers.size === 2 && mid();
    const dx = e.clientX - f.x, dy = e.clientY - f.y;
    f.x = e.clientX; f.y = e.clientY;
    if (before) {
      const now = mid();
      v.x += now.x - before.x; v.y += now.y - before.y;
      zoom(v.s * now.d / (before.d || 1), now.x, now.y, false);
      touch.start = null;
    } else if (touch.start && !touch.moved && Math.hypot(f.x - touch.start.x, f.y - touch.start.y) < 8) {
      return;
    } else {
      touch.moved = true;
      if (v.s > 1) { v.x += dx; v.y += dy; draw(); }
    }
  };
  const up = e => {
    touch.fingers.delete(e.pointerId);
    if (touch.fingers.size) return;
    if (!touch.moved) zoom(v.s > 1 ? 1 : 2.5, e.clientX, e.clientY);
    else if (v.s === 1 && touch.start && Math.abs(e.clientX - touch.start.x) > 50) load(n + (e.clientX < touch.start.x ? 1 : -1));
  };

  return (
    <section aria-label="Fotoğraflar">
      <div className="slides">
        <ul id="strip" ref={strip} onScroll={e => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
          {shots.map((s, i) => <li key={s.src}><button aria-label={`${s.alt}, büyüt`} onClick={() => { load(i); dialog.current.showModal(); }}><Image src={s.src} alt="" width={1920} height={1280} sizes="(max-width:820px) 92vw, 60vw" loading={i ? 'lazy' : 'eager'} fetchPriority={i ? 'auto' : 'high'} /></button></li>)}
        </ul>
        <span id="count">{at + 1} / {shots.length}, {shots[at]?.view}</span>
        <button className="ghost" id="next" disabled={at === last} onClick={() => go(at + 1)}>Sonraki</button>
        <button className="ghost" id="prev" disabled={at === 0} onClick={() => go(at - 1)}>Önceki</button>
      </div>
      <div id="thumbs">
        {shots.map((s, i) => <button key={s.src} aria-current={i === at} onClick={() => go(i)}><Image src={s.src} alt="" width={1920} height={1280} sizes="220px" />{s.view}</button>)}
      </div>
      <dialog id="zoom" ref={dialog} aria-label="Büyük fotoğraf" onClose={() => go(n, 'instant')}>
        <button className="btn" id="shut" onClick={() => dialog.current.close()}>Kapat</button>
        {/* Yakınlaştırma için tam çözünürlük gerekir, o yüzden düz img */}
        <div id="stage" ref={stage} onPointerDown={down} onPointerMove={moveTo} onPointerUp={up} onPointerCancel={e => touch.fingers.delete(e.pointerId)}><img ref={img} src={shots[n].src} alt={shots[n].alt} loading="lazy" draggable={false} /></div>
        <div className="ctl">
          <button className="ghost" id="zprev" disabled={n === 0} onClick={() => load(n - 1)}>Önceki</button>
          <button className="ghost" id="out" disabled={scale <= 1} onClick={() => zoom(v.s / 1.6)}>Uzaklaştır</button>
          <span id="zcount" role="status">{n + 1} / {shots.length}, {shots[n].view}</span>
          <button className="ghost" id="in" disabled={scale >= MAX} onClick={() => zoom(v.s * 1.6)}>Yakınlaştır</button>
          <button className="ghost" id="znext" disabled={n === last} onClick={() => load(n + 1)}>Sonraki</button>
        </div>
      </dialog>
    </section>
  );
}

