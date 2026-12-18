# Domain and hosting plan

**Status:** preparation only. No account, domain, or public deployment has been created.

## Recommended first launch

### Domain provider versus website host

A **domain** is the public web address; **hosting** stores and serves the website files; **DNS** connects the address to the host. Google Domains is no longer available for new registrations. Google Domains registrations moved to Squarespace, where existing customers now manage their domains. A new `.org` domain can be registered through Squarespace Domains or another registrar; Squarespace domain service does not require using Squarespace website hosting. For HAG, the proposed pairing is a registrar of HAG’s choice for the `.org` address and Netlify for the prepared website. See [Squarespace’s Google Domains migration guidance](https://support.squarespace.com/hc/en-us/articles/17131164996365-About-the-Google-Domains-migration-to-Squarespace) and [Squarespace Domains](https://domains.squarespace.com/google-domains).

If HAG already registered a domain using Google Domains, sign in to Squarespace with the Google account previously used for that domain. If choosing Google Sites as the website host instead, the existing custom-built site would need to be recreated in Google Sites.

### Google Sites or Netlify?

| | Google Sites | Netlify |
|---|---|---|
| What it does | A visual, no-code website editor with hosting included. | Hosts the HTML, CSS and JavaScript website files already prepared for HAG. |
| Main advantage | Easier for a non-technical owner to edit pages directly. | Keeps the current custom-designed website; upload the `website/` folder without rebuilding it. |
| Main trade-off | HAG would need to recreate this design and its page features inside Google Sites. | Page changes are made in the files and redeployed; it is not a visual page editor. |
| Custom domain | Supported. Connect a domain you own; work or school accounts may need their administrator. | Supported, with SSL/HTTPS included. Netlify displays the exact DNS instructions for the domain. |

**Recommendation for the current build:** use Netlify because the HAG website is already a custom static site. Netlify is not the only possible host; Google Sites is a reasonable choice if HAG would rather rebuild the site in a no-code editor and edit pages without changing files. Google’s guidance supports connecting a third-party domain to a published Google Site; account requirements can differ for personal versus work or school accounts. See [Google Sites custom-domain instructions](https://support.google.com/sites/answer/9068867?hl=en), [Netlify manual publishing](https://docs.netlify.com/manage/projects/add-new-project/), and [Netlify custom domains](https://docs.netlify.com/manage/domains/configure-domains/bring-a-domain-to-netlify/).

### Expected cost

- **Domain:** a `.org` registration is a yearly cost. Squarespace currently lists common `.org` domains at **US$20 per year**; the exact checkout price, currency conversion, taxes and renewal rate must be checked before buying. See [Squarespace’s domain pricing FAQ](https://support.squarespace.com/hc/en-us/articles/205812208-Squarespace-domains-FAQ).
- **Netlify hosting:** its current Free plan is **US$0 per month**, has a 300-credit monthly limit, and includes custom domains and SSL. Domain registration is separate. Paid plans currently start at US$9/month, but HAG does not need to choose a paid plan just to publish this small static site; review limits before accepting traffic or adding features. See [Netlify pricing](https://www.netlify.com/pricing/).
- **Google Sites:** the domain still costs money. Google Sites supports a custom domain, but Google’s help flow may direct a new domain purchase through Google Workspace; check the account-specific requirements and subscription cost before choosing this route.

DNS connection is normally configuration: the registrar holds the address, and its DNS settings tell browsers which host serves the site. The host supplies the exact values to enter. Do not guess record values. If HAG later uses domain-based email, preserve the email provider’s DNS records when connecting the website.

### Getting listed in search engines

Registering a domain does not automatically put the website in Google, Bing, or other search results. The site must be publicly reachable and allow crawling. HAG’s current files intentionally use `noindex` and a deny-all `robots.txt`, so they will need to be changed at launch. Then we can submit a sitemap and verify the site in Google Search Console and Bing Webmaster Tools. Search engines decide when and whether to index pages; Google says indexing can take days to weeks and is not guaranteed. See [Google’s indexing guidance](https://developers.google.com/search/help/crawling-index-faq) and [Bing sitemap guidance](https://www2.bing.com/webmasters/help/sitemaps-3b5cf6ed).

The current website is plain HTML, CSS, and JavaScript with no build step or server. Its inquiry page displays disabled fields and has no Netlify form handler, so it cannot collect submissions. Do not enable Netlify form detection until the privacy and data-protection prerequisites in Step 5 are complete. Online donation processing is not connected; a secure external giving URL can be set in `assets/site-config.js` after HAG has an approved provider. Netlify's current Free plan is listed at $0 per month, includes 300 monthly usage credits and custom domains, and permits one team member; domain registration and renewal are separate costs. On new credit-based accounts, projects start private until shared. Check current plan limits and site visibility before inviting partners or accepting inquiries. See [Netlify's drag-and-drop publishing guide](https://docs.netlify.com/manage/projects/add-new-project/) and [current pricing and plan details](https://www.netlify.com/pricing/).

The domain registration fee is separate from hosting and varies by domain ending and registrar. Compare the first-year and renewal price before purchasing. The organization should control the registrar account, recovery email, and renewal reminders.

### Domain candidates for HAG

- **Preferred ending:** `.org`, as requested by HAG. First candidate: `hakamassociatesghana.org`, subject to confirming the exact legal/public name and live availability. Check registration records with [ICANN Lookup](https://lookup.icann.org/) and confirm availability and final pricing in the selected registrar’s checkout before paying. As a price reference, CloudHost Ghana currently lists `.org` at **GHS 170 to register and GHS 260 to renew**; check the checkout total and account terms before deciding, and compare other registrars. See [CloudHost Ghana's domain pricing](https://www.cloudhostgh.com/domain) and [Public Interest Registry’s .org page](https://pir.org/our-domains/org-domain/), which links to .org registrars. Do not treat a failed lookup or an unavailable lookup page as proof that the name is free.
- **Ghana-specific option:** `hakamassociatesghana.org.gh`. The published `.gh` registration policy requires the registrant and administrative-contact legal entities to be registered in Ghana, supporting company documents, and an administrative contact resident in Ghana. HAG’s legal registration status still needs confirmation, so confirm eligibility with an accredited registrar before relying on this option. See the [GH Registry policy](https://www.nic.gh/documents/GH_Registration_Domain_Name_Policy.pdf) and [official registrar list](https://web2.nic.gh/registrars.html).

For a first launch aimed at international partners, check the full-name `.org` candidate first. If HAG later wants a Ghana-specific domain and qualifies, compare the cost of adding `.org.gh`. Do not purchase either name until HAG confirms the spelling, legal-name availability, registrar, and renewal budget.

## Launch sequence

1. **Confirm the name.** Check the planned legal name with the correct registry once the registration country is known. Then check the desired domain endings and spelling. Do not buy a domain for an unconfirmed name.
2. **Register the domain.** Google Domains no longer accepts new registrations. Choose a registrar that accepts the organization’s country and payment method, such as Squarespace Domains or another provider. If HAG already had a Google Domain, manage it through Squarespace. Register the new domain to an organization-controlled account or an authorized founder account with a clear handover plan. Turn on multi-factor authentication and automatic renewal where appropriate.
3. **Create the hosting account.** Use an inbox controlled by the organization or its authorized maintainer. Keep account recovery access documented; never put passwords in the website files or send them in chat.
4. **Deploy the site.** Sign in to the HAG-controlled Netlify account at [Netlify login](https://app.netlify.com/login), then open [Netlify Drop](https://app.netlify.com/drop) or choose **Projects → Add new project → Deploy manually**. Upload the `website/` folder that contains `index.html` (not just the ZIP file). Review the generated `netlify.app` preview first. New projects may be private by default; share or make the site public only when HAG is ready. To publish updates later, upload the revised `website/` folder from the project's Deploys page. Netlify notes that its newer dashboard may call projects “apps” and place settings under **Manage**.
5. **Prepare and enable the inquiry form only after privacy readiness.** Ghana’s DPC says data controllers must register before processing personal data and that controllers should appoint and train a Data Protection Supervisor and publish a privacy policy. HAG must confirm its legal identity and controller status, complete applicable registration, approve a privacy notice, set a retention/deletion schedule, restrict access, and document security, rights-request, breach-response, and international-transfer arrangements before the form can collect inquiries. The current build keeps the form fields disabled and omits Netlify form detection. Once ready, restore the form handling attributes in `enquiry.html`, enable Netlify form detection, confirm it detects `partner-enquiry`, configure an authorized notification recipient, update `thank-you.html` to confirm actual successful submissions, set the success redirect, and test with non-sensitive sample data. Netlify says PII submissions should be actively managed and deleted regularly, so apply HAG’s approved retention schedule in the Forms dashboard. See the DPC’s [registration guidance](https://dpc.gov.gh/registration/) and [organization compliance guidance](https://dpc.gov.gh/for-organisations/), plus Netlify’s [Forms setup](https://docs.netlify.com/manage/forms/setup/) and [submission-management guidance](https://docs.netlify.com/manage/forms/submissions/).
6. **Attach the domain.** Add the chosen domain in the Netlify project’s domain settings before changing DNS. Netlify supports either Netlify DNS or an external DNS provider; its documentation recommends Netlify DNS for simplified management. If email or other services already use the domain, preserve their DNS records before switching nameservers.
7. **Connect DNS and HTTPS.** Follow the current records shown in the hosting dashboard. Netlify automatically provisions and renews a certificate after it can validate the domain. Set one primary version (for example, the root domain or `www`) and redirect the other to it. Netlify says DNS changes commonly take 24–48 hours to propagate worldwide and can occasionally take up to 72 hours; see its [domain setup guide](https://docs.netlify.com/manage/domains/get-started-with-domains/).
8. **Make the site public.** Confirm all organization facts, contact and privacy details; set `donationUrl` only if an approved secure giving provider is ready; remove the draft banner and `noindex` tags; update `robots.txt` to allow indexing; set the real site title and domain metadata; and review the live pages before sharing the address.

Netlify's current guides cover [domain setup](https://docs.netlify.com/manage/domains/get-started-with-domains/), [automatic HTTPS certificates](https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/), and [manual deploys](https://docs.netlify.com/manage/projects/add-new-project/). These steps can change, so use the dashboard's live DNS instructions rather than copying old record values.

## Ongoing maintenance

- Keep the domain registrar account, hosting account, and any email service under organization control.
- Keep two trusted people informed about account recovery and renewal dates, even if only one person manages the free hosting account.
- Review domain renewal and hosting-plan terms annually.
- Keep a copy of the website files and approved public documents outside the hosting account.
- Update by making changes to the local website folder and uploading the whole folder as a new deploy.
- Add donations, forms, analytics, or mailing lists only after choosing providers and updating the privacy notice to match the actual data flows.

This is a launch runbook, not a domain purchase or hosting account. We can use it step by step once the organization name, registration country, and preferred domain are settled.
