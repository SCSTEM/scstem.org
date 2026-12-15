# Analytics

Two collectors, both loading after `load`: Cloudflare Web Analytics is cookieless; GA4 can set
analytics cookies because `analytics_storage` is granted.

## When it loads, and when it does not

Two gates, and both are load-bearing:

1. **`import.meta.env.PROD`** - the snippet is absent from `pnpm dev` output entirely.
2. **`location.hostname === "scstem.org"`** - evaluated in the browser, first line of the snippet.
   A `*.pages.dev` preview and `staging.scstem.org` serve _production_ builds from real hostnames,
   so gate 1 alone would send every preview deploy's traffic to the live property. This is also
   why the Lighthouse budgets never see `gtag.js`.

Everything else happens inside an `addEventListener("load")`, and `gtag.js` is injected `async`.
Nothing analytics-related is on the critical path, which is what keeps LCP and TBT clean.

**Consent Mode v2 defaults** are set before `config`:

```js
gtag("consent", "default", {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "granted",
});
```

`analytics_storage: "granted"` is the default because this is a US nonprofit with no ad products
and no EEA audience to speak of. Every advertising signal is denied outright rather than left
unset. Adding a banner later means changing these four values and calling `gtag("consent",
"update", …)` - the structure does not have to change.

## Event taxonomy

Every event is a fixed name with no parameters. Nothing a visitor types - names, addresses,
messages, form answers - reaches analytics.

| Event                     | Fires when                                                     |
| ------------------------- | -------------------------------------------------------------- |
| `get_involved_click`      | a link to the Get involved page is clicked                     |
| `interest_form_click`     | a link to the form section of Get involved is clicked          |
| `google_form_click`       | a link that opens the interest form on Google Forms is clicked |
| `donate_click`            | a link to the Donate page is clicked                           |
| `paypal_click`            | a link to the PayPal fundraiser is clicked                     |
| `wishlist_click`          | a link to the wishlist is clicked                              |
| `sponsor_packet_download` | a link to the sponsorship packet PDF is clicked                |
| `directions_click`        | a link to the workspace directions is clicked                  |
| `google_calendar_click`   | a link to Google Calendar is clicked                           |
| `outbound_sponsor_click`  | a sponsor's own site is opened from a card or the strip        |
| `contact_submit`          | the Contact page form is delivered to Slack - not on submit    |
| `sponsor_question_submit` | the Donate page form is delivered to Slack - not on submit     |

One delegated `click` listener on `document` covers the links. It recognizes most of them by
**destination**, from a table `Analytics.astro` builds out of `src/data/site.ts`: a route is named
once in this codebase, and tagging twenty call sites with `data-track` would be a second list to
keep in step with it. A same-site link is matched on its path, trailing slash removed, plus any
hash, so `#form` on Get involved and `/get-involved#form` elsewhere are the same destination and
count as `interest_form_click`, not `get_involved_click`. Any other hashed link counts as a visit
to its page, except a jump within the page already open.
Google Calendar links are matched on their host, because every calendar view builds its own URL.
`data-track` is still read first, for the clicks a URL cannot identify - a sponsor's href is a
per-entry value, so `SponsorCard` and `SponsorStrip` carry `data-track="outbound_sponsor_click"`.

The two inquiry events have no click and no destination, so `ContactForm` dispatches them, and
only after the submission endpoint reports that Slack accepted the message:
`document.dispatchEvent(new CustomEvent(TRACK_EVENT, { detail: "contact_submit" }))`, with the
event name imported from `src/lib/analytics.ts` by both ends. Each form name maps to its event in
`ContactForm`.

**Clicks are interest, not outcomes.** `interest_form_click`, `google_form_click`,
`paypal_click` and `sponsor_packet_download` record that someone went looking for a form, a
donation or the packet, not that they finished. Google Forms responses and PayPal records are the
only source for actual interest-form responses and donations.

**Changes from earlier reporting.** Before the redesign launch, `donate_click` also counted PayPal
clicks, and `contact_submit` also counted Donate page inquiries. Compare those periods against the
sum of `donate_click` and `paypal_click`, or of `contact_submit` and `sponsor_question_submit`.

**To add an event:** a link destination goes in `destinations` in `Analytics.astro`; anything else
dispatches `TRACK_EVENT` with its name. Then add the row above, and decide whether it is a key
event.

## Verifying it

The snippet is gated on the production hostname, so a local check has to pretend to be that host:
build, rewrite the hostname in the emitted snippet to `localhost`, serve with `pnpm preview`, and
watch `dataLayer` after `load` - `["consent","default",{…}]`, `["js",Date]`, `["config",…]` in
that order, then `["event",…]` entries as links are clicked. In production, GA4's **DebugView** is
the equivalent check; `?gtm_debug=x` on a real page turns it on for that session.

## Owner tasks

These need account access this repository does not have.

- **GA4 property review.** Confirm event-data retention (standard GA4 offers 2 or 14 months), an
  internal-traffic filter if the workshop has a static IP, and unwanted-referral exclusions for
  `paypal.com` and `docs.google.com` so a returning donor is not re-attributed to a referral.
- **Key events.** In GA4 → Admin → Events, mark `contact_submit` and `sponsor_question_submit`
  as key events: they are the only confirmed outcomes the site sees. Leave the click events as
  ordinary events, and unmark any that earlier setup made key events.
- **Monthly outcomes.** Read inquiries from the two key events, and the interest-form,
  Google Form, PayPal and sponsor packet events as interest. Count actual interest-form responses in the
  Google Form's Responses tab and actual donations in PayPal's fundraiser records, for the same
  dates.

## The JS budget covers first-party script only

The 35 KB gzipped per-page JS budget (`lighthouserc.json`) excludes analytics: `gtag.js` is about
35 KB on its own. The Lighthouse gate measures the site without GA4 because the hostname check
keeps the tag out of every local run, preview deploy, and CI run. Production adds `gtag.js` after
`load`; check its actual performance on the deployed hostname, because the CI assertions exclude
that third-party transfer and execution.
