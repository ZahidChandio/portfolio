// Articles: practical guides aimed at what founders search for before hiring.
// Same rules as site.ts (see CLAUDE.md "Content truth"): advice only, no invented
// clients, metrics or results. Visible copy uses no em or en dashes.
// Dates are full ISO 8601 date-times (Google rejects date-only values).

export type ArticleSection = {
  h: string;
  p?: string[];
  list?: string[];
  code?: { lang: string; text: string };
};

export type Article = {
  slug: string;
  title: string; // <title>
  description: string; // meta description
  h1: string;
  dek: string;
  published: string;
  updated: string;
  readMins: number;
  keywords: string[];
  service: string; // related service slug
  sections: ArticleSection[];
};

export const articles: Article[] = [
  {
    slug: 'ai-built-app-production-checklist',
    title: 'Lovable, Bolt or v0 App to Production: A Launch Checklist | Zahid Chandio',
    description:
      'A practical checklist for taking an app built with Lovable, Bolt, v0 or Cursor to production: secrets, Supabase RLS, auth flows, payments, environments and monitoring.',
    h1: 'Taking a Lovable, Bolt or v0 app to production: a launch checklist',
    dek: 'AI tools get you to a working demo fast. These are the things I check before that demo meets real users and real money.',
    published: '2026-12-10T00:30:00+05:00',
    updated: '2026-12-10T00:30:00+05:00',
    readMins: 7,
    keywords: ['Lovable', 'Bolt', 'v0', 'Cursor', 'Supabase', 'production readiness', 'launch checklist'],
    service: 'prototype-to-production',
    sections: [
      {
        h: 'Why a working demo is not a production app',
        p: [
          'Tools like Lovable, Bolt, v0 and Cursor are very good at the visible part of an app: screens, forms and the happy path. What they tend to skip is the part nobody sees until it breaks: who is allowed to read which rows, what happens when a payment fails, where secrets live and how you recover from a bad deploy.',
          'None of this means starting over. In most cases the right move is to keep the app you have and harden it. This checklist is the order I usually work in.',
        ],
      },
      {
        h: '1. Secrets that ended up in the browser',
        p: [
          'Anything prefixed with NEXT_PUBLIC_ (Next.js) or VITE_ (Vite, which Lovable and Bolt projects commonly use) is bundled into the JavaScript every visitor downloads. That is fine for a Supabase anon key or a Stripe publishable key. It is not fine for anything else.',
        ],
        list: [
          'Search the codebase and the built bundle for service role keys, Stripe secret keys and third-party API keys.',
          'Move every secret call behind a server route, edge function or Supabase function.',
          'Rotate any key that was ever shipped to the browser, even briefly.',
        ],
      },
      {
        h: '2. Database access: row-level security',
        p: [
          'If the app uses Supabase, the anon key is public by design. Row-level security (RLS) is what stops one user from reading or changing another user\'s data. Prototypes often have RLS turned off, or policies that allow everything.',
          'Check that RLS is enabled on every table the client can reach, and that each policy matches a real rule ("a user can read their own orders"), not "true". I wrote a separate checklist for this: it is listed under More articles.',
        ],
      },
      {
        h: '3. Auth flows beyond sign-up',
        list: [
          'Email confirmation, password reset and magic links all redirect correctly on the production domain, not localhost.',
          'Redirect URLs are allow-listed in your auth provider settings.',
          'Roles (admin, staff, customer) are checked on the server or in the database, not only by hiding buttons.',
          'Sessions expire and refresh as expected, and sign-out actually clears them.',
        ],
      },
      {
        h: '4. Payments that do not depend on the success page',
        p: [
          'A common prototype pattern marks an order as paid when the user lands on the "thank you" page. Users close tabs, lose connection or open that URL directly. The source of truth for a payment is the provider\'s webhook, verified on your server.',
          'If you use Stripe, the webhook handler should verify the signature, handle duplicate events and update your database in one place. The Stripe webhooks article, listed under More articles, walks through it.',
        ],
      },
      {
        h: '5. Validation on the server',
        p: [
          'Form validation in the browser is for user experience. Anything that writes data, charges money or sends email needs the same checks on the server, because requests can be sent without your UI.',
        ],
      },
      {
        h: '6. Environments, migrations and backups',
        list: [
          'Separate development and production projects, so testing never touches real customer data.',
          'Database changes kept as migration files in the repository, not only clicked together in a dashboard.',
          'A known backup and restore path, checked against your plan, before you need it.',
          'Deploys from a Git branch, with preview deployments for changes before they reach production.',
        ],
      },
      {
        h: '7. Errors you can actually see',
        p: [
          'Prototypes often swallow errors or only log them to the browser console. Before launch, make sure failures in server routes, webhooks and background jobs are logged somewhere you will look, and that users see a clear message instead of a blank screen.',
        ],
      },
      {
        h: '8. Code your next developer can work with',
        p: [
          'AI-generated code tends to duplicate logic: the same fetch, the same price calculation, the same permission check in five places. Consolidating these is not cosmetic. It is how you avoid fixing a bug in four places and missing the fifth.',
          'Short written documentation of how auth, payments and deploys work is worth more than any amount of comments.',
        ],
      },
      {
        h: 'Where to start',
        p: [
          'If you only have time for three things, do secrets, RLS and payment webhooks. Those are the ones that leak data or lose money. Everything else makes the app easier to run, but those three decide whether it is safe to launch.',
        ],
      },
    ],
  },
  {
    slug: 'supabase-rls-checklist',
    title: 'Supabase Row-Level Security (RLS): What to Check Before Launch | Zahid Chandio',
    description:
      'A pre-launch checklist for Supabase row-level security: enabling RLS, writing USING and WITH CHECK policies, the service role key, views, storage and testing as another user.',
    h1: 'Supabase row-level security: what to check before launch',
    dek: 'Your Supabase anon key is public on purpose. Row-level security is the only thing between it and your users\' data.',
    published: '2026-12-10T00:30:00+05:00',
    updated: '2026-12-10T00:30:00+05:00',
    readMins: 6,
    keywords: ['Supabase', 'row-level security', 'RLS', 'PostgreSQL', 'policies', 'security'],
    service: 'auth-security-roles',
    sections: [
      {
        h: 'How Supabase access actually works',
        p: [
          'A Supabase app usually talks to the database straight from the browser, using the anon key. That key is meant to be public. What protects your data is Postgres row-level security: policies that decide, row by row, what the signed-in user may select, insert, update or delete.',
          'If RLS is off on a table in an exposed schema, anyone with the anon key can read and change everything in it. That is the most common serious issue I see in apps built quickly.',
        ],
      },
      {
        h: '1. RLS is enabled on every exposed table',
        p: [
          'Tables created through SQL do not have RLS enabled unless you turn it on. Check every table in the public schema (and any other schema exposed through the API). The Security Advisor in the Supabase dashboard flags tables without RLS, and it is worth running before every launch.',
        ],
        code: {
          lang: 'sql',
          text: 'alter table public.orders enable row level security;',
        },
      },
      {
        h: '2. Policies describe real rules, not "true"',
        p: [
          'A policy of using (true) is the same as no protection for that operation. Each policy should read like a sentence about your product: a user can read their own orders; a team member can read their team\'s projects.',
        ],
        code: {
          lang: 'sql',
          text: 'create policy "Users read own orders"\non public.orders for select\nto authenticated\nusing ((select auth.uid()) = user_id);',
        },
      },
      {
        h: '3. Inserts and updates use WITH CHECK',
        p: [
          'USING decides which existing rows a user can see or target. WITH CHECK decides what the row may look like after an insert or update. Without it, a user who can update their own row may be able to change user_id and hand the row to someone else, or create rows owned by another user.',
        ],
        code: {
          lang: 'sql',
          text: 'create policy "Users update own orders"\non public.orders for update\nto authenticated\nusing ((select auth.uid()) = user_id)\nwith check ((select auth.uid()) = user_id);',
        },
      },
      {
        h: '4. Roles live in the database, not the UI',
        p: [
          'Hiding an admin button is not access control. If admins can do more, that rule needs to exist in a policy or a server function, based on data the user cannot edit themselves (for example a roles table they have no write access to, rather than a field in their own profile row).',
        ],
      },
      {
        h: '5. The service role key never reaches the browser',
        p: [
          'The service role key bypasses RLS entirely. It belongs only in server code: API routes, edge functions, webhooks and background jobs. If it was ever in a NEXT_PUBLIC_ or VITE_ variable, rotate it.',
        ],
      },
      {
        h: '6. Views, functions and storage are covered too',
        list: [
          'Views run with their creator\'s permissions by default and can bypass RLS on the tables underneath. On Postgres 15 and later, create them with security_invoker = true so they respect the caller\'s policies.',
          'Functions marked security definer also run with elevated rights. Keep them few, small and explicit about what they check.',
          'Storage buckets have their own policies. Check who can upload, read and delete files, especially for private documents.',
        ],
      },
      {
        h: '7. Policies stay fast',
        p: [
          'Policies run on every query. Index the columns they filter on (user_id, team_id), and wrap auth.uid() in a select as in the examples above, which Supabase recommends so it is evaluated once per query instead of once per row.',
        ],
      },
      {
        h: '8. Test as someone else',
        p: [
          'The only real test is trying to break it. Sign in as a second test user and try to read, update and delete the first user\'s rows, both through the app and directly with the Supabase client in the browser console. Then try the same while signed out. Anything that succeeds is a bug.',
        ],
      },
    ],
  },
  {
    slug: 'stripe-webhooks-nextjs-supabase',
    title: 'Stripe Webhooks in Next.js: Keep Payments and Your Database in Sync | Zahid Chandio',
    description:
      'How to handle Stripe webhooks in a Next.js App Router app with Supabase: signature verification, duplicate events, which events to listen for and testing with the Stripe CLI.',
    h1: 'Stripe webhooks in Next.js: keeping payments and your database in sync',
    dek: 'The success page is not proof of payment. The webhook is. Here is how I set it up in Next.js with Supabase.',
    published: '2026-12-10T00:30:00+05:00',
    updated: '2026-12-10T00:30:00+05:00',
    readMins: 6,
    keywords: ['Stripe', 'webhooks', 'Next.js', 'App Router', 'Supabase', 'subscriptions', 'payments'],
    service: 'payments-billing-stripe',
    sections: [
      {
        h: 'Why webhooks, not the redirect',
        p: [
          'After Stripe Checkout, the user is sent back to your success URL. It is tempting to mark the order as paid there. But users close the tab, lose connection, or open that URL without paying. Subscriptions also renew, fail and get cancelled long after anyone visits your site.',
          'Stripe sends each of these changes to your webhook endpoint. That endpoint, not the success page, should be the one place that updates payment state in your database.',
        ],
      },
      {
        h: '1. Verify the signature with the raw body',
        p: [
          'Anyone can send a POST to your webhook URL. Stripe signs each event, and you verify it with your endpoint secret. Verification needs the exact raw request body, so read it as text before parsing anything.',
        ],
        code: {
          lang: 'ts',
          text: "// app/api/webhooks/stripe/route.ts\nimport Stripe from 'stripe';\n\nconst stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);\n\nexport async function POST(req: Request) {\n  const body = await req.text();\n  const signature = req.headers.get('stripe-signature')!;\n\n  let event: Stripe.Event;\n  try {\n    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);\n  } catch {\n    return new Response('Invalid signature', { status: 400 });\n  }\n\n  // handle event.type here, then:\n  return new Response('ok', { status: 200 });\n}",
        },
      },
      {
        h: '2. Expect duplicates and out-of-order events',
        p: [
          'Stripe may deliver the same event more than once, and events do not always arrive in the order they happened. Store each processed event.id and skip ones you have already handled. When updating a subscription, read its current state from the event object (or fetch it from Stripe) rather than assuming the previous event arrived first.',
        ],
      },
      {
        h: '3. Listen for the events that change access',
        list: [
          'checkout.session.completed: the customer finished Checkout. Link the Stripe customer to your user.',
          'customer.subscription.created, customer.subscription.updated and customer.subscription.deleted: plan changes, renewals and cancellations.',
          'invoice.paid and invoice.payment_failed: keep access in step with real payments, and tell the user when a card fails.',
        ],
      },
      {
        h: '4. Write with server credentials',
        p: [
          'The webhook runs on your server with no signed-in user, so it writes to Supabase with the service role key (kept server-side only). Keep the logic in one function per event type, so the rules for "who has access" live in one place instead of being spread across pages.',
        ],
      },
      {
        h: '5. Respond fast, retry safely',
        p: [
          'Return a 2xx response as soon as the event is stored or handled. If your handler throws or times out, Stripe retries, which is exactly why step 2 matters. Slow work, like sending emails or generating PDFs, can run after the event is recorded.',
        ],
      },
      {
        h: '6. Test it locally with the Stripe CLI',
        p: [
          'The Stripe CLI forwards real test-mode events to your local server and prints a webhook secret to use while developing. Trigger the events you handle and check your database after each one.',
        ],
        code: {
          lang: 'bash',
          text: 'stripe listen --forward-to localhost:3000/api/webhooks/stripe\nstripe trigger checkout.session.completed',
        },
      },
      {
        h: 'The result',
        p: [
          'With this in place, your database reflects what Stripe knows, whether or not the user ever came back to your site. Access turns on when money arrives and off when it stops, and support questions about "I paid but it says I didn\'t" mostly disappear.',
        ],
      },
    ],
  },
];
