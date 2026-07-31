import { Link } from "@tanstack/react-router";
import { Menu, Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "bg-ink text-ink-foreground sticky top-0 z-50 border-b transition-shadow duration-300",
        scrolled
          ? "border-b-[color:color-mix(in_oklab,var(--brass)_30%,transparent)] shadow-lift"
          : "border-transparent",
      )}

    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
          <img
            src="/images/logo/logo.webp"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover"
          />
          <span className="leading-tight">
            <span className="block font-[family-name:var(--font-display)] text-lg font-semibold text-ink-foreground">
              Abila
            </span>
            <span className="eyebrow block text-[0.6rem]">Kamwalimu</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-sm px-3 py-2 text-sm font-medium text-ink-foreground/75 transition-colors hover:text-brass data-[status=active]:text-brass"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="brass" size="sm" className="hidden sm:inline-flex">
            <a href={site.phoneHref}>
              <Phone aria-hidden="true" />
              Call us
            </a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghostInk"
                size="icon"
                className="lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="px-4 pt-4 text-base">Menu</SheetTitle>
              <nav aria-label="Mobile" className="mt-2 flex flex-col px-2">
                {nav.map((item) => (
                  <SheetClose asChild key={item.to}>
                    <Link
                      to={item.to}
                      activeOptions={{ exact: item.to === "/" }}
                      className="rounded-md px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-accent data-[status=active]:text-primary"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-4 px-4">
                <Button asChild className="w-full">
                  <a href={site.phoneHref}>
                    <Phone aria-hidden="true" />
                    {site.phone}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
