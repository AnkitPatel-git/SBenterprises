import Image from "next/image";
import { CurrentNavLink } from "@/components/CurrentNavLink";
import { services } from "@/content/services";
import { nav, site } from "@/lib/site";

const footerLink =
  "inline-flex min-h-8 items-center text-sm hover:text-white aria-[current=page]:font-semibold aria-[current=page]:text-white aria-[current=page]:underline";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-silver">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-5 px-4 py-5 lg:grid-cols-[1.15fr_0.75fr_1.05fr_1.15fr] lg:gap-6">
        <div className="col-span-2 lg:col-span-1">
          <Image
            src={site.logoSrc}
            alt="SB Enterprises"
            width={site.logoWidth}
            height={site.logoHeight}
            className="h-10 w-auto"
          />
          <p className="mt-2 max-w-xs text-sm leading-6">{site.motto}</p>
        </div>
        <div>
          <h2 className="font-display text-sm tracking-wide text-gold">Pages</h2>
          <ul className="mt-1.5">
            {nav.map((item) => (
              <li key={item.href}>
                <CurrentNavLink href={item.href} className={footerLink}>
                  {item.label}
                </CurrentNavLink>
              </li>
            ))}
            <li>
              <a href={site.profilePdf} className={footerLink}>
                Company profile (PDF)
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm tracking-wide text-gold">Services</h2>
          <ul className="mt-1.5">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <CurrentNavLink href={`/services/${service.slug}/`} className={footerLink}>
                  {service.title}
                </CurrentNavLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-2 lg:col-span-1">
          <h2 className="font-display text-sm tracking-wide text-gold">Contact</h2>
          <address className="mt-1.5 not-italic text-sm leading-6">
            {site.addressLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p>
              <a href={site.phoneHref} className={footerLink}>
                {site.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className={footerLink}>
                {site.email}
              </a>
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-2.5 text-sm">
          © {new Date().getFullYear()} {site.name}. Complete transportation and logistics solutions.
        </p>
      </div>
    </footer>
  );
}
