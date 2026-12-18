# A2Z Duct Cleaning — website + installable app starter

## What this package is
- Responsive marketing website and appointment request form.
- PWA manifest/service worker: customers can add the site to their phone home screen.
- Customer portal screen with Supabase Auth integration points.
- Canadian postal-code field and Ontario/GTA service-area messaging.

## Important: not live yet
In demo mode the booking form stores submissions in the visitor's own browser only. A2Z does NOT receive them. The account screen is inactive. Do not advertise the website as accepting live bookings until you complete the backend setup, privacy notice, access controls and end-to-end tests.

## Publish free (no paid domain required)
1. Create a GitHub account and a **public** repository, e.g. `a2z-duct-cleaning`.
2. Upload all files in this folder to the repository root.
3. In repository Settings → Pages, select deploy from the `main` branch and root folder.
4. GitHub Pages publishes a free `https://YOUR-USERNAME.github.io/a2z-duct-cleaning/` address. A custom domain is optional and costs extra.
5. Test the site on mobile and desktop. HTTPS is needed for PWA install/service worker.

## Configure real booking collection and customer accounts
1. Create a Supabase project on its free tier. Review current limits and inactivity pausing before relying on it for business-critical bookings.
2. In Supabase Project Settings → API, copy the Project URL and publishable/anon key into `config.js`. Never paste a `service_role` key into browser files.
3. Create a `booking_requests` table with columns matching the form: name, email, postal, city, service, property, date, time, notes, consent, created_at.
4. Enable Row Level Security. The public booking form should have INSERT-only permission for the minimum required columns; do not expose SELECT or UPDATE to anonymous users. Have an authenticated/admin-only workflow to view requests.
5. Configure customer account profile and booking-history tables. A secure account-to-booking relationship needs an authenticated user ID, RLS policies, and a verified email. Do not let customers read another customer's records.
6. Test booking submission from a separate phone/browser, confirm the record appears in the database, and verify customers cannot read other records.
7. To notify A2Z, configure a trusted server-side function/webhook plus transactional email provider. Do not put email-provider secrets in browser code. Supabase Auth's default email delivery is not a replacement for operational booking notifications.
8. To send appointment reminders, build a scheduled server-side job and obtain separate consent for marketing messages. Appointment/service reminders and promotional messages must be clearly distinguished.

## Suggested database design (adapt with a developer)
- `booking_requests`: id, created_at, name, email, postal, city, service, property, preferred_date, preferred_time, notes, request_status.
- `profiles`: id (same UUID as auth user), full_name, email, phone (optional), postal, city, created_at.
- `appointments`: id, customer_id, service, scheduled_at, status, price, scope_notes, completed_at.
- `service_history`: id, customer_id, appointment_id, service_date, service, next_suggested_date, technician_notes.
Set RLS on every table. Customer policies must use `auth.uid() = customer_id` (or profile id). Admin access should be server-side / role-based, never a secret embedded in JavaScript.

## Canada / Ontario scope
A postal-code pattern only checks format; it does not prove the customer is physically in Canada. Validate postal code and city/province server-side, and limit your actual service coverage to the areas you can reach. For a service-area Google Business Profile, hide a home address if customers are not served there and list only genuine service areas.

## Before launch checklist
- Verify business name availability and registration; confirm insurance and any required credentials.
- Confirm $199/$99/$300 inclusions, vent-count limits, extra-furnace fees, HST treatment, travel fees, cancellations and payment methods.
- Add real job photos/video only with customer permission; never use stock images as if they were your work.
- Add a complete privacy policy, terms, cancellation policy and business contact method.
- Add a separate unchecked opt-in for promotional email/SMS; retain consent records and provide unsubscribe.
- Test on iPhone Safari and Android Chrome; test forms, auth, password reset, account deletion, notifications and data access.
- Set up backups/export and an owner-only booking dashboard.

## Technical note
This is a starter implementation, not a security-audited production app. A developer should review database policies, spam protection, email delivery, privacy compliance and accessibility before launch.
