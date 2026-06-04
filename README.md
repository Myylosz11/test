# 🥗 Strona dietetyka — Next.js 14

Kompletna strona internetowa dla dietetyka klinicznego z formularzem kontaktowym, lokalnym SEO, schema.org i strukturą CMS-ready.

## Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React Hook Form + Zod** (walidacja formularza)
- **Lucide React** (ikony)

## Szybki start

```bash
# 1. Zainstaluj zależności
npm install

# 2. Uruchom serwer deweloperski
npm run dev

# 3. Otwórz w przeglądarce
# http://localhost:3000
```

## Struktura projektu

```
dietitian-website/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Główny layout (Navbar, Footer)
│   ├── page.tsx                  # Strona główna
│   ├── oferta/page.tsx           # Podstrona Oferta
│   ├── cennik/page.tsx           # Podstrona Cennik
│   ├── o-mnie/page.tsx           # Podstrona O mnie
│   ├── metamorfozy/page.tsx      # Podstrona Opinie
│   ├── blog/                     # Blog
│   │   ├── page.tsx              # Lista artykułów
│   │   └── [slug]/page.tsx       # Pojedynczy artykuł
│   ├── kontakt/page.tsx          # Podstrona Kontakt
│   ├── polityka-prywatnosci/     # Polityka prywatności
│   ├── regulamin/                # Regulamin
│   └── api/contact/route.ts      # API formularz kontaktowy
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── MobileCta.tsx         # Sticky CTA na mobile
│   └── sections/                 # Sekcje strony głównej
│       ├── HeroSection.tsx
│       ├── ProblemsSection.tsx
│       ├── ServicesSection.tsx
│       ├── HowItWorksSection.tsx
│       ├── WhyUsSection.tsx
│       ├── TestimonialsSection.tsx
│       ├── PricingSection.tsx
│       ├── FaqSection.tsx
│       ├── ContactSection.tsx
│       └── CtaBanner.tsx
│
├── content/                      # Edytowalne treści
│   ├── site.ts                   # Dane firmy + treści ogólne
│   ├── services.ts               # Oferta usług
│   ├── pricing.ts                # Cennik i pakiety
│   ├── testimonials.ts           # Opinie klientów
│   ├── faq.ts                    # Pytania i odpowiedzi
│   └── blog.ts                   # Artykuły blogowe
│
├── lib/
│   ├── utils.ts                  # Pomocnicze funkcje
│   ├── schema.ts                 # Schema.org JSON-LD
│   └── metadata.ts               # Generowanie metadanych
│
└── public/
    └── images/                   # Zdjęcia i grafiki
```

## Konfiguracja przed uruchomieniem

Otwórz `content/site.ts` i uzupełnij wszystkie pola oznaczone `[WPISZ ...]`.

## Wdrożenie

Zobacz `docs/DEPLOYMENT.md`.
