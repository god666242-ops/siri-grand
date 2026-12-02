import Link from "next/link";
import { hotel as h } from "../site";
import Logo from "./Logo";

// Shared layout for the Terms & Conditions and Privacy Policy pages.
export default function LegalPage({ title, updated, intro, sections }) {
  return (
    <>
      <header className="border-b-4 border-sun bg-navy">
        <div className="mx-auto flex max-w-[960px] items-center justify-between px-6 py-4 md:px-8">
          <Link href="/" aria-label={h.full}>
            <Logo height={56} />
          </Link>
          <Link href="/" className="text-[15px] font-medium text-white/85 hover:text-white">
            ← Back to home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[960px] px-6 py-14 md:px-8 md:py-20">
        <h1 className="font-fd text-[clamp(36px,5vw,60px)] font-bold leading-[1.05] text-navy">{title}</h1>
        <p className="mt-3 text-sm text-mut">Last updated: {updated}</p>
        <p className="mt-6 max-w-[68ch] text-mut">{intro}</p>

        {sections.map((sec, i) => (
          <section key={sec.h} className="mt-12 border-t border-line pt-8">
            <h2 className="font-fd text-[26px] font-semibold text-navy">
              <span className="mr-3 text-sun">{i + 1}.</span>
              {sec.h}
            </h2>
            {sec.p?.map((t) => (
              <p key={t} className="mt-3 max-w-[68ch] text-mut">{t}</p>
            ))}
            {sec.ul && (
              <ul className="mt-3 max-w-[68ch] list-disc space-y-2 pl-6 text-mut marker:text-sun">
                {sec.ul.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="mt-14 border-l-8 border-sun bg-marble p-7">
          <h2 className="font-fd text-[26px] font-semibold text-navy">Contact us</h2>
          <p className="mt-2 text-mut">Questions about this page? Call or visit us.</p>
          <p className="mt-4 font-semibold text-ink">{h.full}</p>
          <p className="text-mut">{h.address}</p>
          {h.phones.length > 0 && (
            <p className="mt-2">
              {h.phones.map((p, i) => (
                <span key={p.tel}>
                  {i > 0 && " / "}
                  <a href={`tel:${p.tel}`} className="font-medium text-cobalt underline underline-offset-4">{p.show}</a>
                </span>
              ))}
            </p>
          )}
          {h.email && (
            <p className="mt-1">
              <a href={`mailto:${h.email}`} className="font-medium text-cobalt underline underline-offset-4">{h.email}</a>
            </p>
          )}
        </section>
      </main>

      <footer className="bg-night text-white/70">
        <div className="mx-auto flex max-w-[960px] flex-col items-start justify-between gap-3 px-6 py-8 text-[15px] sm:flex-row sm:items-center md:px-8">
          <small>© {new Date().getFullYear()} {h.full}</small>
          <nav aria-label="Legal" className="flex gap-6">
            <Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link>
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
          </nav>
        </div>
      </footer>
    </>
  );
}
