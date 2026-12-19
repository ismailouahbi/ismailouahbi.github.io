# Portfolio publication review

## Findings addressed

- The old build copied the entire legacy assets and projects archives, including unused personal photos and six project PDFs. Those archives are now excluded from Git and the deployment artifact. Five old case-study entry URLs receive minimal redirects to the current gallery.
- The original eight-page CV is retained in the ignored local private directory. The public résumé is the HTML page.
- The current source contains no matches for the checked contact-detail and credential patterns. The personal email and mobile number removed during the previous review remain outside the current site.
- Two approved images contained editing metadata. Their metadata was removed without changing decoded image pixels. Original copies are retained in the ignored local private directory.
- Unused sample images, the legacy icon, and the placeholder image are excluded from the release and from Git.
- The approved image set was visually reviewed. It contains the portfolio portrait, conceptual project diagrams, course thumbnails, event photos, and webinar posters.
- The 13-second ENIAC clip was sampled visually across its duration. Its container did not contain title, author, location, or creation-time fields. A full audio and frame-by-frame privacy review has not been performed.

## Automated release safeguards

- Source text is checked for email addresses, phone numbers, contact links, common credential formats, private keys, local user paths, and the employer project identifiers removed during the résumé review. Error messages identify categories and files without printing matching values.
- Binary assets must appear in the reviewed manifest and retain the exact reviewed digest. JPEG and PNG assets must pass the embedded metadata check.
- The final artifact is checked file by file, including files with no visible website link. Unexpected files, hidden environment files, PDFs, source maps, changed assets, missing entry points, and missing HTML resources fail the check.
- GitHub Actions are pinned to verified commit SHAs. The build job has read-only repository permissions. Pages write and identity permissions are confined to the manual deployment job.
- Publishing is disabled by default. A manual workflow run on the production branch must explicitly select the publish input.

## Content retained for the requested next review

The seven earlier experience entries retain their existing dates, organizations, descriptions, and metrics. The SEGULA entry and associated project descriptions use the previously prepared high-level wording. This release preparation does not establish employer or client permission to disclose any particular statement.

Names and faces in user-supplied public event material, public profile links, city-level location, career dates, and educational information remain visible. External YouTube thumbnails and on-demand video embeds remain part of the site.

## Scope and limits

This review covers the current local application, its approved static assets, and the new compiled deployment artifact. Pattern checks and sampled media review cannot guarantee the absence of every form of private information. Git ignore rules affect future additions and do not erase files that were already committed or previously published.

The existing live GitHub Pages site, repository history, and old downloadable URLs have not been removed or comprehensively audited by these local changes. Before publication, finish the requested review of earlier experience entries and confirm the retained event media, including the ENIAC clip's audio.
