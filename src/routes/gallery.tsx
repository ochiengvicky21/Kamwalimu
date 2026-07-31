import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { PageHero, Section } from "@/components/section";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { galleryImages } from "@/data/site";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Photo Gallery | Abila Kamwalimu Hotel, Homa Bay" },
      {
        name: "description",
        content:
          "Photos of the dining space, meals and moments at Abila Kamwalimu Hotel in Homa Bay Town, Kenya.",
      },
      { property: "og:title", content: "Gallery | Abila Kamwalimu Hotel" },
      {
        property: "og:description",
        content: "A look inside our restaurant, our food and our guests.",
      },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const active = openIndex === null ? null : galleryImages[openIndex];

  return (
    <>
      <PageHero
        eyebrow="Photo gallery"
        title="Inside Abila Kamwalimu"
        description="Our dining space, our food and the moments our guests share with us."
        image="/images/gallery/banner.webp"
      />

      <Section>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                className="group block w-full cursor-pointer overflow-hidden rounded-lg shadow-soft"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="sr-only">Open larger image: {image.alt}</span>
              </button>
            </li>
          ))}
        </ul>
      </Section>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setOpenIndex(null)}>
        <DialogContent className="max-w-4xl border-0 bg-transparent p-0 shadow-none">
          {active ? (
            <>
              <DialogTitle className="sr-only">{active.alt}</DialogTitle>
              <img
                src={active.src}
                alt={active.alt}
                className="max-h-[80dvh] w-full rounded-lg object-contain"
              />
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
