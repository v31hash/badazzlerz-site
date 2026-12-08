# Badazzlerz — Ameena & Haniya

Static landing page for https://badazzlerz.venture31.com/

## Files
- `index.html` — the page
- `css/styles.css` — styles
- `images/` — product photos
- `.htaccess` — HTTPS redirect, caching
- `.cpanel.yml` — cPanel Git deployment tasks

## Deploy (cPanel Git Version Control)
1. Push to GitHub: https://github.com/v31hash/badazzlerz-site
2. cPanel > Git Version Control > Create: clone into `/home/venture3/repositories/badazzlerz-site`.
3. Manage > Pull or Deploy > Update from Remote, then Deploy HEAD Commit.
4. `.cpanel.yml` copies the site files to `/home/venture3/badazzlerz.venture31.com/` (the subdomain's document root).

## Orders
- Order buttons open an email to ameena@badazzlerz.venture31.com (make sure this mailbox exists in cPanel).
