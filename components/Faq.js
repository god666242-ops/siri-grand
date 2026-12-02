export default function Faq({ items }) {
  return (
    <div className="grid gap-3">
      {items.map(([q, a]) => (
        <details key={q} className="group border-2 border-line bg-white open:border-navy">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-4 font-fd text-[18px] font-semibold leading-snug text-navy md:px-6 [&::-webkit-details-marker]:hidden">
            {q}
            <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mist text-xl leading-none text-navy transition group-open:rotate-45 group-open:bg-sun">+</span>
          </summary>
          <p className="max-w-[62ch] px-5 pb-5 text-mut md:px-6">{a}</p>
        </details>
      ))}
    </div>
  );
}
