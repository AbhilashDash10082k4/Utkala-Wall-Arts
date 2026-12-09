# Utkala Wall Arts

Next.js website prototype for Utkala Wall Arts, Bhubaneswar.

## Stack
Next.js 15, React 19, TypeScript, Tailwind CSS, GSAP ScrollTrigger and Lenis.

## Run locally
1. Run npm install.
2. Copy .env.example to .env.local.
3. Set NEXT_PUBLIC_WHATSAPP_NUMBER to the business WhatsApp number in international digits-only format.
4. Run npm run dev.

## WhatsApp enquiry hand-off
The form composes a structured message and opens https://wa.me/NUMBER?text=... . The visitor must review and press Send in WhatsApp. It does not silently send messages. Configure NEXT_PUBLIC_WHATSAPP_NUMBER before testing.

For automatic delivery without the visitor pressing Send, implement WhatsApp Business Platform / Cloud API with a verified business setup, access token, phone-number ID, backend endpoint/webhook, explicit user consent and applicable template/24-hour-window rules. Never expose the API token in browser code.

## Prototype boundaries
- Images and editorial copy are mock inspiration, not verified Utkala projects.
- CRM is a UI prototype with sample records; it has no authentication or persistence. Do not expose it publicly with real customer information.
- Contact form opens WhatsApp; no lead is stored server-side.
- Room photos / floor plans must be attached by the visitor in WhatsApp after the chat opens. Private upload storage is not configured.
- Verified phone, address, social links, authors and real project content remain unconfigured.

## Checks
Run npm run typecheck and npm run build before deployment.
