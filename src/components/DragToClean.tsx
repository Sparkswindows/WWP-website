import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

/** A window pane: drag the gold squeegee to wipe off the grime.
 *  On first view it does one demo wipe (GSAP), then hands control to the visitor. */
export default function DragToClean({ label = 'Drag to clean' }: { label?: string }) {
  const [pos, setPos] = useState(100);
  const root = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) { setPos(50); return; }
    const state = { p: 100 };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      gsap.to(state, { p: 38, duration: 1.8, ease: 'power3.inOut', delay: 0.3,
        onUpdate: () => { if (!touched.current) setPos(state.p); } });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="dtc" ref={root}>
      <div className="dtc-scene" aria-hidden="true" />
      <div className="dtc-haze" style={{ clipPath: `inset(0 0 0 ${pos}%)` }} aria-hidden="true" />
      <div className="dtc-frame" aria-hidden="true" />
      <span className="dtc-lbl" style={{ left: 18 }}>Clean</span>
      <span className="dtc-lbl" style={{ right: 18 }}>Before</span>
      <div className="dtc-blade" style={{ left: `${pos}%` }} aria-hidden="true" />
      <input type="range" min={2} max={98} value={Math.round(pos)} aria-label={label}
        onChange={(e) => { touched.current = true; setPos(Number(e.target.value)); }} />
      <style>{`
        .dtc{position:relative;width:100%;aspect-ratio:5/4;max-height:520px;overflow:hidden;clip-path:var(--cut);border:1px solid var(--line);user-select:none;touch-action:pan-y}
        .dtc-scene{position:absolute;inset:0;background:linear-gradient(180deg,#5d9ff5 0%,#a7cdf9 52%,#e8f2ff 66%,#2f4a33 66.5%,#1c2b1f 100%)}
        .dtc-scene:before{content:'';position:absolute;width:15%;aspect-ratio:1;border-radius:50%;top:12%;right:18%;background:radial-gradient(circle,#fffbe6,#ffd86b 60%,transparent 70%)}
        .dtc-scene:after{content:'';position:absolute;left:0;right:0;bottom:34%;height:26%;background:#3f5a45;clip-path:polygon(0 70%,12% 35%,22% 55%,34% 18%,46% 50%,58% 25%,70% 52%,82% 20%,92% 45%,100% 30%,100% 100%,0 100%)}
        .dtc-haze{position:absolute;inset:0;backdrop-filter:blur(3px) sepia(.6) saturate(.55) brightness(.8);-webkit-backdrop-filter:blur(3px) sepia(.6) saturate(.55) brightness(.8);background:radial-gradient(circle at 22% 30%,rgba(120,98,60,.5) 0 6%,transparent 7%),radial-gradient(circle at 68% 62%,rgba(110,90,55,.45) 0 5%,transparent 6%),radial-gradient(circle at 42% 82%,rgba(130,110,70,.4) 0 4%,transparent 5%),repeating-linear-gradient(168deg,rgba(150,130,90,.2) 0 3px,transparent 3px 15px),rgba(160,145,110,.34)}
        .dtc-frame{position:absolute;inset:0;pointer-events:none;background:linear-gradient(#0a0a0a,#0a0a0a) 50% 0/10px 100% no-repeat,linear-gradient(#0a0a0a,#0a0a0a) 0 50%/100% 10px no-repeat;box-shadow:inset 0 0 0 12px #0a0a0a,inset 0 0 0 13px var(--gold-lo)}
        .dtc-blade{position:absolute;top:0;bottom:0;width:4px;margin-left:-2px;background:var(--gold);pointer-events:none}
        .dtc-blade:after{content:'⟷';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:50px;height:50px;display:grid;place-items:center;background:#0a0a0a;border:2px solid var(--gold);color:var(--gold-hi);font-size:20px;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px)}
        .dtc-lbl{position:absolute;top:24px;z-index:2;font:700 12px/1 var(--display);letter-spacing:3px;text-transform:uppercase;padding:7px 10px;background:rgba(10,10,10,.82);color:var(--silver-hi)}
        .dtc input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0;z-index:3}
      `}</style>
    </div>
  );
}
