# Website owner guide

This site can be maintained without a designer. It is a set of HTML pages plus a small stylesheet and JavaScript file. Ask Codex to make page edits if you do not want to edit the source files directly.

## Get your copy and preview it

Download the `ngo-website-working-build.zip` package and extract it. The extracted `website` folder contains the complete site. Open `website/index.html` in a browser to preview it on your computer. This local preview is not public on the internet.

The inquiry form is intentionally closed in this build: its fields are disabled and it has no form handler. It cannot collect messages locally or when first deployed. Keep it closed until HAG completes the data-protection and privacy steps below. The donation route is also inactive until an approved payment provider is selected.

## Add a public update

1. Open `assets/updates-data.js` in a text editor.
2. Replace `window.siteUpdates = [];` with one or more entries using the example in that file.
3. Use an ISO date such as `2026-12-11`, and choose one category: `news`, `program`, `report`, or `event`.
4. Use a short title and a factual summary. Link only to a public page or approved document.
5. Preview the site and confirm the post, category filter, search, and share link are right.

To share a report, put the approved public file in a `documents/` folder inside `website/`, then set its relative URL in the update entry, for example `documents/annual-report-2026.pdf`. Check that the file contains no private or beneficiary information.

## Update a page

The public copy is in the matching `.html` page. Change it only with confirmed details. Keep the draft banner, `noindex` tags, and deny-all `robots.txt` until every page and launch detail is ready. At launch, remove the indexing blocks so search engines can access the public site.

## Manage inquiries

Before accepting inquiries, register HAG with Ghana’s Data Protection Commission if it is acting as a data controller, appoint and train a Data Protection Supervisor, publish an approved privacy policy, set a retention/deletion period, and decide who may access messages. The DPC states that controllers must register before processing personal data. The current build keeps the form inactive; after these steps, restore Netlify form handling in `enquiry.html`, enable automatic detection, confirm the form appears in the Forms tab, and configure an authorized notification address. Update `thank-you.html` to confirm only successful submissions and set the form’s success redirect. Use the retention schedule to export/delete submissions regularly. See the DPC’s [registration guidance](https://dpc.gov.gh/registration/) and [organization compliance guidance](https://dpc.gov.gh/for-organisations/) and Netlify’s [Forms setup](https://docs.netlify.com/manage/forms/setup/) and [submission-management guidance](https://docs.netlify.com/manage/forms/submissions/).

## Enable online giving

After the organization has an approved payment provider, put the provider’s public HTTPS checkout URL in `assets/site-config.js` as `donationUrl`. Do not put passwords, API keys, or private tokens in website files. The donation page then shows the external giving button; payments remain on the provider’s checkout page.

## Publish an update

After reviewing changes, upload the complete `website/` folder to the existing Netlify project’s deploy area. The domain, hosting account, and notification address should remain under the organization’s control. Follow [`domain-and-hosting.md`](domain-and-hosting.md) for the first setup.
