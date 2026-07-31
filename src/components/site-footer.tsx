import { Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone, Star } from "lucide-react";

import { nav, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground mt-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/images/logo/logo.webp"
              alt=""
              width={44}
              height={44}
              loading="lazy"
              className="h-11 w-11 rounded-full object-cover"
            />
            <span className="font-[family-name:var(--font-display)] text-lg font-semibold">
              {site.shortName}
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-ink-foreground/70">
            A welcoming hotel in Homa Bay serving freshly prepared meals in a relaxed atmosphere.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-brass">
            <Star aria-hidden="true" className="size-4 fill-current" />
            Google rating {site.rating}
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="eyebrow">Quick links</h2>
          <ul className="mt-4 space-y-2.5">
            {nav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-ink-foreground/75 transition-colors hover:text-brass"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-ink-foreground/75">
            <li className="flex gap-2.5">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brass" />
              {site.town}
            </li>
            <li className="flex gap-2.5">
              <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brass" />
              <a className="hover:text-brass" href={site.phoneHref}>
                {site.phone}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brass" />
              <a className="break-all hover:text-brass" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brass" />
              {site.hours}
            </li>
          </ul>
        </div>

        <div>
          <h2 className="eyebrow">Follow us</h2>
          <ul className="mt-4 space-y-2.5">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-sm text-ink-foreground/75 transition-colors hover:text-brass"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-ink-foreground/55">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
