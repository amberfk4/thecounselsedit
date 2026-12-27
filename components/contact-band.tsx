import { home, settings } from "@/lib/content";

export function ContactBand() {
  return (
    <section className="flex justify-center bg-taupe px-gutter py-[clamp(3.5rem,7vw,6rem)]">
      <a className="action action-large" href={`mailto:${settings.email}`}>
        {home.contactLabel}
      </a>
    </section>
  );
}
