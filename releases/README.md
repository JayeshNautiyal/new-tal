# Releases

Safe copies of the website zips that were delivered for upload to Hostinger. This folder is not part of the website. Do not upload it.

## The current, correct version: v29 (22 Dec 2026)

- `talhive_v29_dec22_v1.zip` is the main zip: the complete website, 617 files.
- `BACKUP_talhive_v29_dec22_v1.zip` is a byte-for-byte identical backup copy.
- `talhive_v29_changed_files_only_dec22.zip` holds only the 76 files that differ from what is live today (the live site = v28 plus the 3 server edits). Extracting it over the live site gives exactly the full v29.
- `ROLLBACK_before_v29_live_today_76_files_dec22.zip` holds those same 76 files as they are live today. Extract it over the site to undo v29.
- `Talhive_Version_History_v19_to_v29.xlsx` lists every version and what changed.
- `MANIFEST_talhive_v29_dec22_v1.csv` lists every file with its size, SHA-256 fingerprint and where it came from.

It is built from three layers:
1. v28, as uploaded on 21 Dec (538 files unchanged).
2. Three files that were edited directly on the Hostinger server after v28 and are kept exactly as found: `assets/th-track.js` (mailto fallback), `engineering-ai-hiring.html` and `founding-engineers-india.html`.
3. The four v29 changes approved on 22 Dec (76 files): title typo fixes, US city page schema, safety headers in `.htaccess`, and the clean sitemap.

Left out on purpose (they exist on the server but are not part of the website): `leads.log`, `events.log`, `.ratelimit.json`, the old `talhive_v25` and `talhive_v26` zips, and `PREVIEW_backend-engineers-india.html`.

## History

`talhive_v19` to `talhive_v28` are older releases kept for history. v27 was withdrawn. An earlier v29 built on 22 Dec before the server edits were found was withdrawn; the v29 above replaces it.

## The files in the repository root

The website files in the repository root (about 298 files, including `admin/`, `india/`, `hire/`, `_redirects`, `components.js`) are an old November copy of the site. They do not match what is live. The live website is defined by the zips in this folder, not by the repository root.
