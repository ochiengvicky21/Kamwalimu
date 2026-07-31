import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Coffee, MapPin, Star, UtensilsCrossed, Users } from "lucide-react";

import { Section, SectionHeading } from "@/components/section";
import { Button } from "@/components/ui/button";
import { galleryImages, site } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Abila Kamwalimu Hotel | Restaurant in Homa Bay, Kenya" },
      {
        name: "description",
        content:
          "Freshly prepared Kenyan meals, nyama choma and Lake Victoria tilapia served daily in Homa Bay Town. Warm hospitality for families, travellers and professionals.",
      },
      { property: "og:title", content: "Abila Kamwalimu Hotel | Homa Bay" },
      {
        property: "og:description",
        content:
          "Great food, warm hospitality and a welcoming dining space in Homa Bay Town, Kenya.",
      },
    ],
  }),
  component: HomePage,
});

const highlights = [
  { icon: UtensilsCrossed, title: "Fresh meals", copy: "Prepared daily with quality ingredients." },
  { icon: Coffee, title: "Hot drinks", copy: "Tea, coffee and juices served day and night." },
  { icon: Users, title: "Friendly staff", copy: "Attentive service on every visit." },
  { icon: MapPin, title: "Convenient", copy: "Easily accessible in Homa Bay Town." },
];

const menuTeasers = [
  {
    title: "Fresh Fish",
    copy: "Freshly prepared Lake Victoria fish served with your preferred accompaniment.",
    image: "/images/menu/fish.webp",
  },
  {
    title: "Local Cuisine",
    copy: "Traditional Kenyan meals — matumbo, nyama choma, mtura — made with fresh ingredients.",
    image: "/images/menu/local.webp",
  },
  {
    title: "Drinks",
    copy: "Tea, coffee, juices and soft drinks served throughout the day and night.",
    image: "/images/menu/drinks.webp",
  },
];

function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img
          src="/images/hero/hero.webp"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 -z-10 size-full object-cover opacity-45"
        />
        <div className="absolute inset-0 -z-10 bg-[image:var(--gradient-ink)]" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
          <p className="inline-flex items-center gap-2 rounded-full border border-brass/40 px-3 py-1 text-xs font-medium text-brass">
            <Star aria-hidden="true" className="size-3.5 fill-current" />
            Rated {site.rating} on Google
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-balance sm:text-6xl">
            Great food. Warm hospitality. Right here in Homa Bay.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-foreground/75 sm:text-lg">
            Welcome to Abila Kamwalimu Hotel. Delicious meals prepared with care, friendly service
            and a welcoming atmosphere for families, travellers, professionals and friends.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild variant="ember" size="lg">
              <Link to="/menu">
                Explore menu
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outlineInk" size="lg">
              <Link to="/contact">Find us</Link>
            </Button>
          </div>

          <dl className="mt-16 grid gap-x-8 gap-y-6 border-t border-ink-foreground/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map(({ icon: Icon, title, copy }) => (
              <div key={title} className="flex gap-3">
                <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brass" />
                <div>
                  <dt className="text-sm font-semibold text-ink-foreground">{title}</dt>
                  <dd className="mt-1 text-sm text-ink-foreground/65">{copy}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Section className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <img
            src="/images/about/about.webp"
            alt="Dining area at Abila Kamwalimu Hotel"
            loading="lazy"
            className="aspect-4/3 w-full rounded-lg object-cover shadow-lift"
          />
          <img
            src="/images/about/dining.webp"
            alt="A table set for guests"
            loading="lazy"
            className="absolute -right-2 -bottom-8 hidden w-40 rounded-lg border-4 border-background object-cover shadow-lift sm:block sm:w-52"
          />
        </div>
        <div>
          <SectionHeading
            eyebrow="Welcome"
            title="A favourite dining spot in Homa Bay"
            description="Abila Kamwalimu Hotel offers guests freshly prepared meals, friendly customer service and a relaxing atmosphere where every visitor feels welcome. Breakfast, lunch, an afternoon refreshment or dinner — our goal is quality food and memorable hospitality."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              "Freshly prepared meals",
              "Comfortable dining area",
              "Family friendly environment",
              "Warm customer service",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-primary"
                />
                {item}
              </li>
            ))}
          </ul>
          <Button asChild variant="link" className="mt-6 px-0">
            <Link to="/about">
              Read our story
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Section>

      <div className="bg-secondary/60">
        <Section>
          <SectionHeading
            eyebrow="Our menu"
            title="Fresh meals prepared daily"
            description="A selection of delicious meals and refreshing drinks served in a welcoming environment."
          />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {menuTeasers.map((item) => (
              <li
                key={item.title}
                className="group overflow-hidden rounded-lg bg-card shadow-soft transition-shadow hover:shadow-lift"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="aspect-3/2 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="p-6">
                  <h3 className="text-xl">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.copy}</p>
                  <Button asChild variant="link" className="mt-3 px-0">
                    <Link to="/menu">View menu</Link>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Gallery" title="Inside Abila Kamwalimu" />
          <Button asChild variant="outline">
            <Link to="/gallery">View full gallery</Link>
          </Button>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {galleryImages.slice(0, 6).map((image) => (
            <li key={image.src}>
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="aspect-square w-full rounded-md object-cover"
              />
            </li>
          ))}
        </ul>
      </Section>

      <Section className="pt-0">
        <div className="grid overflow-hidden rounded-lg shadow-soft lg:grid-cols-2">
          <div className="bg-ink text-ink-foreground flex flex-col justify-center gap-5 p-10 sm:p-14">
            <p className="eyebrow">Location</p>
            <h2 className="text-3xl">Come enjoy great food today</h2>
            <p className="text-ink-foreground/70">
              Whether you're dining with family, friends or colleagues, we look forward to serving
              you in {site.town}.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="ember">
                <Link to="/contact">Contact us</Link>
              </Button>
              <Button asChild variant="outlineInk">
                <a href={site.mapLink} target="_blank" rel="noreferrer noopener">
                  Open in Maps
                </a>
              </Button>
            </div>
          </div>
          <iframe
            title="Map showing Abila Kamwalimu Hotel in Homa Bay Town"
            src={"https://maps.google.com/maps?q=Abila%20Kamwalimu%20Restaurant%20Salama%20Road%20Opposite%20Full%20Gospel%20Church%20Homa%20Bay%20Kenya&t=&z=17&ie=UTF8&iwloc=&output=embed"}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-72 w-full border-0 lg:h-full"
          />
        </div>
      </Section>
    </>
  );
}
