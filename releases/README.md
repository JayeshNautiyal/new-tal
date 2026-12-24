# Releases

Safe copies of the website zips that were delivered for upload to Hostinger. This folder is not part of the website. Do not upload it.

## v39 (24 Dec 2026): smaller, easier-to-read blog headlines, on top of v38

Built on v38 (the version live after the 24 Dec upload). Only the headline style rule inside the blog pages changes: 423 files (232 blog posts plus their 191 copies in the main folder). No wording, address, link or structured data changes.

- Standard headline: `font-size` 36-68px becomes 28-46px, `line-height` 1.03 becomes 1.1, maximum width 20 characters becomes 36, and balanced line breaks are added so no lone word sits on the last line.
- Long-title headline (77 posts): 34-54px becomes 26-40px, maximum width 24 characters becomes 40.
- Result on a 1440 px laptop: posts whose headline takes 4 or more lines go from 90 to 1. On a 390 px phone: from 100 to 57 (very long titles of up to 133 characters).

Files:
- `talhive_v39_changed_files_only_since_v38_423.zip` holds the 423 changed files. Use it on top of v38.
- `talhive_v39_dec24_v1.zip` is the full site (619 files). `BACKUP_talhive_v39_dec24_v1.zip` is an identical copy.
- To undo, upload the v38 full zip (or just the 423 blog files from it) again.

Noted, not changed: 12 posts use a short category label as their only H1 and show the full title as a styled paragraph (the other 220 posts use a real H1 for the title).

## v38 (24 Dec 2026): the CEO's answers applied, on top of v37

Built on v37. 546 files change: 545 page files (354 distinct pages, because each blog post also has a copy in the main folder; one stray preview file is untouched) and `robots.txt`. `.htaccess` is not touched. No page address, redirect or status code changes (tested locally on 1,213 addresses).

What changes (from the CEO's answers sheet):
- Q1: the "2018 - Operations Begin" timeline on the homepage and About page becomes 2016.
- Q2/Q3: the invoice summary says the second payment is due when the selected candidate accepts the offer; the final balance is due after the candidate completes 30 days in role (hire and city pages, executive search page, homepage "three stages", fees article).
- Q4: the 90-day replacement guarantee covers every placement (homepage FAQ, 5 country pages, 12 process boxes).
- Q5: "senior hires closed" replaces "placements", "closes" and "senior closes" for the 1,200+ figure.
- Q6: Talhive's own case-study figures say "average time to accepted offer".
- Q7: one region list, "US, UK, Canada, Europe (including DACH) and APAC" (297 pages; the Readiness Guide pop-up text is shared on 234 of them).
- India Team Build: pod hires use the same start / offer acceptance / 30 days after joining milestones.
- Embedded RPO: a monthly engagement fee with a minimum engagement of three months, no separate fee per hire (13 pages).
- Q12: `robots.txt` gets `Content-Signal: search=yes, ai-input=yes, ai-train=no`.

Not changed: Q8, Q9, Q10, Q11, Q13 (no change needed), the stray `PREVIEW_backend-engineers-india.html`, the 91 template "Can [country] company hire..." posts' own region lines.

Files:
- `talhive_v38_dec24_v1.zip` is the full site (619 files). `BACKUP_talhive_v38_dec24_v1.zip` is an identical copy.
- `talhive_v38_changed_files_only_since_v37_546.zip` holds the 546 files that differ from v37. Use it only if v37 (or everything up to v37) is what is live.
- `talhive_v38_changed_files_only_since_shared_zip_551.zip` holds the 551 files that differ from `talhive_v29_dec21_v1.zip` (the shared working version), without `.htaccess`. It brings a site that is on the shared zip fully up to v38, apart from the `.htaccess` redirects of v34 (upload those separately, see v34).
- To undo, upload the previous full zip (v37 or the shared zip) again, or restore `robots.txt` and the pages from it.

## v37 (23 Dec 2026): llms.txt added, on top of v36

One new file, `llms.txt`: a short plain-text summary of the site for AI tools (52 links, no fee or guarantee wording, ASCII only). No existing file changes.

- `talhive_v37_llms_txt_only.zip` contains only `llms.txt`. Upload it on its own. To undo, delete `llms.txt` from `public_html`.
- `talhive_v37_dec23_v1.zip` is the full site (619 files), everything up to v36 plus `llms.txt`. `BACKUP_talhive_v37_dec23_v1.zip` is an identical copy.

## v36 (23 Dec 2026): clean sitemap with 17 pages added, on top of v35

Built on v35. Only `sitemap.xml` changes. The "priority" and "change frequency" lines (ignored by Google) are removed from all 265 entries, the list is sorted A to Z, every existing entry keeps its date, and 17 real pages are added (297 in total): the Legal page, the "all countries" page, the 7 country pages and the 8 single-country "Can a [country] company hire in India?" posts. The 91 country-by-role template posts are not added.

- `talhive_v36_sitemap_only.zip` contains only `sitemap.xml`. It fits whichever version is live (the old sitemap is identical in v26, the shared zip and v35).
- `ROLLBACK_sitemap_before_v36.zip` contains the previous `sitemap.xml`.
- `talhive_v36_dec23_v1.zip` is the full site (618 files), everything up to v35 plus the new sitemap. `BACKUP_talhive_v36_dec23_v1.zip` is an identical copy.

After uploading, submit `sitemap.xml` again in Google Search Console (Sitemaps).

## v35 (22 Dec 2026): keyword insertions and three cleanups, on top of v34

Built on v34. 42 pages change (44 files, because two articles also have a copy in the main folder).

- 77 keywords from `Talhive_Keyword_Map_Simple_2026-12-22.xlsx` ("Keywords To Add") inserted: 53 new FAQ questions, 14 additions to existing answers, 4 new article headings with a paragraph, 2 extended headings, 2 sentences on pages with no FAQ list, and 4 title tags. Nothing touches an H1 or the text under it. No fee, payment or guarantee wording was added. One row ("pre employment leadership assessment") was skipped because it does not fit that page.
- Hidden FAQ data removed from `/assessment` and the GCC playbook (they have no visible FAQ).
- Four role pages: "a Android / a ML / a AI product / a engineering leadership search" corrected to "an ...".
- Kochi page: one of the two identical "What roles does Talhive recruit for in Kochi?" questions removed.

Files:
- `talhive_v35_changed_files_only_476.zip` holds the 476 page files that differ from `talhive_v29_dec21_v1.zip` (the shared working version). It does not contain `.htaccess`, which is uploaded separately (see v34).
- `talhive_v35_dec22_v1.zip` is the full site (618 files), including the v34 `.htaccess` redirects. `BACKUP_talhive_v35_dec22_v1.zip` is an identical copy.

## v34 (22 Dec 2026): five old addresses redirect to the correct ones, on top of v33

Five pages that opened at two addresses now redirect the old address to the correct one: Loopio, Arya AI and Ketteq case studies, and the Som Nautiyal and Pratik Mokashi author pages. The only file that changes is `.htaccess` (6 lines added).

- `talhive_v34_htaccess_only_redirects.zip` contains only `.htaccess`. Upload it on its own, because `.htaccess` was part of the upload that caused the blog 404 problem. It fits whichever version is live (the file is identical in v26, the shared zip and v33).
- `ROLLBACK_htaccess_before_redirects.zip` contains the current `.htaccess`. Extract it to undo.
- `talhive_v34_dec22_v1.zip` is the full site (618 files), everything in v30 to v33 plus the redirects. `BACKUP_talhive_v34_dec22_v1.zip` is an identical copy.

## v33 (22 Dec 2026): blog pages no longer wait for fonts, on top of v32

Built on v32. On the 424 blog pages (232 posts in `blog/`, 191 copies in the main folder and the blog list page) one duplicate, render-blocking Google Fonts request is deleted. The page-friendly (non-blocking) request stays. The 161 city, role and service pages were already fine and are untouched.

- `talhive_v33_dec22_v1.zip` is the full site (618 files). It contains everything in v30, v31 and v32.
- `BACKUP_talhive_v33_dec22_v1.zip` is an identical copy.
- `talhive_v33_changed_files_only_436.zip` holds the 436 files that differ from `talhive_v29_dec21_v1.zip` (the shared working version). It is safe whether or not v30, v31 or v32 was uploaded.

## v32 (22 Dec 2026): US city page data on top of v31

Built on v31. The 10 US city pages (New York, Chicago, Atlanta, Miami, San Francisco, Austin, Los Angeles, Boston, Denver, Seattle) no longer tell Google that Talhive has a local office there. The hidden data now describes a service for companies in that city. Visitors see no difference (10 files).

- `talhive_v32_dec22_v1.zip` is the full site (618 files). It contains everything in v30 and v31.
- `BACKUP_talhive_v32_dec22_v1.zip` is an identical copy.
- `talhive_v32_changed_files_only_435.zip` holds the 435 files that differ from `talhive_v29_dec21_v1.zip` (the shared working version). It is safe whether or not v30 or v31 was uploaded.

## v31 (22 Dec 2026): title typo fixes on top of v30

Built on v30 (your shared zip plus the author split). Fixes "Ai Engineers", "A Cto Or Vp", "IDTA and IDTA", "Can a APAC" and "varies by country" in 31 blog posts and their copies, the blog list card and one sentence on the APAC companies page (64 files).

- `talhive_v31_dec22_v1.zip` is the full site (618 files). It contains everything in v30.
- `BACKUP_talhive_v31_dec22_v1.zip` is an identical copy.
- `talhive_v31_changed_files_only_425.zip` holds the 425 files that differ from `talhive_v29_dec21_v1.zip` (the shared working version). It is safe whether or not v30 was uploaded.

## v30 (22 Dec 2026): blog authors split between Som and Pratik

Built on `talhive_v29_dec21_v1.zip` (the working version you shared: v28 plus the 3 server edits). Only the 232 blog posts and their 191 root copies change (423 files): 116 posts for Som Nautiyal, 116 for Pratik Mokashi, none under "Talhive".

- `talhive_v30_dec22_v1.zip` is the full site (618 files).
- `BACKUP_talhive_v30_dec22_v1.zip` is an identical copy.
- `talhive_v30_changed_files_only_423.zip` holds only the 423 changed files.

## Withdrawn: the v29 files dated 22 Dec

Uploading `talhive_v29_dec22_v1.zip` made the blog pages return 404 on Hostinger, and it was rolled back. The cause is not known. Do not upload the v29 (22 Dec) files. They are kept only for diagnosis. v30 does not include the v29 safety headers, sitemap change, title fixes or US city page change.

## Earlier 22 Dec build (WITHDRAWN, see above): v29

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
