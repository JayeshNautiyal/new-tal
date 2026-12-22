# Releases

Safe copies of the website zips that were delivered for upload to Hostinger. This folder is not part of the website. Do not upload it.

## The current, correct version (22 Dec 2026)

- `talhive_FINAL_consolidated_dec22.zip` is the main zip: the complete website, 617 files.
- `BACKUP_talhive_FINAL_consolidated_dec22.zip` is a byte-for-byte identical backup copy.
- `MANIFEST_talhive_FINAL_consolidated_dec22.csv` lists every file with its size, SHA-256 fingerprint and where it came from.

It is built from three layers:
1. v28, as uploaded on 21 Dec (538 files unchanged).
2. Three files that were edited directly on the Hostinger server after v28 and are kept exactly as found: `assets/th-track.js` (mailto fallback), `engineering-ai-hiring.html` and `founding-engineers-india.html`.
3. The four v29 changes approved on 22 Dec (76 files): title typo fixes, US city page schema, safety headers in `.htaccess`, and the clean sitemap.

Left out on purpose (they exist on the server but are not part of the website): `leads.log`, `events.log`, `.ratelimit.json`, the old `talhive_v25` and `talhive_v26` zips, and `PREVIEW_backend-engineers-india.html`.

## History

`talhive_v19` to `talhive_v28` are older releases kept for history. v27 was withdrawn. A v29 that was built on 22 Dec before the server edits were found was withdrawn and replaced by the consolidated zip above.

## The files in the repository root

The website files in the repository root (about 298 files, including `admin/`, `india/`, `hire/`, `_redirects`, `components.js`) are an old November copy of the site. They do not match what is live. The live website is defined by the zips in this folder, not by the repository root.
