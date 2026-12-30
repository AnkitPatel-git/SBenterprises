import Image from "next/image";
import Link from "next/link";
import { CurrentNavLink } from "@/components/CurrentNavLink";
import { MobileNav } from "@/components/MobileNav";
import { nav, site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-40 text-white">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={site.logoSrc}
            alt="SB Enterprises"
            width={site.logoWidth}
            height={site.logoHeight}
            className="h-16 w-auto md:h-[4.5rem]"
            priority
          />
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <CurrentNavLink
              key={item.href}
              href={item.href}
              className="inline-flex min-h-6 items-center text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:text-gold aria-[current=page]:text-gold"
            >
              {item.label}
            </CurrentNavLink>
          ))}
          <Link href="/contact/" className="btn-primary">
            Get a quote
          </Link>
        </nav>
        <MobileNav />
      </div>
    </header>
  );
}
