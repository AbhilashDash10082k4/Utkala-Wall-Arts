# Database Plan

Schema is incremental; this is a logical model, not a requirement to create every table in the first migration.

## Identity
`users` (Supabase auth user ID, display name, active state); minimal roles/permissions for owner initially.

## CRM
`leads` (contact, source, B2C/B2B type, status, owner, next follow-up); `customers`; `organizations`; `contacts`; `follow_ups`; `activity_logs`.

## Enquiries
`enquiries` (customer/lead, request type, location, budget range, timeline, message, status); `enquiry_items`; `enquiry_files` (private storage references).

## Catalogue
`products` (title, slug, category, description, fulfilment type, active flag); `product_variants` (SKU, material, dimensions, finish); `product_media`; `categories`; `services`.

## Inventory
`inventory_levels` (variant, on-hand, reserved); `stock_movements` (receipt, reservation, release, adjustment, fulfilment, delta, reason, actor and reference); `made_to_order_jobs` (approved specification, target date, status, notes). Available = on-hand - reserved. Every stock change must be auditable.

## Quotations
`quotations` (customer, enquiry, number, status, currency INR, totals, validity, revision); `quotation_items` (description, quantity, unit, unit rate in paise, tax metadata, line total); `quotation_revisions` (immutable sent snapshots). A quotation may contain products, services or both. Do not edit sent revisions in place.

## Orders/projects/finance
`orders` and `order_items`; `projects`, `project_milestones` and `project_files`; `invoices`; `payments`. Keep quotation acceptance separate from payment receipt. Store money as integer paise, never floating point. Payments can be allocated to an order or project.

## Content
`portfolio_projects` (slug, title, category, location, narrative, publish state); `portfolio_media` (image, alt, caption, sort); `articles` (slug, title, body, author, published time and SEO metadata).

## Integrity
UUID primary keys, unique slugs and quotation numbers, foreign keys, non-negative stock checks, indexes on status/dates/customer/product and foreign keys, transactions for conversions/reservations/payments. Soft-delete only where legally and operationally appropriate. Every CRM query and mutation must enforce ownership.
