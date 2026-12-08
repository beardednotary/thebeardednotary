# Kit setup for the welcome sequence

The site posts every signup to **Formspree** (your log, with source and referrer) and to a
**Kit form** (which starts the welcome sequence). The Kit part turns on as soon as
`NEXT_PUBLIC_KIT_FORM_ACTION` is set in Vercel. Until then the site behaves exactly as it does now.

## 1. Account and sender settings
1. Create a free Kit account at kit.com.
2. Settings → Email: set the sender name (`Ray from The Bearded Notary`) and a reply-to address
   you actually read. Emails 1 and 4 ask people to reply.
3. Enter a mailing address for the email footer. Kit requires one, and so does CAN-SPAM. A PO box
   or virtual mailbox works.
4. Optional but worth it: verify your domain (Settings → Email → domain authentication) so mail
   sends from `@thebeardednotary.com` and lands in the inbox more often.

## 2. The sequence
1. Send → Sequences → New sequence, named `Welcome`.
2. Add the six emails from `emails/welcome-sequence.md` with these delays: email 1 at 0 days,
   then 2, 4, 7, 10 and 14 days after signup.
3. Use the plain-text template and leave the sequence **unpublished** until step 5 passes.

## 3. The form
1. Grow → Landing Pages & Forms → Create new → Form → any inline style. It's never shown on
   the site; it only receives signups. Name it `Website signup`.
2. In the form's Settings:
   - **Incentive / double opt-in:** turn the incentive email **off**. Otherwise every
     subscriber has to click a confirmation link before email 1 arrives, and many won't. Email 1
     already delivers the download.
3. Create an automation: Automate → Visual Automations → New → "When subscriber joins a form:
   Website signup" → "Add to sequence: Welcome". Publish it.
   (If the free plan allows only one automation, use the sequence's own trigger instead:
   Sequence → Settings → "Subscribe when they join form: Website signup".)
4. Form → Publish → Embed → **HTML**. Copy the URL inside `action="..."`. It looks like
   `https://app.kit.com/forms/1234567/subscriptions`.

## 4. Connect the site
1. Vercel → Project → Settings → Environment Variables → add
   `NEXT_PUBLIC_KIT_FORM_ACTION` = the URL from step 3.4 (Production and Preview).
2. Redeploy. `NEXT_PUBLIC_*` variables are baked in at build time, so a redeploy is required.

## 5. Test before publishing the sequence
1. Sign up on the live site with an address you control.
2. Check it appears in Kit → Subscribers, and that Formspree still logged it.
3. Publish the sequence, then sign up with a second test address and confirm email 1 arrives.

## 6. Existing subscribers (64)
`C:\Users\rayro\Downloads\kit-import-existing-subscribers.csv` has every unique address from
the Formspree export (deduplicated, with the original signup source). It's kept out of the repo
on purpose because it contains subscriber emails.

1. Subscribers → Import → upload the CSV. Map `email`. Optionally create a custom field
   `signup_source` and map that column to it.
2. Add the tag `imported-formspree`, and **do not** add them to the Welcome sequence.
3. Send the one-time broadcast at the bottom of `welcome-sequence.md` to that tag.
