import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { PageHero, Section, SectionHeading } from "@/components/section";
import { Button } from "@/components/ui/button";
import { chefSpecials, menuCategories, menuItems, type MenuCategory } from "@/data/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu & Prices | Abila Kamwalimu Hotel, Homa Bay" },
      {
        name: "description",
        content:
          "Nyama choma, Lake Victoria tilapia, chicken, traditional Kenyan meals, fresh juices and snacks — see the full Abila Kamwalimu menu with prices.",
      },
      { property: "og:title", content: "Our Menu | Abila Kamwalimu Hotel" },
      {
        property: "og:description",
        content: "Freshly prepared meals made with quality ingredients, served in Homa Bay Town.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [active, setActive] = useState<MenuCategory | "all">("all");

  const visible = useMemo(
    () => (active === "all" ? menuItems : menuItems.filter((item) => item.category === active)),
    [active],
  );

  return (
    <>
      <PageHero
        eyebrow="Our menu"
        title="Quality meals, freshly prepared"
        description="Made with quality ingredients and served with exceptional hospitality, every day of the week."
        image="/images/menu/banner.webp"
      />

      <Section>
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex flex-wrap gap-2"
        >
          {menuCategories.map((category) => {
            const selected = active === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(category.id)}
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <li
              key={item.name}
              className="group flex flex-col overflow-hidden rounded-lg bg-card shadow-soft transition-shadow hover:shadow-lift"
            >
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="aspect-3/2 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-lg">{item.name}</h2>
                  <span className="shrink-0 text-sm font-semibold text-primary">{item.price}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <div className="bg-secondary/60">
        <Section>
          <SectionHeading
            eyebrow="Chef's recommendations"
            title="Signature plates and platters"
            align="center"
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {chefSpecials.map((item) => (
              <li key={item.name} className="overflow-hidden rounded-lg bg-card shadow-soft">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="aspect-3/2 w-full object-cover"
                />
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl">{item.name}</h3>
                    <span className="shrink-0 text-sm font-semibold text-primary">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <Section className="text-center">
        <SectionHeading
          align="center"
          eyebrow="Reserve"
          title="Reserve your table today"
          description="Experience unforgettable dining with family and friends."
        />
        <Button asChild variant="ember" size="lg" className="mt-8">
          <Link to="/contact">Book a table</Link>
        </Button>
      </Section>
    </>
  );
}
