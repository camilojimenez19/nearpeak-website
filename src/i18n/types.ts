export type Lang = 'en' | 'es';

export interface Plan {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  featured?: boolean;
}

export interface PlanGroup {
  id: string;
  label: string;
  note: string;
  plans: Plan[];
}

export interface Dictionary {
  meta: { title: string; description: string; locale: string };
  nav: { services: string; why: string; process: string; plans: string; work: string; faq: string; cta: string };
  hero: { eyebrow: string; titleStart: string; titleAccent: string; titleEnd: string; lead: string; primary: string; secondary: string; chips: string[] };
  marquee: string[];
  services: { eyebrow: string; title: string; lead: string; items: { title: string; text: string; icon: string }[] };
  why: { eyebrow: string; title: string; lead: string; stats: { value: string; label: string }[]; points: { title: string; text: string }[] };
  process: { eyebrow: string; title: string; steps: { title: string; text: string }[] };
  plans: { eyebrow: string; title: string; lead: string; from: string; recommended: string; cta: string; groups: PlanGroup[] };
  work: { eyebrow: string; title: string; caseTag: string; caseTitle: string; caseText: string; caseServices: string[]; nextTitle: string; nextText: string; nextCta: string };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  contact: { eyebrow: string; title: string; lead: string; name: string; business: string; service: string; servicePlaceholder: string; message: string; submit: string; book: string; bookText: string; whatsappIntro: string; or: string; emailLabel: string; whatsappLabel: string };
  footer: { tagline: string; rights: string; switchLabel: string };
  floatingWhatsapp: string;
}
