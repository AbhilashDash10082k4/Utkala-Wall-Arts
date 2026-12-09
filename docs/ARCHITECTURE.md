# Application Architecture

## Decision
Build a modular monolith: one Next.js application for public website, owner CRM and catalogue/content admin. No microservices, Redis or separate backend until there is a demonstrated need.

## Stack
Next.js App Router, TypeScript, Tailwind CSS, PostgreSQL on Supabase, Drizzle ORM/migrations, Supabase Auth and Storage, Zod, Vercel. GSAP/ScrollTrigger and Framer Motion only where needed. React Three Fiber/Three.js belongs to the later optional 3D experience.

## Areas
- Public site: services, catalogue, portfolio, journal and enquiries.
- Owner CRM: leads, customers, enquiries, quotations, follow-ups and projects.
- Admin/CMS: services, products, projects, articles and media.
- Customer portal: later, if justified.

## Suggested source structure
`src/app/(site)`, `src/app/(auth)`, `src/app/crm`, `src/app/admin`, `src/app/api`; `src/components/ui`, `site`, `motion`, `forms`; `src/modules/leads`, `customers`, `enquiries`, `quotations`, `products`, `inventory`, `projects`, `content`; `src/db/schema` and migrations; `src/lib/auth`, `permissions`, `storage`, `validation`, `seo`.

## Backend boundaries
Route handlers/server actions handle transport, authentication, validation and response mapping. Domain services own business rules and transactions. Data access stays in module repositories/query functions. Never trust client-supplied owner IDs, roles, prices, stock totals or quotation totals. Derive totals and permissions server-side. Use transactions for lead conversion, quotation acceptance, inventory reservation and payment operations.

## Identity and storage
Initially one owner account; protect CRM/admin server-side. Keep minimal role primitives for future staff. Use RLS as defence in depth, not replacement for server checks. Approved portfolio/product media may be public. Customer uploads, floor plans, quotations and project documents belong in private storage with validated MIME/size and signed access.

## Background work and observability
MVP reminders can be due-date records on the dashboard. Add durable jobs only when scheduling/retries require them. Before public launch add structured logs, error monitoring and tested backup/restore. Never log secrets or sensitive customer content.
