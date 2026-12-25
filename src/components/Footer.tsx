import Link from "next/link";
import { clinic, doctors } from "@/content/site";
import { telHref, waHref } from "@/lib/whatsapp";
import { LogoMark } from "./Logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/treatments/", label: "Treatments" },
  { href: "/doctors/", label: "Doctors" },
  { href: "/clinic/", label: "The Clinic" },
  { href: "/contact/", label: "Contact & booking" },
];

export function Footer() {
  return (
    <footer className="on-xray bg-xray pb-24 text-enamel md:pb-0">
      <div className="container-plate grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <LogoMark className="h-16 w-auto text-sealed" />
          <p className="mt-5 font-display text-h3 font-bold leading-none">EKADANTTALAYA</p>
          <p className="legend mt-2 text-xray-muted">{clinic.meaning} · Dental clinic, {clinic.city} ({clinic.cityAlt})</p>
          <p className="mt-6 max-w-xs text-xray-muted">{clinic.tagline}</p>
        </div>

        <div className="md:col-span-3">
          <h2 className="legend text-xray-muted">Visit</h2>
          {clinic.address ? (
            <address className="mt-3 not-italic">
              {clinic.address.lines.map((l) => <span key={l} className="block">{l}</span>)}
            </address>
          ) : (
            <p className="mt-3">{clinic.city}, {clinic.region}</p>
          )}
          <a href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block underline decoration-xray-muted underline-offset-4 hover:decoration-sealed">
            Directions on Google Maps
          </a>
          <h2 className="legend mt-8 text-xray-muted">Hours</h2>
          {clinic.hours ? (
            <dl className="mt-3 space-y-1">
              {clinic.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-6"><dt>{h.days}</dt><dd className="text-xray-muted">{h.time}</dd></div>
              ))}
            </dl>
          ) : (
            <p className="mt-3">Call or WhatsApp for today&apos;s timings.</p>
          )}
        </div>

        <div className="md:col-span-3">
          <h2 className="legend text-xray-muted">Contact</h2>
          <a href={telHref} className="mt-3 block font-display text-2xl font-semibold hover:text-sealed">{clinic.phoneDisplay}</a>
          <a href={waHref()} target="_blank" rel="noopener noreferrer" className="mt-1 block underline decoration-xray-muted underline-offset-4 hover:decoration-sealed">WhatsApp the clinic</a>
          <h2 className="legend mt-8 text-xray-muted">Doctors</h2>
          <ul className="mt-3 space-y-3">
            {Object.values(doctors).map((d) => (
              <li key={d.id}>
                <span className="block">{d.name}</span>
                <span className="legend text-xray-muted">{d.degrees} · {d.specialty} · KDC {d.kdc}</span>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="legend text-xray-muted">Pages</h2>
          <ul className="mt-3 space-y-2">
            {links.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-sealed">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-plate flex flex-col gap-2 border-t border-xray-2 py-6 text-sm text-xray-muted sm:flex-row sm:justify-between">
        <span>© {clinic.fullName}, {clinic.city}</span>
        <a href={clinic.reviewsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-enamel">Visited us? Leave a review on Google</a>
      </div>
    </footer>
  );
}
