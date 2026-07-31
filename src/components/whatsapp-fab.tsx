import { MessageCircle } from "lucide-react";

import { site, whatsappLink } from "@/data/site";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink(`Hello ${site.shortName}, I would like to make an enquiry.`)}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-leaf text-leaf-foreground shadow-lift transition-transform hover:scale-105 focus-visible:scale-105"
    >
      <MessageCircle aria-hidden="true" className="size-6" />
    </a>
  );
}
