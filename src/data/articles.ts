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
    title: 'Lovable, Bolt or v0 App to Production: Launch Checklist',
    description:
      'A checklist for taking an app built with Lovable, Bolt, v0 or Cursor to production: secrets, Supabase RLS, auth flows, payments, environments and monitoring.',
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
          'Check that RLS is enabled on every table the client can reach, and that each policy matches a real rule ("a user can read their own orders"), not "true". I wrote a separate [Supabase RLS checklist](/articles/supabase-rls-checklist/) for this, and a [quick check for exposed data](/articles/check-supabase-app-exposed-data/) you can run in 20 minutes.',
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
          'If you use Stripe, the webhook handler should verify the signature, handle duplicate events and update your database in one place. [Stripe webhooks in Next.js](/articles/stripe-webhooks-nextjs-supabase/) walks through it, and [Stripe subscriptions with Supabase](/articles/stripe-subscriptions-supabase/) covers the schema.',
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
    title: 'Supabase Row Level Security (RLS) Guide: Launch Checklist',
    description:
      'A pre-launch checklist for Supabase row level security: enabling RLS, USING and WITH CHECK policies, the service role key, views, storage and testing.',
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
          'Hiding an admin button is not access control. If admins can do more, that rule needs to exist in a policy or a server function, based on data the user cannot edit themselves (for example a roles table they have no write access to, rather than a field in their own profile row). For teams and organizations, [Supabase RLS for multi-tenant SaaS](/articles/supabase-rls-multi-tenant-saas/) shows the full pattern.',
        ],
      },
      {
        h: '5. The service role key never reaches the browser',
        p: [
          'The service role key bypasses RLS entirely. It belongs only in server code: API routes, edge functions, webhooks and background jobs. If it was ever in a NEXT_PUBLIC_ or VITE_ variable, rotate it: [here is what to do if your service role key leaked](/articles/supabase-service-role-key-leaked/).',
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
    title: 'Stripe Webhooks in Next.js: Keep Your Database in Sync',
    description:
      'Handle Stripe webhooks in a Next.js App Router app with Supabase: signature checks, duplicate events, which events to handle and testing with the Stripe CLI.',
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
  {
    slug: 'supabase-auth-redirect-localhost-production',
    title: 'Supabase Auth Emails Redirect to Localhost? How to Fix It',
    description:
      'Why Supabase confirmation, magic link and reset emails send users to localhost, and how to fix the Site URL, redirect URLs and email templates.',
    h1: 'Supabase auth emails redirect to localhost: how to fix it in production',
    dek: 'The app works on your machine, then the first real user clicks a confirmation link and lands on localhost:3000. Here is why, and the four places to fix it.',
    published: '2026-12-23T12:00:00+05:00',
    updated: '2026-12-23T12:00:00+05:00',
    readMins: 6,
    keywords: ['Supabase', 'auth', 'redirect URL', 'Site URL', 'localhost', 'password reset', 'magic link', 'Vercel', 'Next.js'],
    service: 'auth-security-roles',
    sections: [
      {
        h: 'Why it happens',
        p: [
          'Every Supabase auth email (sign-up confirmation, magic link, password reset, email change) contains a link. Supabase builds that link from the URL your code asked for, but only if that URL is on the project\'s allow list. If it is missing or not allowed, Supabase falls back to the Site URL, and a new project\'s Site URL is http://localhost:3000.',
          'So the bug is rarely in one place. It is usually a mix of a Site URL nobody changed, a redirect URL that was never added to the allow list, and code or email templates that still point at the wrong address. Apps built with Lovable, Bolt or v0 hit this often, because they were only ever tested in one environment.',
        ],
      },
      {
        h: '1. Set the Site URL to production',
        p: [
          'In the Supabase dashboard, open Authentication, then URL Configuration, and set the Site URL to your real domain, for example https://app.example.com. This is the fallback for every auth email, so it should be the address you want users to land on when nothing more specific applies.',
          'If you run Supabase locally or self-hosted, the same setting lives in the project config file rather than the dashboard.',
        ],
      },
      {
        h: '2. Add every real redirect to the allow list',
        p: [
          'Under Redirect URLs, list each address your code may send users back to. Supabase supports wildcards: * matches within one path segment, ** matches across segments. Supabase recommends ** for local development and preview deployments, and exact paths for production.',
        ],
        code: {
          lang: 'text',
          text: 'https://app.example.com\nhttps://app.example.com/auth/callback\nhttp://localhost:3000/**\nhttps://*-your-team.vercel.app/**',
        },
      },
      {
        h: '3. Pass the redirect from your code',
        p: [
          'Without an explicit redirect, Supabase guesses, and a server-side request usually has nothing to guess from, so it uses the Site URL. Pass the address every time: emailRedirectTo when signing up, redirectTo for password resets, magic links and OAuth.',
          'Build that address from an environment variable rather than hard-coding it, so production, previews and localhost each send users back to themselves.',
        ],
        code: {
          lang: 'ts',
          text: 'const siteUrl =\n  process.env.NEXT_PUBLIC_SITE_URL ??\n  (process.env.NEXT_PUBLIC_VERCEL_URL\n    ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`\n    : \'http://localhost:3000\');\n\nawait supabase.auth.signUp({\n  email,\n  password,\n  options: { emailRedirectTo: siteUrl },\n});\n\nawait supabase.auth.resetPasswordForEmail(email, {\n  redirectTo: siteUrl,\n});\n\nawait supabase.auth.signInWithOAuth({\n  provider: \'google\',\n  options: { redirectTo: `${siteUrl}/auth/callback` },\n});',
        },
      },
      {
        h: '4. Make the email templates use the redirect',
        p: [
          'Custom email templates often hard-code {{ .SiteURL }}, which ignores the redirect you passed. When you pass a redirect from code, use {{ .RedirectTo }} in the template instead. With the server-side flow in Next.js, the link goes to a confirm route in your app that verifies the token and signs the user in. Each template (confirm signup, magic link, reset password) needs the change, and the reset template can send users straight to the page where they choose a new password.',
        ],
        code: {
          lang: 'html',
          text: '<!-- Confirm signup -->\n<a href="{{ .RedirectTo }}/auth/confirm?token_hash={{ .TokenHash }}&type=email">\n  Confirm your email\n</a>\n\n<!-- Reset password -->\n<a href="{{ .RedirectTo }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery&next=/account/update-password">\n  Choose a new password\n</a>',
        },
      },
      {
        h: 'Check the route the link lands on',
        list: [
          'The confirm route exists in production, verifies the token, and redirects to a page that needs a signed-in user. A 404 here looks like an auth bug but is a routing bug.',
          'Password reset lands on a page that lets the user set a new password, not on the home page.',
          'Failed links are handled. Supabase still redirects on errors and puts error_code and error_description in the URL, so show a clear message and a way to request a new link.',
          'OAuth providers (Google, GitHub) have their own callback settings in their consoles, which need the production domain as well.',
        ],
      },
      {
        h: 'Test it like a new user',
        p: [
          'Use a fresh email address on the production domain and go through sign-up, confirmation, sign-out, magic link and password reset, opening each email on a different device from the one you signed up on. Then repeat on a Vercel preview URL. If any link mentions localhost or lands on a 404, one of the four places above still needs fixing.',
          'Building a mobile app on the same Supabase project? Links there need your app\'s own scheme on the allow list; [Supabase auth in Expo and React Native](/articles/supabase-auth-expo-react-native/) covers that setup.',
        ],
      },
    ],
  },
  {
    slug: 'supabase-rls-multi-tenant-saas',
    title: 'Supabase RLS for Multi-Tenant SaaS: Teams and Roles',
    description:
      'Model organizations, members and roles in Supabase with row level security, without recursive policies or data leaking between customers. Tested SQL.',
    h1: 'Supabase RLS for multi-tenant SaaS: organizations, members and roles',
    dek: 'The moment two companies share one database, every query has to know which company it belongs to. Here is the pattern I use, with SQL you can paste and test.',
    published: '2026-12-23T23:00:00+05:00',
    updated: '2026-12-23T23:00:00+05:00',
    readMins: 9,
    keywords: ['Supabase', 'row-level security', 'RLS', 'multi-tenant', 'SaaS', 'organizations', 'RBAC', 'PostgreSQL'],
    service: 'saas-multi-tenant-apps',
    sections: [
      {
        h: 'The problem multi-tenancy adds',
        p: [
          'In a single-user app, a policy like "a user reads their own rows" is enough. In a SaaS product, data belongs to a company, a team or a workspace, and a user can belong to several of them with different permissions in each. The rule becomes: a user reads the rows of the organizations they are a member of, and can only change what their role allows.',
          'Get this wrong and one customer sees another customer\'s data, which is the one bug a B2B product cannot survive. It is also where AI-generated code most often goes wrong, because the first version usually filters by organization in the app code, not in the database. If you have not read it yet, the [Supabase RLS launch checklist](/articles/supabase-rls-checklist/) covers the single-user basics this article builds on.',
        ],
      },
      {
        h: '1. Three tables: organizations, memberships, data',
        p: [
          'Keep membership in its own table. Do not store a user\'s role in their profile row, and do not rely on an org_id inside the JWT unless you have a reliable way to refresh it when membership changes. Every tenant-owned table gets an org_id column with an index on it.',
        ],
        code: {
          lang: 'sql',
          text: 'create table public.organizations (\n  id uuid primary key default gen_random_uuid(),\n  name text not null\n);\n\ncreate table public.memberships (\n  org_id uuid not null references public.organizations (id) on delete cascade,\n  user_id uuid not null references auth.users (id) on delete cascade,\n  role text not null default \'member\' check (role in (\'owner\', \'admin\', \'member\')),\n  primary key (org_id, user_id)\n);\ncreate index on public.memberships (user_id);\n\ncreate table public.projects (\n  id uuid primary key default gen_random_uuid(),\n  org_id uuid not null references public.organizations (id) on delete cascade,\n  name text not null\n);\ncreate index on public.projects (org_id);\n\nalter table public.organizations enable row level security;\nalter table public.memberships enable row level security;\nalter table public.projects enable row level security;',
        },
      },
      {
        h: '2. Put the membership lookup in a private helper function',
        p: [
          'Almost every policy needs the same question answered: which organizations is the current user in? Writing that subquery straight into a policy on memberships causes the classic error "infinite recursion detected in policy for relation memberships", because the policy has to read the table it protects. [This article explains the recursion error in detail](/articles/supabase-rls-infinite-recursion/).',
          'The fix is a small security definer function. It runs with its owner\'s rights, so it reads memberships without triggering memberships\' own policies. Keep it in a schema that is not exposed through the Supabase API (here, private), set an empty search_path, and grant execute only to signed-in users.',
        ],
        code: {
          lang: 'sql',
          text: 'create schema if not exists private;\n\ncreate function private.user_org_ids()\nreturns setof uuid\nlanguage sql stable security definer set search_path = \'\'\nas $$\n  select org_id from public.memberships\n  where user_id = (select auth.uid())\n$$;\n\ncreate function private.has_org_role(_org uuid, _roles text[])\nreturns boolean\nlanguage sql stable security definer set search_path = \'\'\nas $$\n  select exists (\n    select 1 from public.memberships m\n    where m.org_id = _org\n      and m.user_id = (select auth.uid())\n      and m.role = any (_roles)\n  )\n$$;\n\nrevoke all on function private.user_org_ids() from public;\nrevoke all on function private.has_org_role(uuid, text[]) from public;\ngrant usage on schema private to authenticated;\ngrant execute on function private.user_org_ids() to authenticated;\ngrant execute on function private.has_org_role(uuid, text[]) to authenticated;',
        },
      },
      {
        h: '3. Policies that read like product rules',
        p: [
          'With the helpers in place, each policy is one line of intent. Members can read and edit their organization\'s projects. Only owners and admins can delete them or manage members. Nobody can promote themselves to owner through the API.',
        ],
        code: {
          lang: 'sql',
          text: 'create policy "Members read their organizations"\non public.organizations for select to authenticated\nusing (id in (select private.user_org_ids()));\n\ncreate policy "Owners rename their organization"\non public.organizations for update to authenticated\nusing (private.has_org_role(id, array[\'owner\']))\nwith check (private.has_org_role(id, array[\'owner\']));\n\ncreate policy "Members see memberships of their orgs"\non public.memberships for select to authenticated\nusing (org_id in (select private.user_org_ids()));\n\ncreate policy "Admins add members"\non public.memberships for insert to authenticated\nwith check (private.has_org_role(org_id, array[\'owner\', \'admin\']) and role <> \'owner\');\n\ncreate policy "Admins remove members"\non public.memberships for delete to authenticated\nusing (private.has_org_role(org_id, array[\'owner\', \'admin\']) and role <> \'owner\');\n\ncreate policy "Members read projects"\non public.projects for select to authenticated\nusing (org_id in (select private.user_org_ids()));\n\ncreate policy "Members create projects"\non public.projects for insert to authenticated\nwith check (org_id in (select private.user_org_ids()));\n\ncreate policy "Members update projects"\non public.projects for update to authenticated\nusing (org_id in (select private.user_org_ids()))\nwith check (org_id in (select private.user_org_ids()));\n\ncreate policy "Admins delete projects"\non public.projects for delete to authenticated\nusing (private.has_org_role(org_id, array[\'owner\', \'admin\']));',
        },
      },
      {
        h: '4. WITH CHECK stops rows moving between tenants',
        p: [
          'Look at the update policy on projects. USING decides which rows a member can target. WITH CHECK decides what the row may look like afterwards. Without it, a member of company A could update one of their own projects and set its org_id to company B\'s id, pushing data into another tenant. With it, Postgres rejects the update with "new row violates row-level security policy".',
          'Role changes get the same care. There is deliberately no update policy on memberships, so nobody can promote themselves. When an owner needs to make someone an admin, do it through a small security definer function that checks the caller is an owner of that organization before it changes the row.',
        ],
      },
      {
        h: '5. Creating an organization needs one trusted function',
        p: [
          'There is a chicken and egg problem: a new user is not a member of anything yet, so no policy lets them insert the first owner membership. Do not loosen the insert policy for this. Use one security definer function that creates the organization and the owner membership together, and call it from your app with supabase.rpc(\'create_organization\', { org_name }).',
        ],
        code: {
          lang: 'sql',
          text: 'create function public.create_organization(org_name text)\nreturns uuid\nlanguage plpgsql security definer set search_path = \'\'\nas $$\ndeclare new_id uuid;\nbegin\n  if (select auth.uid()) is null then\n    raise exception \'not signed in\';\n  end if;\n  insert into public.organizations (name) values (org_name)\n  returning id into new_id;\n  insert into public.memberships (org_id, user_id, role)\n  values (new_id, (select auth.uid()), \'owner\');\n  return new_id;\nend\n$$;\n\nrevoke execute on function public.create_organization(text) from public, anon;\ngrant execute on function public.create_organization(text) to authenticated;',
        },
      },
      {
        h: '6. Keep it fast as tenants grow',
        list: [
          'Index memberships(user_id) and every org_id column. Policies run on every query, so an unindexed lookup becomes a slow page later.',
          'Write org_id in (select private.user_org_ids()) rather than calling a per-row function where you can. The subquery is evaluated once per statement.',
          'Wrap auth.uid() in a select inside helpers and policies, which Supabase recommends so it is not re-evaluated for every row.',
          'Still filter by org_id in your queries. RLS is the safety net; an explicit filter also helps the query planner.',
        ],
      },
      {
        h: '7. Test it by trying to cross tenants',
        p: [
          'I test these policies against a real Postgres database by switching to the authenticated role and setting the JWT claims for a test user, then trying to read, update, move and delete another organization\'s rows. Every one of those attempts should return zero rows or an RLS error. You can do the same in the Supabase SQL editor.',
        ],
        code: {
          lang: 'sql',
          text: 'begin;\nset local role authenticated;\nselect set_config(\'request.jwt.claims\', \'{"sub": "<user-a-uuid>"}\', true);\n\nselect * from public.projects;             -- only user A\'s orgs\nupdate public.projects set name = \'x\'\n  where org_id = \'<org-b-uuid>\';           -- UPDATE 0\ninsert into public.memberships\n  values (\'<org-b-uuid>\', \'<user-a-uuid>\', \'member\'); -- RLS error\nrollback;',
        },
      },
      {
        h: 'What this gives you',
        p: [
          'Tenant isolation enforced by the database, roles that live in data the user cannot edit, and policies short enough to review in one sitting. When you add a new table, it gets an org_id, an index and four policies that look like the ones above. This is the core of the [SaaS and multi-tenant work](/services/saas-multi-tenant-apps/) I do, and of most [auth and security reviews](/services/auth-security-roles/).',
        ],
      },
    ],
  },
  {
    slug: 'supabase-rls-infinite-recursion',
    title: 'Supabase RLS "infinite recursion detected in policy" Fix',
    description:
      'Why Supabase throws "infinite recursion detected in policy for relation" and three ways to fix it: a security definer helper, simpler policies or JWT claims.',
    h1: 'Fixing "infinite recursion detected in policy for relation" in Supabase',
    dek: 'It usually appears the day you add teams or admin roles. The cause is simple, and so is the fix once you see it.',
    published: '2026-12-23T23:10:00+05:00',
    updated: '2026-12-23T23:10:00+05:00',
    readMins: 6,
    keywords: ['Supabase', 'RLS', 'infinite recursion', 'policy', 'security definer', 'PostgreSQL', 'error'],
    service: 'auth-security-roles',
    sections: [
      {
        h: 'The error',
        p: [
          'Your queries were fine until you wrote a policy that checks team membership or an admin flag. Now every request to that table fails with:',
        ],
        code: {
          lang: 'text',
          text: 'ERROR: infinite recursion detected in policy for relation "memberships"',
        },
      },
      {
        h: 'Why it happens',
        p: [
          'Row-level security policies run every time a table is read, including when the read comes from inside another policy. If a policy on memberships contains a subquery on memberships, Postgres has to apply the policy to answer the subquery, which needs the subquery again, and so on. Postgres detects the loop and stops.',
          'The same thing happens across two tables: a policy on projects reads memberships, and a policy on memberships reads projects. And it often hides behind an "is admin" check that reads a profiles table whose own policy calls the same check.',
        ],
        code: {
          lang: 'sql',
          text: '-- This policy reads the table it protects. It recurses.\ncreate policy "members see memberships of their orgs"\non public.memberships for select to authenticated\nusing (\n  org_id in (\n    select org_id from public.memberships\n    where user_id = (select auth.uid())\n  )\n);',
        },
      },
      {
        h: 'Fix 1: a security definer helper (the usual answer)',
        p: [
          'Move the lookup into a function marked security definer. The function runs with the rights of its owner (normally the postgres role, which owns your tables and is not held to their policies), so the read inside it does not trigger the policy again. Then the policy calls the function.',
          'Three details matter for safety: put the function in a schema the API does not expose, set search_path to an empty string so nobody can shadow the tables it uses, and grant execute only to the roles that need it.',
        ],
        code: {
          lang: 'sql',
          text: 'create schema if not exists private;\n\ncreate function private.user_org_ids()\nreturns setof uuid\nlanguage sql stable security definer set search_path = \'\'\nas $$\n  select org_id from public.memberships\n  where user_id = (select auth.uid())\n$$;\n\nrevoke all on function private.user_org_ids() from public;\ngrant usage on schema private to authenticated;\ngrant execute on function private.user_org_ids() to authenticated;\n\ndrop policy "members see memberships of their orgs" on public.memberships;\n\ncreate policy "Members see memberships of their orgs"\non public.memberships for select to authenticated\nusing (org_id in (select private.user_org_ids()));',
        },
      },
      {
        h: 'Fix 2: let the base rule stand alone',
        p: [
          'Sometimes you do not need the self-reference at all. If users only need to see their own membership rows, the policy can be using (user_id = (select auth.uid())), which reads no other table. Policies on other tables can then read memberships safely, because the memberships policy no longer reads anything. Recursion only needs to be broken at one point in the loop.',
        ],
      },
      {
        h: 'Fix 3: put the role in the JWT',
        p: [
          'For a global role like "admin", a Supabase custom access token hook can add a claim to the user\'s token, and policies read it with auth.jwt() instead of querying a table. It is fast and cannot recurse. The trade-off is freshness: the claim only changes when the token refreshes, so removing someone\'s admin role is not instant. I use this for coarse roles and a helper function for per-organization membership.',
        ],
      },
      {
        h: 'What not to do',
        list: [
          'Do not disable RLS on the membership table to make the error go away. That exposes every membership to anyone with your anon key.',
          'Do not replace the check with using (true) "for now". It is the same as no policy.',
          'Do not create the helper in the public schema without thinking about it: functions there can be called directly through the API with supabase.rpc().',
        ],
      },
      {
        h: 'Check the fix',
        p: [
          'Run the failing query again as a real user (or in the SQL editor with set local role authenticated and the user\'s JWT claims). It should return only that user\'s organizations, and a second test user should see none of them. The full pattern, with roles, inserts and tests, is in [Supabase RLS for multi-tenant SaaS](/articles/supabase-rls-multi-tenant-saas/).',
        ],
      },
    ],
  },
  {
    slug: 'lovable-cloud-to-own-supabase',
    title: 'Move a Lovable Cloud App to Your Own Supabase Project',
    description: 'Lovable Cloud projects are not in your Supabase account. How to move the database, users, files and functions to a Supabase project you own, step by step.',
    h1: 'Moving a Lovable Cloud app to your own Supabase project',
    dek: 'Lovable Cloud is a quick way to start. When you need the SQL editor, a service role key or simply full ownership, here is how the move works and where it bites.',
    published: '2026-12-23T23:20:00+05:00',
    updated: '2026-12-23T23:20:00+05:00',
    readMins: 8,
    keywords: ['Lovable', 'Lovable Cloud', 'Supabase', 'migration', 'pg_restore', 'ownership', 'self-hosting'],
    service: 'prototype-to-production',
    sections: [
      {
        h: 'Why founders move off Lovable Cloud',
        p: [
          'Lovable Cloud runs your backend on Supabase, but the project belongs to Lovable, not to your Supabase account. Supabase\'s own troubleshooting guide says these projects do not appear in your dashboard, and that you do not get SQL editor access, a direct database URL for outside tools, or a service role key for integrations such as n8n or Make.',
          'That is fine for a prototype. It becomes a problem when you hire a developer, connect a BI tool, run a migration by hand or need to answer "where does our data live?" for a customer. There is no automatic transfer and, once Cloud is enabled, the project cannot be switched to an external Supabase connection. So the move is a migration: a new Supabase project in your account, with your schema, data, users, files and functions copied across.',
        ],
      },
      {
        h: 'Before you start: what moves and what does not',
        list: [
          'Schema: yes, from the migration files in your repository (supabase/migrations).',
          'Table data and auth users: yes, from Lovable\'s database export. Lovable says users keep their passwords, but everyone is signed out.',
          'Storage files: not in the export. They are copied separately, bucket by bucket.',
          'Edge Function code: in your repository, but it has to be deployed again. Secrets are not exported and must be set again.',
          'Scheduled jobs, OAuth provider settings and redirect URLs: recreated by hand.',
          'Lovable\'s built-in AI features and app connectors run through Lovable and need your own replacements.',
        ],
      },
      {
        h: '1. Get the code into GitHub',
        p: [
          'Connect the project to GitHub with Lovable\'s Git sync. Lovable creates a new repository and keeps it in sync, so you can keep editing in Lovable while you prepare the move. Check that supabase/migrations is in the repository; it is your schema.',
        ],
      },
      {
        h: '2. Create the new Supabase project and apply the schema',
        p: [
          'Create a project in your own Supabase organization, in a region close to your users. Then apply the migrations in timestamp order with the Supabase CLI. Do this on an empty project: restoring into a project that already has your tables causes conflicts that are tedious to untangle.',
        ],
        code: {
          lang: 'bash',
          text: 'npx supabase login\nnpx supabase link --project-ref <new-project-ref>\nnpx supabase db push',
        },
      },
      {
        h: '3. Export the data and restore it',
        p: [
          'In Lovable, start the export from More, Database, Manage, Settings ("Export project data"), then download the file from More, Storage. Lovable describes it as a PostgreSQL custom-format .backup archive with zstd compression, so it is not a SQL file you can paste. Restore it with pg_restore from Postgres 16 or newer, which reads zstd archives. I restore only the auth users and the public schema rather than the whole archive, because the new project already has its own Supabase system tables. Loading them with session_replication_role set to replica, as Supabase\'s own restore guide does, pauses triggers and foreign key checks during the load, so tables can arrive in any order and sign-up triggers do not create duplicate profile rows.',
          'Run it against a throwaway project first. Restores fail on small things (an extension that is not enabled yet, a column the new project\'s auth tables do not have), and it is better to find them before the real cutover. If the auth tables differ between the two projects, Supabase\'s troubleshooting guide on migrating auth users between projects covers that case. For the connection string, use the one in your new project\'s Connect panel; if your network has no IPv6, pick the Session pooler string rather than the direct connection. Lovable also limits exports to one every 24 hours, which matters for planning the final copy.',
        ],
        code: {
          lang: 'bash',
          text: 'DB="<connection string from the Connect panel of the new project>"\n\n# see what the archive holds\npg_restore --list export.backup | less\n\n# turn the parts you need into SQL files: users, then your own tables\npg_restore --data-only --no-owner --no-privileges \\\n  --schema=auth --table=users --table=identities --file=auth-data.sql export.backup\npg_restore --data-only --no-owner --no-privileges \\\n  --schema=public --file=public-data.sql export.backup\n\n# load both in one transaction, with triggers and foreign key checks paused\npsql "$DB" --single-transaction --variable ON_ERROR_STOP=1 \\\n  --command "set session_replication_role = replica" \\\n  --file auth-data.sql --file public-data.sql',
        },
      },
      {
        h: '4. Copy storage files',
        p: [
          'Create the same buckets in the new project, with the same public or private setting, size limits and allowed file types, then copy the objects across. There is no "copy everything" button, so this is a small script that lists each bucket and uploads each file. Check for database rows that point at files that no longer exist; old prototypes usually have a few.',
        ],
      },
      {
        h: '5. Functions, secrets and sign-in providers',
        list: [
          'Set each Edge Function secret in the new project, then deploy with npx supabase functions deploy.',
          'Turn on the same auth providers (Google, GitHub, email) and paste their client IDs and secrets.',
          'Set the Site URL and redirect URLs for your real domain. If you skip this, confirmation and reset emails point at the wrong place; [this article covers that fix](/articles/supabase-auth-redirect-localhost-production/).',
          'Recreate any scheduled jobs, and make sure they never run on both backends at once.',
        ],
      },
      {
        h: '6. Test on a separate deployment, then switch',
        p: [
          'Deploy the frontend somewhere temporary with the new VITE_SUPABASE_URL and publishable key, and sign in with a migrated account. Click through every screen that reads or writes data, and upload and download a file. This is also the moment to run the security checks in [Is your AI-built app leaking data?](/articles/check-supabase-app-exposed-data/), because policies Lovable generated deserve a second look once you own them.',
          'For the cutover: pause writes, take the final export, restore it, copy any new files, update the environment variables, then point your domain at the new deployment. Do not remove the old database until you have downloaded everything, because removing it also deletes exports stored with it.',
        ],
      },
      {
        h: 'Avoiding this next time',
        p: [
          'If you start a new Lovable project and expect it to become a real product, create the Supabase project in your own account first and connect Lovable to it. You keep Lovable\'s speed and own the database from day one.',
          'If you would rather hand the move to someone who has done it, that is part of my [prototype to production work](/services/prototype-to-production/).',
        ],
      },
    ],
  },
  {
    slug: 'check-supabase-app-exposed-data',
    title: 'Is Your AI-Built Supabase App Leaking Data? A Quick Check',
    description: 'A practical security check for apps built with Lovable, Bolt, v0 or Cursor on Supabase: tables without RLS, open policies, leaked keys and public storage.',
    h1: 'Is your AI-built Supabase app leaking data? A 20-minute check',
    dek: 'Apps generated with Lovable, Bolt, v0 or Cursor ship fast, and they often ship with the database open. These are the checks I run first, on an app you own.',
    published: '2026-12-23T23:30:00+05:00',
    updated: '2026-12-23T23:30:00+05:00',
    readMins: 7,
    keywords: ['Supabase', 'security', 'RLS', 'Lovable', 'Bolt', 'vibe coding', 'anon key', 'audit'],
    service: 'auth-security-roles',
    sections: [
      {
        h: 'Why AI-built apps are exposed by default',
        p: [
          'A Supabase frontend talks to the database directly with a public key. That is by design: the key identifies your project, and row-level security (RLS) decides what each request may see. When a table has no RLS, or a policy that allows everything, anyone who opens your site can copy the key from the browser and read or change that table.',
          'AI tools are good at making the screens work and less consistent about the policies behind them. Run these checks on your own project before real users and real data arrive. Do not run them against apps you do not own.',
        ],
      },
      {
        h: '1. Run the Security Advisor',
        p: [
          'In the Supabase dashboard, open the Security Advisor. It flags tables in exposed schemas without RLS, tables with policies but RLS switched off, and views that bypass RLS. Treat every error there as a launch blocker, not a suggestion.',
        ],
      },
      {
        h: '2. List tables without RLS',
        p: [
          'The SQL editor gives the same answer in one query. With Supabase\'s default grants, any table this returns in the public schema can be read and changed by anyone with your public key.',
        ],
        code: {
          lang: 'sql',
          text: 'select c.relname as table_name\nfrom pg_class c\njoin pg_namespace n on n.oid = c.relnamespace\nwhere n.nspname = \'public\'\n  and c.relkind = \'r\'\n  and not c.relrowsecurity\norder by 1;',
        },
      },
      {
        h: '3. Find policies that allow everything',
        p: [
          'RLS that is on but allows "true" for everyone is the second most common problem. This query lists policies that are open to every row, or that apply to the anon or public roles. Some will be intended (a public product catalogue), most will not.',
        ],
        code: {
          lang: 'sql',
          text: 'select tablename, policyname, cmd, roles, qual, with_check\nfrom pg_policies\nwhere schemaname = \'public\'\n  and (qual = \'true\' or with_check = \'true\'\n       or \'anon\' = any (roles) or \'public\' = any (roles))\norder by tablename;',
        },
      },
      {
        h: '4. Try it as a stranger',
        p: [
          'Open your live app, open the browser developer tools, and look at a request to your-project.supabase.co/rest/v1. The apikey header is your public key. Then, signed out, ask for a table directly. If you get rows back that a stranger should not see, that table is exposed.',
        ],
        code: {
          lang: 'bash',
          text: 'curl "https://<project-ref>.supabase.co/rest/v1/profiles?select=*&limit=5" \\\n  -H "apikey: <your-public-anon-or-publishable-key>"',
        },
      },
      {
        h: '5. Try it as another customer',
        p: [
          'Create two test accounts. Sign in as the second one and try to load, edit and delete the first one\'s records: change ids in the URL, replay requests from the network tab with different ids. Anything that works is a bug. In multi-tenant apps, also try to move a record into another organization; [the multi-tenant RLS guide](/articles/supabase-rls-multi-tenant-saas/) shows the WITH CHECK rule that blocks it.',
        ],
      },
      {
        h: '6. Make sure no secret key reached the browser',
        p: [
          'The service role key (or a new-style secret key starting with sb_secret_) bypasses RLS completely. Search your built JavaScript and your environment variables: nothing prefixed NEXT_PUBLIC_ or VITE_ may hold it. If it was ever shipped to the browser, rotate it now, because it has to be treated as public. [What to do if your service role key leaked](/articles/supabase-service-role-key-leaked/) walks through it.',
        ],
      },
      {
        h: '7. Storage and functions',
        list: [
          'Public buckets serve any file to anyone with its URL. Invoices, ID documents and private uploads belong in private buckets with policies, served through signed URLs.',
          'Edge Functions that do privileged work should check who is calling. A function that uses the service role key internally and accepts any request is an open door.',
          'Views and security definer functions in the public schema run with elevated rights. Check that each one filters by the current user.',
        ],
      },
      {
        h: 'What a fix usually looks like',
        p: [
          'Enable RLS on every exposed table, replace open policies with rules that describe your product ("a user reads their own orders"), move admin checks into the database, and add the two-user test to your launch routine. The [Supabase RLS launch checklist](/articles/supabase-rls-checklist/) has the patterns. If you would like a second pair of eyes before launch, this is the first thing I check in an [auth and security review](/services/auth-security-roles/).',
        ],
      },
    ],
  },
  {
    slug: 'lovable-app-not-on-google',
    title: 'Lovable App Not Showing on Google? Causes and Fixes',
    description:
      'Why a Lovable app is missing from Google, from client-side rendering on self-hosted apps to generic titles and missing sitemaps, and how to fix each one.',
    h1: 'Your Lovable app is not showing on Google: causes and fixes',
    dek: 'Most of the time it is one of five things, and you can tell which in ten minutes with Search Console.',
    published: '2026-12-23T23:40:00+05:00',
    updated: '2026-12-23T23:40:00+05:00',
    readMins: 7,
    keywords: [
      'Lovable',
      'SEO',
      'Google',
      'indexing',
      'client-side rendering',
      'Search Console',
      'sitemap',
      'React',
      'Vite',
    ],
    service: 'prototype-to-production',
    sections: [
      {
        h: 'First, find out what Google actually sees',
        p: [
          'Add your domain to Google Search Console, then paste a page address into URL Inspection. It tells you whether the page is indexed, and "View crawled page" shows the HTML Google received. If that HTML has your headings and text, rendering is not your problem. If it is a nearly empty div, it is.',
          'Remember that new sites take time. Lovable\'s own docs say new pages can take days, and sometimes longer, to be indexed. If your site is a week old, check the causes below, submit a sitemap and give it time before rebuilding anything.',
        ],
      },
      {
        h: 'Cause 1: the app is not on a public URL',
        p: [
          'Only publicly published apps can appear in search. Preview links and private workspace addresses never will. Publish the app, connect your own domain, and make sure Search Console is set up for that domain, not the lovable.app address.',
        ],
      },
      {
        h: 'Cause 2: the app renders in the browser and you host it yourself',
        p: [
          'Lovable\'s newer projects use TanStack Start, which renders pages on the server. Older projects are React and Vite apps that build the page in the visitor\'s browser. When an older app is hosted on Lovable, Lovable pre-renders it for verified search engine and AI crawlers. Move that same app to Vercel or Netlify and that pre-rendering stays behind: crawlers get one index.html with an empty root element and have to run your JavaScript to see anything.',
          'Google can render JavaScript, but it does so later and less reliably, and most other crawlers and link previews do not run it at all. Content that loads after a slow API call may never be seen. For a marketing site or content you want found, render it as HTML: pre-render the public routes at build time, or move the public pages to a framework that renders on the server, such as Next.js or TanStack Start.',
        ],
      },
      {
        h: 'Cause 3: every page has the same title',
        p: [
          'A single-page app often ships one title and description for every route, usually the project name or a placeholder. Google then sees many near-identical pages and picks one, or none. Each public page needs its own title, meta description and canonical URL, rendered in the HTML, not only set later by JavaScript. Social networks mostly do not run JavaScript either, so per-page Open Graph tags have to be in the served HTML to get proper link previews.',
        ],
      },
      {
        h: 'Cause 4: no sitemap, or a robots.txt that blocks',
        p: [
          'Lovable creates a robots.txt with new projects, but not always a sitemap. Check that /robots.txt does not disallow your pages, that /sitemap.xml lists every public URL with the right domain, and submit the sitemap in Search Console. Leave logged-in pages (dashboards, settings) out of the sitemap.',
        ],
      },
      {
        h: 'Cause 5: there is nothing for the page to rank for',
        p: [
          'An app\'s sign-in page and dashboard are not search content. If you want to be found, you need public pages written for what people search: what the product does, who it is for, pricing, comparisons and answers to the questions your customers ask. Technical fixes only let Google read those pages; the pages still have to exist.',
        ],
      },
      {
        h: 'A short fix order',
        list: [
          'Publish on your own domain and verify it in Search Console.',
          'Check "View crawled page" for your home page and one inner page.',
          'Give every public route a unique title, description and canonical URL.',
          'Add a sitemap with only public pages, and submit it.',
          'If crawled pages are empty, pre-render public routes or move them to server rendering.',
          'Add pages people would actually search for, and link to them from your home page.',
        ],
      },
      {
        h: 'When to move to Next.js',
        p: [
          'If search traffic matters to the business and the public side of the app is growing (blog, docs, landing pages, programmatic pages), server rendering pays for itself. A common setup is a Next.js site for the public pages and the existing app for signed-in users, sharing the same Supabase backend. Planning that move without breaking what works is the kind of [prototype to production](/services/prototype-to-production/) work I do; the [launch checklist for AI-built apps](/articles/ai-built-app-production-checklist/) covers the rest of what to check before you push for traffic.',
        ],
      },
    ],
  },
  {
    slug: 'supabase-auth-expo-react-native',
    title: 'Supabase Auth in Expo: Magic Links, OAuth and Deep Links',
    description:
      'Set up Supabase sign-in in an Expo React Native app: session storage, magic links and OAuth that open your app, redirect URLs and common mistakes.',
    h1: 'Supabase auth in Expo and React Native: magic links, OAuth and deep links',
    dek: 'Email and password work on the first try. Magic links and Google sign-in are where mobile apps get stuck in the browser. This is the setup that brings users back into the app.',
    published: '2026-12-23T23:50:00+05:00',
    updated: '2026-12-23T23:50:00+05:00',
    readMins: 8,
    keywords: ['Supabase', 'Expo', 'React Native', 'auth', 'deep linking', 'magic link', 'OAuth', 'redirect URL'],
    service: 'mobile-apps-react-native-flutter',
    sections: [
      {
        h: 'Why mobile auth is different',
        p: [
          'On the web, a magic link or an OAuth provider sends the user back to a URL on your site, and the Supabase client reads the session from that URL. A phone app has no URL until you give it one. You need a custom scheme (or universal links) so the operating system knows that a link like myapp://auth-callback belongs to your app, and code that takes the tokens from that link and turns them into a session.',
        ],
      },
      {
        h: '1. Create the client with persistent storage',
        p: [
          'React Native has no localStorage, so give the Supabase client a storage adapter. Turn off detectSessionInUrl, because there is no browser URL to read, and pause token refresh while the app is in the background.',
        ],
        code: {
          lang: 'ts',
          text: '// lib/supabase.ts\nimport \'react-native-url-polyfill/auto\';\nimport AsyncStorage from \'@react-native-async-storage/async-storage\';\nimport { createClient } from \'@supabase/supabase-js\';\nimport { AppState } from \'react-native\';\n\nexport const supabase = createClient(\n  process.env.EXPO_PUBLIC_SUPABASE_URL!,\n  process.env.EXPO_PUBLIC_SUPABASE_KEY!, // the public anon or publishable key, never a secret key\n  {\n    auth: {\n      storage: AsyncStorage,\n      autoRefreshToken: true,\n      persistSession: true,\n      detectSessionInUrl: false,\n    },\n  },\n);\n\nAppState.addEventListener(\'change\', (state) => {\n  if (state === \'active\') supabase.auth.startAutoRefresh();\n  else supabase.auth.stopAutoRefresh();\n});',
        },
      },
      {
        h: '2. Register a scheme and allow its redirect URL',
        p: [
          'Add a scheme to app.json (for example "scheme": "myapp"). Then, in the Supabase dashboard under Authentication, URL Configuration, add the redirect URLs your app will use, such as myapp://** for the built app. While developing in Expo Go the URL looks different (it starts with exp://), so print the value of makeRedirectUri() once and add that too.',
          'If a redirect URL is not on the allow list, Supabase falls back to the Site URL, which is usually your website. That is the most common reason a magic link opens a web page instead of the app. The [localhost redirect article](/articles/supabase-auth-redirect-localhost-production/) explains the Site URL rules in more detail.',
        ],
      },
      {
        h: '3. Turn the incoming link into a session',
        p: [
          'When the app opens from a link, read the tokens from it and hand them to the client. The helper below follows Supabase\'s own Expo example: it reads access_token and refresh_token (which arrive in the URL fragment) and calls setSession.',
        ],
        code: {
          lang: 'ts',
          text: '// lib/auth-links.ts\nimport * as QueryParams from \'expo-auth-session/build/QueryParams\';\nimport { supabase } from \'./supabase\';\n\nexport async function createSessionFromUrl(url: string) {\n  const { params, errorCode } = QueryParams.getQueryParams(url);\n  if (errorCode) throw new Error(errorCode);\n\n  const { access_token, refresh_token } = params;\n  if (!access_token) return null;\n\n  const { data, error } = await supabase.auth.setSession({ access_token, refresh_token });\n  if (error) throw error;\n  return data.session;\n}',
        },
      },
      {
        h: '4. Magic links',
        p: [
          'Send the link with emailRedirectTo set to your app\'s redirect URL, and listen for incoming links. With expo-linking, useLinkingURL() gives you the URL the app was opened with.',
        ],
        code: {
          lang: 'ts',
          text: 'import { makeRedirectUri } from \'expo-auth-session\';\nimport * as Linking from \'expo-linking\';\nimport { useEffect } from \'react\';\nimport { supabase } from \'./lib/supabase\';\nimport { createSessionFromUrl } from \'./lib/auth-links\';\n\nconst redirectTo = makeRedirectUri({ path: \'auth-callback\' });\n\nexport async function sendMagicLink(email: string) {\n  const { error } = await supabase.auth.signInWithOtp({\n    email,\n    options: { emailRedirectTo: redirectTo },\n  });\n  if (error) throw error;\n}\n\nexport function useAuthLinks() {\n  const url = Linking.useLinkingURL();\n  useEffect(() => {\n    if (url) createSessionFromUrl(url).catch(console.warn);\n  }, [url]);\n}',
        },
      },
      {
        h: '5. Google, Apple or GitHub with OAuth',
        p: [
          'Ask Supabase for the provider URL without redirecting, open it in an auth session browser, and pass the URL it returns to the same helper. openAuthSessionAsync closes the browser by itself when it sees your redirect URL.',
        ],
        code: {
          lang: 'ts',
          text: 'import * as WebBrowser from \'expo-web-browser\';\n\nexport async function signInWithGoogle() {\n  const { data, error } = await supabase.auth.signInWithOAuth({\n    provider: \'google\',\n    options: { redirectTo, skipBrowserRedirect: true },\n  });\n  if (error) throw error;\n\n  const result = await WebBrowser.openAuthSessionAsync(data.url ?? \'\', redirectTo);\n  if (result.type === \'success\') await createSessionFromUrl(result.url);\n}',
        },
      },
      {
        h: 'Problems I see most often',
        list: [
          'The link opens the website: the app\'s redirect URL is missing from the allow list, so Supabase used the Site URL.',
          'It works in Expo Go but not in the store build: the exp:// URL is allowed but myapp:// is not, or the other way round.',
          'The user lands in the app but stays signed out: the link opened the app, but nothing read it and called setSession. Check that the listener is mounted on the first screen, including when the app was closed.',
          'The link carries ?code= instead of tokens: the client uses the PKCE flow (flowType: \'pkce\'). Read the code from the URL and call supabase.auth.exchangeCodeForSession(code) instead of setSession.',
          'The link has expired or was already used: email security scanners sometimes open links before the user does. A one-time code that the user types avoids this: put {{ .Token }} in the email template, send it with signInWithOtp, then call verifyOtp with the code and type \'email\'.',
          'Apple rejects the build: if you offer Google or other third-party sign-in on iOS, check App Store Review guideline 4.8 on offering Sign in with Apple or an equivalent option.',
        ],
      },
      {
        h: 'Shared backend, two apps',
        p: [
          'The same Supabase project can serve your web app and your mobile app. Keep one set of RLS policies, add both apps\' redirect URLs, and test sign-in on a real device before you submit. Getting web and mobile to share auth, data and subscriptions cleanly is a large part of the [mobile app work](/services/mobile-apps-react-native-flutter/) I do. The [Neyla case study](/work/neyla-mobile-app/) shows a React Native app I took from architecture to App Store release.',
        ],
      },
    ],
  },
  {
    slug: 'stripe-subscriptions-supabase',
    title: 'Stripe Subscriptions with Supabase: Schema and Sync',
    description:
      'Store Stripe subscriptions in Supabase: tables, RLS, a webhook that upserts the latest state, and the 2025 API change that moved current_period_end.',
    h1: 'Stripe subscriptions with Supabase: the schema and the sync',
    dek: 'Most subscription bugs are not in Stripe. They are in how the app decides whether someone has paid. Here is a small, boring setup that stays correct.',
    published: '2026-12-24T00:00:00+05:00',
    updated: '2026-12-24T00:00:00+05:00',
    readMins: 8,
    keywords: ['Stripe', 'subscriptions', 'Supabase', 'webhooks', 'PostgreSQL', 'RLS', 'Next.js', 'billing'],
    service: 'payments-billing-stripe',
    sections: [
      {
        h: 'The rule: Stripe decides, your database remembers',
        p: [
          'Stripe is the source of truth for who is paying. Your database keeps a copy of the parts your app needs to make decisions quickly: which customer belongs to which user, what plan they are on, whether the subscription is active and when the current period ends. Webhooks keep that copy fresh. The app only ever reads the copy, and only the webhook ever writes it. If you have not set up the webhook route yet, start with [Stripe webhooks in Next.js](/articles/stripe-webhooks-nextjs-supabase/).',
        ],
      },
      {
        h: '1. Two tables',
        p: [
          'Use the Stripe subscription id as the primary key, so receiving the same event twice updates one row instead of creating two. Users can read their own rows; nobody can write them from the browser.',
        ],
        code: {
          lang: 'sql',
          text: 'create table public.billing_customers (\n  user_id uuid primary key references auth.users (id) on delete cascade,\n  stripe_customer_id text not null unique\n);\n\ncreate table public.subscriptions (\n  id text primary key,                      -- Stripe subscription id (sub_...)\n  user_id uuid not null references auth.users (id) on delete cascade,\n  status text not null,                     -- active, trialing, past_due, canceled...\n  price_id text not null,\n  current_period_end timestamptz,\n  cancel_at_period_end boolean not null default false,\n  updated_at timestamptz not null default now()\n);\ncreate index on public.subscriptions (user_id);\n\nalter table public.billing_customers enable row level security;\nalter table public.subscriptions enable row level security;\n\ncreate policy "Users read own billing customer"\non public.billing_customers for select to authenticated\nusing ((select auth.uid()) = user_id);\n\ncreate policy "Users read own subscriptions"\non public.subscriptions for select to authenticated\nusing ((select auth.uid()) = user_id);\n\n-- No insert, update or delete policies: only the server (service role) writes billing data.',
        },
      },
      {
        h: '2. Link the customer when you create Checkout',
        p: [
          'Create (or reuse) the Stripe customer on your server before starting Checkout, store the pair in billing_customers, and put your user id in the subscription metadata. Then every later event can be tied back to a user without guessing from an email address.',
        ],
        code: {
          lang: 'ts',
          text: 'const session = await stripe.checkout.sessions.create({\n  mode: \'subscription\',\n  customer: stripeCustomerId,\n  line_items: [{ price: priceId, quantity: 1 }],\n  subscription_data: { metadata: { user_id: user.id } },\n  success_url: `${origin}/billing?checkout=success`,\n  cancel_url: `${origin}/billing`,\n});',
        },
      },
      {
        h: '3. One function that writes the latest state',
        p: [
          'For customer.subscription.created, updated and deleted, do not apply the change described by the event. Fetch the subscription from Stripe and upsert what it says now. Events can arrive twice or out of order; the current state cannot be out of order.',
          'Note the period end. Since Stripe API version 2025-03-31 (basil), current_period_end is no longer on the subscription. It lives on each subscription item, so older tutorials that read subscription.current_period_end now get undefined. Likewise, an invoice no longer has a top-level subscription field; it is under invoice.parent.subscription_details.subscription.',
        ],
        code: {
          lang: 'ts',
          text: 'import Stripe from \'stripe\';\nimport { createClient } from \'@supabase/supabase-js\';\n\nconst stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);\nconst admin = createClient(\n  process.env.SUPABASE_URL!,\n  process.env.SUPABASE_SERVICE_ROLE_KEY!, // server only\n);\n\nexport async function syncSubscription(subscriptionId: string) {\n  const sub = await stripe.subscriptions.retrieve(subscriptionId);\n  const item = sub.items.data[0];\n  const userId = sub.metadata.user_id;\n  if (!userId) throw new Error(`Subscription ${sub.id} has no user_id metadata`);\n\n  const { error } = await admin.from(\'subscriptions\').upsert({\n    id: sub.id,\n    user_id: userId,\n    status: sub.status,\n    price_id: item.price.id,\n    current_period_end: new Date(item.current_period_end * 1000).toISOString(),\n    cancel_at_period_end: sub.cancel_at_period_end,\n    updated_at: new Date().toISOString(),\n  });\n  if (error) throw error;\n}\n\n// in the webhook route, after verifying the signature:\n// case \'customer.subscription.created\':\n// case \'customer.subscription.updated\':\n// case \'customer.subscription.deleted\':\n//   await syncSubscription((event.data.object as Stripe.Subscription).id);',
        },
      },
      {
        h: '4. Decide access in one place',
        p: [
          'Write one function (or a database view) that answers "does this user have the paid plan?" and use it everywhere: pages, API routes and, if needed, RLS policies on paid features. Treat active and trialing as access. Decide on purpose what past_due means for your product; many apps keep access for a few days while Stripe retries the card.',
        ],
        code: {
          lang: 'sql',
          text: 'create view public.my_plan\nwith (security_invoker = true) as\nselect price_id, status, current_period_end, cancel_at_period_end\nfrom public.subscriptions\nwhere user_id = (select auth.uid())\n  and status in (\'active\', \'trialing\');',
        },
      },
      {
        h: '5. Test the whole loop',
        list: [
          'Use the Stripe CLI to forward events to your local webhook route, and complete a test Checkout.',
          'Cancel from the Stripe customer portal and check that cancel_at_period_end flips and access stays until the period ends.',
          'Use Stripe test clocks to move a test subscription past its renewal date, with a test card that attaches but then declines, and check what the app shows during past_due.',
          'Replay the same event twice and confirm there is still one row.',
        ],
      },
      {
        h: 'Why this stays correct',
        p: [
          'There is one writer, one key per subscription and one function that decides access. That makes billing bugs easy to find, and it makes moving to a new plan structure a change to price ids rather than a rewrite. If your app\'s payments are tangled across pages and client code, that is exactly the [payments and billing work](/services/payments-billing-stripe/) I take on.',
        ],
      },
    ],
  },
  {
    slug: 'supabase-service-role-key-leaked',
    title: 'Supabase Service Role Key Leaked? What to Do Now',
    description: 'Your Supabase service role or secret key was in client code, a public repo or a screenshot. How to rotate it, check for misuse and stop it happening again.',
    h1: 'Your Supabase service role key leaked: what to do now',
    dek: 'The service role key skips every row-level security policy. If it reached a browser bundle or a public repository, treat it as public and act today.',
    published: '2026-12-24T00:10:00+05:00',
    updated: '2026-12-24T00:10:00+05:00',
    readMins: 5,
    keywords: ['Supabase', 'service role key', 'secret key', 'API keys', 'security', 'rotate', 'leak'],
    service: 'auth-security-roles',
    sections: [
      {
        h: 'Why this one matters',
        p: [
          'Your public key (anon or publishable) is meant to be in the browser; row-level security limits what it can do. The service role key, and the newer secret keys that start with sb_secret_, are the opposite: they bypass RLS and can read, change and delete everything. Anyone who has one has full access to your data through the API.',
          'Common ways it leaks: a VITE_ or NEXT_PUBLIC_ environment variable (anything with those prefixes is shipped to the browser), an AI tool that "fixed" a permissions error by swapping in the service key, a .env file committed to a public GitHub repository, or a screenshot in a support thread.',
        ],
      },
      {
        h: '1. Replace the key',
        p: [
          'Supabase has a guide for exactly this, "Rotate a leaked or compromised API key", and it is worth following step by step. In short, for a new-style secret key: create a new secret key under Settings, API Keys, move every server, function and job to it, then delete the leaked one. Deleting cannot be undone, so confirm nothing still uses the old key first.',
          'For a legacy service_role key it takes a few more steps, because the legacy keys come as a pair: create a secret key and move your servers to it, move your browser and mobile apps from the legacy anon key to a publishable key, then disable the legacy keys (which disables anon and service_role together) and revoke the legacy JWT secret by moving to signing keys. Do it in that order, or your app stops working halfway. Supabase notes that secret keys also refuse requests from browsers, which makes this kind of leak less likely next time.',
        ],
      },
      {
        h: '2. Update every place that used it',
        list: [
          'Server environment variables on Vercel, Netlify or your host, then redeploy.',
          'Edge Function secrets in Supabase.',
          'Automation tools (n8n, Make, Zapier), cron jobs and scripts.',
          'Any teammate\'s local .env file.',
        ],
      },
      {
        h: '3. Look for misuse',
        p: [
          'Check the API logs in the Supabase dashboard for requests you do not recognise, especially bulk reads, deletes and requests to auth admin endpoints, from the time the key was exposed. Compare row counts on important tables with your last backup. If you find signs of access to personal data, you may have legal duties to notify users depending on where you and they are; get advice on that early.',
        ],
      },
      {
        h: '4. Fix the reason it leaked',
        list: [
          'The browser should only ever have the public key. If a feature "needs" the service key in the frontend, it needs a server route or Edge Function and an RLS policy instead.',
          'Remove the key from git history if it was committed, but assume it was copied before you did.',
          'Turn on secret scanning and push protection in your GitHub repository settings, so the next leak is caught before it is pushed.',
          'Run the [data exposure check for AI-built apps](/articles/check-supabase-app-exposed-data/), because a leaked key often comes with weak policies.',
        ],
      },
      {
        h: 'Need a hand?',
        p: [
          'Rotating keys in a live app, without breaking sign-in or background jobs, is part of the [auth and security work](/services/auth-security-roles/) I do. The [Supabase RLS checklist](/articles/supabase-rls-checklist/) covers what should protect your data once the key is safe again.',
        ],
      },
    ],
  },
];

/** Newest first, for lists. */
export const articlesByDate = [...articles].sort((a, b) => +new Date(b.published) - +new Date(a.published));

/**
 * Up to `n` other articles for the "Related articles" list: same service first,
 * then the newest of the rest. Keeps internal links topical as the list grows.
 */
export function relatedArticles(a: Article, n = 4): Article[] {
  const others = articlesByDate.filter((o) => o.slug !== a.slug);
  const same = others.filter((o) => o.service === a.service);
  const rest = others.filter((o) => o.service !== a.service);
  return [...same, ...rest].slice(0, n);
}
