import { createFileRoute, Link } from "@tanstack/react-router";
import { HandHeart, Leaf, Users } from "lucide-react";

import { PageHero, Section, SectionHeading } from "@/components/section";
import { Button } from "@/components/ui/button";
import { galleryImages } from "@/data/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Abila Kamwalimu Hotel, Homa Bay" },
      {
        name: "description",
        content:
          "The story behind Abila Kamwalimu Hotel — freshly prepared meals, genuine hospitality and a comfortable dining space in Homa Bay Town.",
      },
      { property: "og:title", content: "About Abila Kamwalimu Hotel" },
      {
        property: "og:description",
        content: "Serving great food with genuine hospitality in Homa Bay Town, Kenya.",
      },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Leaf, title: "Quality", copy: "Every meal is prepared with attention to freshness and taste." },
  { icon: HandHeart, title: "Hospitality", copy: "We make every guest feel welcome and appreciated." },
  { icon: Users, title: "Community", copy: "A place where families, friends and visitors enjoy good food together." },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="About Abila Kamwalimu"
        description="Discover the story behind one of Homa Bay's most welcoming dining destinations."
        image="/images/about/banner.webp"
      />

      <Section className="grid items-center gap-12 lg:grid-cols-2">
        <img
          src="/images/about/about-main.webp"
          alt="Guests being served at Abila Kamwalimu Hotel"
          loading="lazy"
          className="aspect-4/3 w-full rounded-lg object-cover shadow-lift"
        />
        <div>
          <SectionHeading
            eyebrow="Our story"
            title="Serving great food with genuine hospitality"
            description="Abila Kamwalimu Hotel has become a welcoming destination for people looking to enjoy delicious meals in a comfortable and friendly environment within Homa Bay Town. Our commitment is simple — serve freshly prepared food, offer warm customer service and create memorable dining experiences."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {["Fresh daily meals", "Friendly team", "Comfortable dining space", "Quality customer service"].map(
              (item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm">
                  <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ),
            )}
          </ul>
        </div>
      </Section>

      <div className="bg-secondary/60">
        <Section>
          <SectionHeading eyebrow="Our values" title="What we stand for" align="center" />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map(({ icon: Icon, title, copy }) => (
              <li key={title} className="rounded-lg bg-card p-8 shadow-soft">
                <Icon aria-hidden="true" className="size-6 text-primary" />
                <h3 className="mt-4 text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy}</p>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <Section className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Our hospitality"
            title="Every guest matters"
            description="At Abila Kamwalimu Hotel we believe great food deserves equally great service. Our team is dedicated to making every visit enjoyable from the moment you arrive."
          />
          <dl className="mt-8 space-y-6">
            {[
              ["Friendly service", "We greet every customer warmly and provide attentive, respectful service."],
              ["Fresh ingredients", "Meals prepared using quality ingredients for great taste and consistency."],
              ["Customer satisfaction", "Your dining experience is our highest priority."],
            ].map(([title, copy]) => (
              <div key={title} className="border-l-2 border-brass pl-5">
                <dt className="font-semibold">{title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{copy}</dd>
              </div>
            ))}
          </dl>
        </div>
        <img
          src="/images/about/team.webp"
          alt="The Abila Kamwalimu team at work"
          loading="lazy"
          className="aspect-4/3 w-full rounded-lg object-cover shadow-lift"
        />
      </Section>

      <Section className="pt-0">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Photo gallery" title="Moments worth sharing" />
          <Button asChild variant="outline">
            <Link to="/gallery">View full gallery</Link>
          </Button>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {galleryImages.slice(0, 3).map((image) => (
            <li key={image.src}>
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="aspect-4/3 w-full rounded-md object-cover"
              />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
