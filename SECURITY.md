# NEXUS security model and operational limits

## Important deployment facts
NEXUS is a static GitHub Pages site. It has no application server or database to protect, and browser JavaScript cannot secure the GitHub repository, prevent changes by authorised GitHub collaborators, inspect server traffic, or stop attacks against GitHub infrastructure. No client-side simulation can make a public site impossible to alter.

## Seven-layer educational simulation
`nexus-core.js` applies a local synthetic event to all seven OSI reference layers:
1. Application — simulator identity and permitted action.
2. Presentation — malformed synthetic payload handling.
3. Session — simulated session expiry.
4. Transport — synthetic transfer-size checks and labelled database-snooping/export scenarios.
5. Network — fictional route allow-list.
6. Data Link — synthetic frame integrity.
7. Physical — synthetic bitstream integrity.

The simulated database-snooping event is a fictional label. NEXUS does not contain a database, intercept real data, inspect actual transfers, monitor visitors, or transmit packets. The existing bitstream simulator sends no data to the WWW.

## Actual protections to configure outside this static website
- Keep GitHub two-factor authentication or passkeys enabled.
- Limit repository write/admin access to trusted accounts.
- Protect `main` with a ruleset: require pull requests, required status checks, block force pushes and deletion, and restrict bypass.
- Review GitHub Actions permissions and third-party actions; use minimal token permissions.
- Enforce HTTPS for GitHub Pages.
- Keep a separate backup or mirror and review commit history.
- Do not put credentials, API tokens, private keys, or database secrets in this public repository.

## Search indexing
`robots.txt` points crawlers to `sitemap.xml`. Submitting the sitemap in Search Console is a discovery hint, not a guarantee of indexing. Search Console ownership verification and Bing Webmaster Tools verification must be completed in their respective accounts.
