"use client";
// Masonry gallery: photos keep their own shape. Filter tabs + full-screen viewer (arrow keys, Esc).
import { useState, useEffect, useCallback } from "react";
import { imgSrcSet, imgFallback, imgSize } from "./Photo";

export default function Gallery({ items }) {
  const cats = ["All", ...Array.from(new Set(items.map((g) => g.cat).filter(Boolean)))];
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(null);
  const shown = cat === "All" ? items : items.filter((g) => g.cat === cat);
  const n = shown.length;
  const count = (c) => (c === "All" ? items.length : items.filter((g) => g.cat === c).length);

  const step = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n]);
  useEffect(() => {
    if (open === null) return;
    const k = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [open, step]);

  const cur = open !== null ? shown[open] : null;
  return (
    <div>
      <div className="mt-8 flex flex-wrap gap-x-7 gap-y-2 border-b border-line" role="tablist" aria-label="Gallery categories">
        {cats.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={"-mb-px border-b-4 pb-3 font-fd text-[17px] font-semibold transition " + (cat === c ? "border-sun text-navy" : "border-transparent text-mut hover:text-navy")}
          >
            {c} <span className="ml-0.5 text-sm font-normal text-mut">{count(c)}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
        {shown.map((g, i) => {
          const [w, h] = imgSize(g.src);
          return (
            <button
              key={g.src}
              onClick={() => setOpen(i)}
              aria-label={"Enlarge: " + g.alt}
              className="group relative mb-3 block w-full cursor-zoom-in break-inside-avoid overflow-hidden bg-mist text-left md:mb-4"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgFallback(g.src)}
                srcSet={imgSrcSet(g.src)}
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                width={w}
                height={h}
                alt={g.alt}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full transition duration-500 group-hover:scale-[1.04]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/85 to-transparent px-3 pb-2.5 pt-10 text-[13px] leading-snug text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                {g.alt}
              </span>
            </button>
          );
        })}
      </div>

      {cur && (
        <div className="fixed inset-0 z-50 flex flex-col bg-night/95" role="dialog" aria-modal="true" aria-label={cur.alt} onClick={() => setOpen(null)}>
          <div className="flex items-center justify-between px-5 py-4 text-white">
            <p className="text-sm text-white/75">
              <b className="font-semibold text-white">{open + 1}</b> of {n}
            </p>
            <button className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-2xl leading-none hover:bg-white/10" aria-label="Close" onClick={() => setOpen(null)}>×</button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgFallback(cur.src)} srcSet={imgSrcSet(cur.src)} sizes="100vw" alt={cur.alt} className="max-h-full max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
            <button className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-3xl leading-none text-white hover:bg-white/25 md:left-6" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
            <button className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-3xl leading-none text-white hover:bg-white/25 md:right-6" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
          </div>
          <p className="px-5 py-5 text-center text-[15px] text-white/80">{cur.alt}</p>
        </div>
      )}
    </div>
  );
}
