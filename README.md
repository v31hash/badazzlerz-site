# Badazzlerz — Ameena & Haniya

Static landing page for https://badazzlerz.venture31.com/

## Files
- `index.html` — the page
- `css/styles.css` — styles
- `images/` — product photos
- `.htaccess` — HTTPS redirect, caching
- `.cpanel.yml` — cPanel Git deployment tasks

## Deploy (cPanel Git Version Control)
1. Push this folder to a GitHub repo.
2. In `.cpanel.yml`, set `CPANEL_USER` and confirm the path matches the subdomain's Document Root.
3. cPanel > Git Version Control > Create > clone the repo (not into the document root).
4. Manage > Pull or Deploy > Update from Remote, then Deploy HEAD Commit.

## Orders
- Order buttons open an email to ameena@badazzlerz.venture31.com (make sure this mailbox exists in cPanel).
