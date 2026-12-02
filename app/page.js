import { hotel as h, site as s } from "../site";
import Widget from "../components/Widget";
import Photo, { imgSrcSet, imgFallback } from "../components/Photo";
import Faq from "../components/Faq";
import Gallery from "../components/Gallery";
import Logo from "../components/Logo";

const phone = h.phones[0];
const nav = [
  ["Rooms", "rooms"],
  ["Amenities", "amenities"],
  ["Gallery", "gallery"],
  ...(s.nearby.length ? [["Nearby", "nearby"]] : []),
  ["FAQ", "faq"],
  ["Contact", "contact"],
];

const WRAP = "mx-auto max-w-[1240px] px-6 md:px-10";
const SECTION = "py-20 md:py-28";
const H2 = "font-fd text-[clamp(32px,4.4vw,56px)] font-bold leading-[1.04] tracking-[-0.025em]";
const BTN = "inline-flex items-center justify-center border-2 px-5 py-2.5 font-fd text-[16px] font-semibold transition";

// "400 m" -> 0.4, "~3 km" -> 3 (used to draw the distance bars)
const km = (d) => {
  const n = parseFloat(d.replace(/[^0-9.]/g, ""));
  return /km/.test(d) ? n : n / 1000;
};

export default function Page() {
  const hero = s.heroImg || "hotel-night";
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
        <div className={`${WRAP} flex items-center justify-between gap-6 py-3`}>
          <a href="#top" aria-label={h.full}>
            <Logo height={52} />
          </a>
          <nav aria-label="Primary" className="hidden gap-7 font-fd text-[16px] font-medium text-ink lg:flex">
            {nav.map(([t, id]) => (
              <a key={id} href={"#" + id} className="border-b-2 border-transparent py-1 hover:border-sun">{t}</a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            {phone && (
              <a href={`tel:${phone.tel}`} className="hidden font-fd font-semibold text-navy xl:block">{phone.show}</a>
            )}
          </div>
        </div>
        <nav aria-label="Primary mobile" className="flex gap-6 overflow-x-auto whitespace-nowrap border-t border-line px-6 py-2 font-fd text-[15px] font-medium text-ink lg:hidden">
          {nav.map(([t, id]) => (
            <a key={id} href={"#" + id} className="py-1">{t}</a>
          ))}
        </nav>
      </header>

      <main id="top">
        {/* Hero: blue panel with the booking card, tall night photo of the building on the right */}
        <section className="grid bg-navy text-white lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-16 md:px-10 md:py-20 lg:col-span-7 lg:pl-[max(2.5rem,calc((100vw-1240px)/2+2.5rem))] lg:pr-24">
            <p className="font-fd text-lg font-medium text-sun">{h.locality}, {h.city}</p>
            <h1 className="mt-4 max-w-[9ch] text-[clamp(52px,8vw,112px)] font-bold leading-[0.92] tracking-[-0.035em]">{h.full}</h1>
            <p className="mt-7 max-w-[46ch] text-[19px] text-white/80">{s.lead}</p>

            <div className="mt-10 max-w-[560px] border-l-8 border-sun bg-white p-5 text-ink md:p-6">
              <b className="block font-fd text-[22px] font-semibold text-navy">Book direct with the hotel</b>
              <span className="text-[15px] text-mut">Live rates for the Single, Standard and Suite rooms.</span>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Widget />
                {phone && (
                  <a href={`tel:${phone.tel}`} className={`${BTN} border-navy text-navy hover:bg-navy hover:text-white`}>Call {phone.show}</a>
                )}
              </div>
            </div>
          </div>

          <div className="relative min-h-[420px] overflow-hidden lg:col-span-5 lg:min-h-[720px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imgFallback(hero)}
              srcSet={imgSrcSet(hero)}
              sizes="(min-width: 1024px) 42vw, 100vw"
              alt={`${h.full} building lit up at night`}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover motion-safe:animate-rise"
              style={{ objectPosition: "50% 40%" }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/60 via-transparent to-transparent lg:from-navy/40" />
          </div>
        </section>

        {/* Amenities: one bright band */}
        <section id="amenities" aria-label="Amenities" className="bg-sun text-navy">
          <ul className={`${WRAP} grid grid-cols-2 lg:grid-cols-4`}>
            {s.amenities.map(([t, d], i) => (
              <li key={t} className={"border-navy/25 px-1 py-7 md:px-6 md:py-9 " + (i % 2 ? "border-l pl-5 " : "") + (i > 1 ? "border-t lg:border-t-0 " : "") + (i > 0 ? "lg:border-l lg:pl-8" : "lg:pl-0")}>
                <b className="block font-fd text-[22px] font-bold leading-tight md:text-[26px]">{t}</b>
                <span className="mt-1 block text-[15px] leading-snug text-navy/80">{d}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* About */}
        <section className={`${WRAP} ${SECTION} grid items-center gap-14 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:col-span-6">
            <h2 className={`${H2} text-navy`}>{s.headline}</h2>
            <p className="mt-7 max-w-[54ch] text-[19px] text-mut">{s.intro}</p>
            <dl className="mt-10 grid max-w-[560px] gap-y-5 border-l-4 border-cobalt pl-6">
              <div>
                <dt className="font-fd text-sm font-semibold text-cobalt">Address</dt>
                <dd className="text-[16px] leading-snug">{h.address}</dd>
              </div>
              {phone && (
                <div>
                  <dt className="font-fd text-sm font-semibold text-cobalt">Phone</dt>
                  <dd><a href={`tel:${phone.tel}`} className="font-medium hover:underline">{phone.show}</a></dd>
                </div>
              )}
              {h.email && (
                <div>
                  <dt className="font-fd text-sm font-semibold text-cobalt">Email</dt>
                  <dd><a href={`mailto:${h.email}`} className="font-medium hover:underline">{h.email}</a></dd>
                </div>
              )}
            </dl>
          </div>
          <div className="relative pb-16 lg:col-span-6">
            <Photo src="reception" alt="Marble reception desk at Hotel Siri Grand" sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[3/2] w-full" />
            <Photo src="sitting-area" alt="Guest sitting area with chairs and a marble-top table" sizes="(min-width: 1024px) 28vw, 60vw" className="absolute bottom-0 left-0 aspect-[3/2] w-[58%] border-8 border-white md:-left-[6%]" />
          </div>
        </section>

        {/* Rooms: photo with an overlapping detail card */}
        <section className={`bg-marble ${SECTION}`} id="rooms">
          <div className={WRAP}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 className={`${H2} max-w-[18ch] text-navy`}>Three room types, all air-conditioned</h2>
                <p className="mt-5 max-w-[50ch] text-mut">See live rates and availability for each in the booking window.</p>
              </div>
              <Widget label="Check rates and book" />
            </div>

            <div className="mt-16 grid gap-20 md:gap-28">
              {s.rooms.map((r, i) => (
                <article key={r.name} className="relative grid items-end md:grid-cols-12">
                  <Photo
                    src={r.img}
                    alt={r.name}
                    pos={r.pos}
                    sizes="(min-width: 768px) 66vw, 100vw"
                    className={`aspect-[3/2] w-full md:col-span-8 md:row-start-1 ${i % 2 ? "md:col-start-5" : "md:col-start-1"}`}
                  />
                  <div
                    className={`relative z-10 mx-4 -mt-10 border-2 border-navy bg-white p-6 shadow-[8px_8px_0_#f2a516] md:row-start-1 md:col-span-5 md:mx-0 md:-mb-10 md:mt-0 md:p-8 ${i % 2 ? "md:col-start-1 md:-mr-12" : "md:col-start-8 md:-ml-12"}`}
                  >
                    <h3 className="font-fd text-[clamp(26px,2.8vw,36px)] font-bold leading-tight text-navy">{r.name}</h3>
                    <p className="mt-1 font-fd font-semibold text-cobalt">{r.bed}</p>
                    <p className="mt-4 text-[16px] text-mut">{r.desc}</p>
                    <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-[15px]">
                      {r.perks.map((p) => (
                        <li key={p} className="flex items-start gap-2">
                          <span aria-hidden="true" className="mt-[9px] h-2 w-2 shrink-0 bg-sun" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    {r.more?.length > 0 && (
                      <div className="mt-6 grid grid-cols-2 gap-2">
                        {r.more.map(([src, alt]) => (
                          <Photo key={src} src={src} alt={alt} sizes="(min-width: 768px) 14vw, 40vw" className="aspect-[4/3] w-full" />
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className={`${WRAP} ${SECTION}`} id="gallery">
          <h2 className={`${H2} text-navy`}>A look inside</h2>
          <p className="mt-5 max-w-[50ch] text-mut">Rooms, bathrooms and the building. Tap any photo to enlarge it.</p>
          <Gallery items={s.gallery} />
        </section>

        {/* Nearby: distance bars */}
        {s.nearby.length > 0 && (
          <section className={`bg-navy text-white ${SECTION}`} id="nearby">
            <div className={WRAP}>
              <h2 className={`${H2} max-w-[16ch]`}>Close to shopping, the river and the station</h2>
              <p className="mt-5 max-w-[52ch] text-white/70">Approximate distances from {h.full}, {h.locality}.</p>
              <div className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-10">
                {s.nearby.map((g) => {
                  const max = Math.max(...g.items.map(([, d]) => km(d)));
                  return (
                    <div key={g.title}>
                      <h3 className="border-b-4 border-sun pb-3 font-fd text-[24px] font-semibold">{g.title}</h3>
                      <ul>
                        {g.items.map(([place, dist]) => (
                          <li key={place} className="border-b border-white/15 py-3.5">
                            <div className="flex items-baseline justify-between gap-4">
                              <span className="text-[16px]">{place}</span>
                              <b className="whitespace-nowrap font-fd text-[18px] font-semibold text-sun">{dist}</b>
                            </div>
                            <div className="mt-2 h-1 bg-white/15" aria-hidden="true">
                              <div className="h-full bg-sun" style={{ width: `${Math.max(4, Math.round((km(dist) / max) * 100))}%` }} />
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className={`${WRAP} ${SECTION} grid gap-12 lg:grid-cols-12 lg:gap-16`} id="faq">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className={`${H2} text-navy`}>Questions guests ask</h2>
              {phone && (
                <p className="mt-6 text-mut">
                  Something else? Call us on <a href={`tel:${phone.tel}`} className="whitespace-nowrap font-semibold text-cobalt underline underline-offset-4">{phone.show}</a>.
                </p>
              )}
            </div>
          </div>
          <div className="lg:col-span-8">
            <Faq items={s.faq} />
          </div>
        </section>

        {/* Contact: map with a floating address card */}
        <section id="contact" className="bg-marble pb-16 md:pb-0">
          <div className="relative">
            <div className="h-[380px] bg-mist md:h-[560px] [&_iframe]:block [&_iframe]:h-full [&_iframe]:w-full [&_iframe]:border-0">
              <iframe
                title={`Map of ${h.full}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                src={h.mapEmbed || `https://www.google.com/maps?q=${encodeURIComponent(h.mapQuery)}&output=embed`}
              />
            </div>
            <div className="pointer-events-none relative mx-4 -mt-16 md:absolute md:inset-0 md:m-0 md:flex md:items-center">
              <div className="mx-auto w-full md:max-w-[1240px] md:px-10">
                <div className="pointer-events-auto border-t-8 border-sun bg-white p-7 md:max-w-[400px] md:p-9">
                  <h2 className="font-fd text-[32px] font-bold leading-tight text-navy">Find us</h2>
                  <p className="mt-4 font-semibold text-ink">{h.full}</p>
                  <p className="text-mut">{h.address}</p>
                  <div className="mt-6 grid gap-2.5">
                    {h.phones.map((p) => (
                      <a key={p.tel} href={`tel:${p.tel}`} className={`${BTN} border-navy bg-navy text-white hover:border-cobalt hover:bg-cobalt`}>Call {p.show}</a>
                    ))}
                    {h.email && <a href={`mailto:${h.email}`} className={`${BTN} border-line text-navy hover:border-navy`}>{h.email}</a>}
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.mapQuery)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${BTN} border-line text-navy hover:border-navy`}
                    >
                      Get directions
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Closing booking band */}
        <section className="bg-cobalt text-white">
          <div className={`${WRAP} flex flex-col items-start justify-between gap-10 py-16 md:flex-row md:items-center md:py-20`}>
            <div>
              <p className="font-fd text-xl font-medium text-white/90">{s.tagline}</p>
              <h2 className={`${H2} mt-3 max-w-[14ch]`}>Your room is waiting</h2>
              <p className="mt-4 max-w-[40ch] text-white/80">Choose your dates and book your stay at {h.name}.</p>
            </div>
            <div className="border-b-8 border-sun bg-white p-6">
              <Widget />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-night pb-24 text-white/70 md:pb-0">
        <div className={`${WRAP} grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]`}>
          <div>
            <Logo height={96} />
            <p className="mt-5 max-w-[34ch] text-[15px]">{h.address}</p>
          </div>
          <nav aria-label="Footer" className="grid content-start gap-2 text-[15px]">
            <b className="mb-1 font-fd text-white">Explore</b>
            {nav.map(([t, id]) => (
              <a key={id} href={"#" + id} className="hover:text-white">{t}</a>
            ))}
          </nav>
          <div className="grid content-start gap-2 text-[15px]">
            <b className="mb-1 font-fd text-white">Contact</b>
            {phone && <a href={`tel:${phone.tel}`} className="hover:text-white">{phone.show}</a>}
            {h.email && <a href={`mailto:${h.email}`} className="break-all hover:text-white">{h.email}</a>}
            <a href="/terms" className="mt-3 hover:text-white">Terms &amp; Conditions</a>
            <a href="/privacy-policy" className="hover:text-white">Privacy Policy</a>
          </div>
        </div>
        <div className="border-t border-white/10">
          <small className={`${WRAP} block py-5 text-[14px]`}>© {new Date().getFullYear()} {h.full}. All rights reserved.</small>
        </div>
      </footer>

      {/* Mobile booking bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t-4 border-sun bg-white px-4 py-2.5 md:hidden">
        {phone ? (
          <a href={`tel:${phone.tel}`} className="font-fd text-[15px] font-semibold leading-tight text-navy">
            <span className="block text-xs font-normal text-mut">Call the hotel</span>
            {phone.show}
          </a>
        ) : <span />}
        <Widget label="Book now" />
      </div>
    </>
  );
}
