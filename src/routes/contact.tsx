import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { FormEvent } from "react";
import { toast } from "sonner";

import { PageHero, Section, SectionHeading } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site, whatsappLink } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Location | Abila Kamwalimu Hotel, Homa Bay" },
      {
        name: "description",
        content:
          "Visit, call or message Abila Kamwalimu Hotel in Homa Bay Town. Open daily 24 hours. Phone +254 729 288 984.",
      },
      { property: "og:title", content: "Contact Abila Kamwalimu Hotel" },
      {
        property: "og:description",
        content: "Find us in Homa Bay Town, Kenya — open daily, 24 hours.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: string) => String(form.get(key) ?? "").trim();

    const name = value("name");
    const message = value("message");
    if (!name || !message) {
      toast.error("Please add your name and a message.");
      return;
    }

    const body = [
      "*WEBSITE ENQUIRY*",
      `Name: ${name}`,
      `Phone: ${value("phone") || "-"}`,
      `Email: ${value("email") || "-"}`,
      "",
      message,
    ].join("\n");

    window.open(whatsappLink(body), "_blank", "noopener,noreferrer");
    toast.success("Message ready to send", {
      description: "We've opened WhatsApp with your enquiry.",
    });
  }

  const details = [
    { icon: MapPin, label: "Location", value: site.town },
    { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Clock, label: "Opening hours", value: site.hours },
  ];

  return (
    <>
      <PageHero
        eyebrow="We're here to help"
        title="Contact Abila Kamwalimu"
        description="We'd love to hear from you. Visit us, call us or send us a message."
        image="/images/contact/banner.webp"
      />

      <Section className="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Get in touch" title="Contact information" />
          <dl className="mt-8 space-y-6">
            {details.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex gap-4">
                <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                <div>
                  <dt className="text-sm font-semibold">{label}</dt>
                  <dd className="mt-0.5 text-sm text-muted-foreground">
                    {href ? (
                      <a className="hover:text-primary" href={href}>
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>

          <Button asChild variant="leaf" size="lg" className="mt-10">
            <a
              href={whatsappLink(`Hello ${site.shortName}, I have an enquiry.`)}
              target="_blank"
              rel="noreferrer noopener"
            >
              <MessageCircle aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </Button>
        </div>

        <div className="rounded-lg bg-card p-7 shadow-lift sm:p-10">
          <h2 className="text-2xl">Send a message</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Complete the form and we'll get back to you. Your details go directly to our WhatsApp —
            nothing is stored on this website.
          </p>
          <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
            <div className="grid gap-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" name="name" autoComplete="name" required />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" name="phone" type="tel" autoComplete="tel" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" autoComplete="email" />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" rows={5} required />
            </div>
            <Button type="submit" variant="ember" size="lg" className="justify-self-start">
              Send message
            </Button>
          </form>
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeading eyebrow="Find us" title="Visit our restaurant" />
        <div className="mt-8 overflow-hidden rounded-lg shadow-soft">
          <iframe
            title="Map showing Abila Kamwalimu Hotel in Homa Bay Town"
            src={site.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-96 w-full border-0"
          />
        </div>
      </Section>
    </>
  );
}
