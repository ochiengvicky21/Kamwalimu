import { createFileRoute } from "@tanstack/react-router";
import { Cake, Handshake, MapPin, Monitor, PenLine, PresentationIcon, Sparkles, UtensilsCrossed, Wifi, Users } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { PageHero, Section, SectionHeading } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  conferenceFacilities,
  conferenceHalls,
  eventTypes,
  site,
  whatsappLink,
} from "@/data/site";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events & Conference Facilities | Abila Kamwalimu Hotel" },
      {
        name: "description",
        content:
          "Birthdays, family gatherings, business lunches and conference facilities with projector, whiteboard and Wi-Fi in Homa Bay Town. Request a quotation.",
      },
      { property: "og:title", content: "Events & Conferences | Abila Kamwalimu Hotel" },
      {
        property: "og:description",
        content: "A welcoming venue for celebrations, meetings, workshops and corporate events.",
      },
    ],
  }),
  component: EventsPage,
});

const occasions = [
  { icon: Cake, title: "Birthday parties", copy: "Celebrate your special day with friends and family." },
  { icon: Users, title: "Family gatherings", copy: "Enjoy quality meals together in a relaxed atmosphere." },
  { icon: Handshake, title: "Business meetings", copy: "Ideal for informal business lunches and discussions." },
  { icon: Sparkles, title: "Special occasions", copy: "Create memorable moments with great food." },
];

const facilityDetails = [
  { icon: PresentationIcon, title: "Projector", copy: "High-quality projector for presentations and training." },
  { icon: Monitor, title: "Whiteboard", copy: "Large whiteboard with markers for brainstorming and teaching." },
  { icon: PenLine, title: "Stationery", copy: "Writing pads, pens and flip charts available on request." },
  { icon: Wifi, title: "Wi-Fi", copy: "Reliable internet for meetings and virtual presentations." },
];

const whyUs = [
  { icon: UtensilsCrossed, title: "Freshly prepared meals", copy: "Delicious food prepared daily for every guest." },
  { icon: Handshake, title: "Friendly hospitality", copy: "Professional, welcoming service throughout your visit." },
  { icon: MapPin, title: "Convenient location", copy: "Easily accessible within Homa Bay Town." },
];

function EventsPage() {
  const [facilities, setFacilities] = useState<string[]>([]);

  function toggleFacility(name: string, checked: boolean) {
    setFacilities((prev) => (checked ? [...prev, name] : prev.filter((item) => item !== name)));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: string) => String(form.get(key) ?? "").trim();

    const name = value("name");
    const phone = value("phone");
    if (!name || !phone) {
      toast.error("Please add your name and phone number.");
      return;
    }

    const reference = `AKH-${new Date().getFullYear()}${Math.floor(Math.random() * 9000 + 1000)}`;
    const message = [
      "*NEW CONFERENCE BOOKING REQUEST*",
      `Booking reference: ${reference}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Organization: ${value("organization") || "-"}`,
      `Conference date: ${value("date") || "-"}`,
      `Expected participants: ${value("guests") || "-"}`,
      `Hall required: ${value("facility") || "-"}`,
      `Facilities: ${facilities.length ? facilities.join(", ") : "-"}`,
      `Additional requirements: ${value("notes") || "-"}`,
      "",
      "Kindly send me a quotation and availability. Thank you.",
    ].join("\n");

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    toast.success(`Request ready — reference ${reference}`, {
      description: "We've opened WhatsApp so you can send your booking details.",
    });
  }

  return (
    <>
      <PageHero
        eyebrow="Special moments"
        title="Celebrate with Abila Kamwalimu"
        description="A welcoming venue for birthdays, family gatherings, business lunches and other memorable occasions."
        image="/images/events/event-space.webp"
      />

      <Section>
        <SectionHeading
          eyebrow="Our events"
          title="Perfect for every occasion"
          description="Whether you're planning a casual gathering or a special celebration, we provide a comfortable dining environment with delicious food and friendly service."
          align="center"
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {occasions.map(({ icon: Icon, title, copy }) => (
            <li key={title} className="rounded-lg bg-card p-7 shadow-soft">
              <Icon aria-hidden="true" className="size-6 text-primary" />
              <h3 className="mt-4 text-lg">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy}</p>
            </li>
          ))}
        </ul>
      </Section>

      <div className="bg-secondary/60">
        <Section>
          <SectionHeading eyebrow="Event options" title="Host your next gathering" />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {eventTypes.map((item) => (
              <li key={item.title} className="overflow-hidden rounded-lg bg-card shadow-soft">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="aspect-3/2 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <Section>
        <SectionHeading
          eyebrow="Business & meetings"
          title="Conference facilities"
          description="Host productive meetings, workshops, seminars, trainings and corporate events in our comfortable conference facilities."
        />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {facilityDetails.map(({ icon: Icon, title, copy }) => (
            <li key={title} className="border-l-2 border-brass pl-5">
              <Icon aria-hidden="true" className="size-5 text-primary" />
              <h3 className="mt-3 text-base font-semibold">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{copy}</p>
            </li>
          ))}
        </ul>

        <div id="book" className="mt-14 rounded-lg bg-card p-7 shadow-lift sm:p-10">
          <h3 className="text-2xl">Conference booking</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Tell us what you need and we'll prepare a quotation. Your details are sent straight to
            our WhatsApp — nothing is stored on this website.
          </p>

          <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
            <div className="grid gap-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" name="name" autoComplete="name" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Phone number</Label>
              <Input id="phone" name="phone" type="tel" autoComplete="tel" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="organization">Organization</Label>
              <Input id="organization" name="organization" autoComplete="organization" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="date">Conference date</Label>
              <Input id="date" name="date" type="date" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="guests">Expected participants</Label>
              <Input id="guests" name="guests" type="number" min={1} inputMode="numeric" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="facility">Conference hall size</Label>
              <select
                id="facility"
                name="facility"
                defaultValue={conferenceHalls[0]}
                className="h-10 rounded-md border border-input bg-background px-3 text-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
              >
                {conferenceHalls.map((hall) => (
                  <option key={hall} value={hall}>
                    {hall}
                  </option>
                ))}
              </select>
            </div>

            <fieldset className="sm:col-span-2">
              <legend className="text-sm font-medium">Facilities required</legend>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
                {conferenceFacilities.map((facility) => (
                  <div key={facility} className="flex items-center gap-2">
                    <Checkbox
                      id={`facility-${facility}`}
                      checked={facilities.includes(facility)}
                      onCheckedChange={(checked) => toggleFacility(facility, checked === true)}
                    />
                    <Label htmlFor={`facility-${facility}`} className="font-normal">
                      {facility}
                    </Label>
                  </div>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-2 sm:col-span-2">
              <Label htmlFor="notes">Additional requirements</Label>
              <Textarea id="notes" name="notes" rows={4} />
            </div>

            <div className="sm:col-span-2">
              <Button type="submit" variant="ember" size="lg">
                Request quotation
              </Button>
            </div>
          </form>
        </div>
      </Section>

      <div className="bg-secondary/60">
        <Section>
          <SectionHeading eyebrow="Why choose us" title="Make every occasion memorable" align="center" />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {whyUs.map(({ icon: Icon, title, copy }) => (
              <li key={title} className="rounded-lg bg-card p-8 shadow-soft">
                <Icon aria-hidden="true" className="size-6 text-primary" />
                <h3 className="mt-4 text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <Button asChild variant="ember" size="lg">
              <a href={site.phoneHref}>Call {site.phone}</a>
            </Button>
          </div>
        </Section>
      </div>
    </>
  );
}
