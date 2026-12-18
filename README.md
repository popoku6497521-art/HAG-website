# NGO website working build

This folder contains the first working, dependency-free website structure. It is a real multi-page static site, but it is **not ready to publish** until the outstanding organizational and contact details are confirmed.

## Name and descriptor

Write the full organization name as **HAKAM ASSOCIATES - GHANA**. Use **HAG** as its short form or monogram. The descriptor shown beneath the name is **Centre for Collaborative Agricultural Research and Community Development**. The emblem pairs an emerging plant with open research pages and three connected partnership points; the website's sunrise and cultivated field lines echo the motto, “Evidence in Action. Community in Motion. Livelihoods in Bloom.”

## Pages

- `index.html` — mission, focus, and primary actions
- `about.html` — background, people, and approach
- `programs.html` — planned focus areas, clearly marked as not yet piloted
- `impact.html` — intended measures and verified progress when available
- `governance.html` — registration, leadership, accountability, and policies
- `contact.html` — official contact details and partnership route
- `enquiry.html` — funding, partnership, volunteer, donation, and community inquiry form
- `get-involved.html` — tailored support pathways that preselect the inquiry topic
- `donate.html` — secure external donation path, activated by a public provider URL
- `thank-you.html` — current inquiry-form closure status; update it to a receipt confirmation only when form handling is active
- `updates.html` — searchable and filterable updates feed
- `privacy.html` — pre-launch privacy notice draft for the inquiry form and planned hosting
- `404.html` — branded page for missing URLs

Use [`organization-brief.md`](organization-brief.md) to gather facts for the public pages. The wider organization setup is tracked in [`NGO-launch-roadmap.md`](NGO-launch-roadmap.md).

For ongoing, nontechnical maintenance, see [`owner-guide.md`](owner-guide.md).

The current deployment approach is documented in [`domain-and-hosting.md`](domain-and-hosting.md). Google Domains is no longer a registrar for new registrations; existing Google Domains are managed through Squarespace. A domain bought through Squarespace can still point to the HAG website hosted on Netlify. The domain guide includes the connection steps.

## Before launch

1. HAG has confirmed it is not yet registered and plans to register soon. Registration jurisdiction and exact legal name still need confirmation. No activities have been piloted; upcoming activities are being developed, and target sub-regions are still being identified. The public email is forthcoming. The preferred domain ending is `.org`.
2. Confirm all outstanding details. Do not publish unverified impact, partner, registration, or funding claims.
3. Add approved leadership biographies, contact details, photos with permission, and public policies where available.
   Social media links are intentionally omitted until HAG creates its official account(s) and assigns someone to monitor them.
4. Check the full-name candidate `hakamassociatesghana.org` for live availability and first-year/renewal pricing before purchasing. The `.org.gh` option has Ghana registration eligibility requirements; see `domain-and-hosting.md`. Keep the registrar account under organization control or an authorized founder account with a handover plan.
5. Select hosting and connect the domain. Remove the draft `noindex` metadata only when the site is ready to be public.
6. Before collecting inquiries, confirm HAG’s data-controller status, complete applicable Ghana Data Protection Commission registration, appoint and train a Data Protection Supervisor, approve the privacy policy, and set retention/deletion and access controls. Only then enable Netlify form detection and notifications; update `thank-you.html` to confirm successful submission and set the success redirect.
7. Add an approved payment provider before enabling online donations; the giving button stays inactive until a verified HTTPS checkout link is configured.

## Preview and hosting

Open `index.html` in a browser for a local preview. This is a dependency-free static site with no build step; a static hosting provider can publish the folder directly. HAG’s core identity and broad mission are filled in. The site accurately states that registration is pending and activities have not yet been piloted. Confirm the registration jurisdiction, legal identity, public email, governance details and policies before launch; target sub-regions are still being identified.

The inquiry form can use Netlify Forms only after deployment and completion of HAG’s privacy and data-protection prerequisites. Keep form detection disabled until then. Netlify Forms stores submissions in the site account; manage and delete personal information under HAG’s approved retention schedule. It will not send submissions from a local file preview.

The donation button reads the public `donationUrl` setting in `assets/site-config.js` and accepts only HTTPS links. Set it only after the organization has an approved payment provider and has checked the resulting checkout page. Never put payment secrets or private keys in that file.

Approved public updates are maintained in `assets/updates-data.js`; the page supports text search, category filters, and shareable links, and shows an honest empty state until entries are added. The file contains the entry format to follow.

This build intentionally has no external fonts, tracking scripts, stock photos, embedded payment processing, or invented organization details.

The draft also includes a deny-all `robots.txt` and basic security headers for the recommended Netlify deployment. Both should be reviewed during launch; the robots file must be changed to allow indexing when the website is ready to be public. Netlify documents `_headers` as a supported static-site configuration file in its [custom headers guide](https://docs.netlify.com/manage/routing/headers/).

The current inquiry page does **not** submit or store messages: its fields are disabled, and it has no Netlify form-handling attributes or honeypot field. Do not enable Netlify form detection now. After HAG completes the privacy and data-protection steps above, restore form handling in `enquiry.html`, enable detection in Netlify, confirm the form appears in the Forms dashboard, and configure an approved notification recipient. See [Netlify Forms setup](https://docs.netlify.com/manage/forms/setup/) and [submission management](https://docs.netlify.com/manage/forms/submissions/).
