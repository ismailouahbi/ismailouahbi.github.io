# Ismail Ouahbi portfolio

React and Vite portfolio with a built-in HTML résumé, project gallery, and community appearances.

## Local development

From this directory:

```sh
npm ci --ignore-scripts
npm run dev
```

The development server uses http://127.0.0.1:8080/.

## Release checks

```sh
npm run typecheck
npm run test:privacy
npm run build
```

The build checks source content, builds both HTML entry points, copies reviewed public assets, and audits every file in dist/. Its output is the complete GitHub Pages artifact.

## GitHub Pages

The workflow lives at .github/workflows/pages.yml in ismailouahbi/ismailouahbi.github.io. The local staging/ directory is the repository checkout; Actions builds from the repository root.

- Production branch is version4, matching the repository's default branch.
- Pull requests and pushes run validation.
- Deployment requires a manual workflow run on version4 with the publish checkbox selected.
- The deployed directory is dist/.
- The expected URL is https://ismailouahbi.github.io/.

Before the first release, review the changes and merge them into version4. In repository Settings → Pages, set the source to GitHub Actions. Then open Actions → Check and deploy portfolio → Run workflow, choose version4, and select publish. The workflow verifies the build before deploying through the github-pages environment. Required reviewers can be configured on that environment.

The deployment setup is prepared on a review branch. Production remains a separate manual workflow action after the changes are merged into version4.

## Reviewed assets

public-assets.json lists the 18 approved assets and their SHA-256 digests. New or changed assets require another content and metadata review, followed by an explicit manifest update. The build rejects an asset whose digest changed and rejects additional files in the final publishing directory.

Private CVs, local exports, the design reference, and legacy asset archives are excluded from the public repository by the repository .gitignore. Legacy case-study entry URLs redirect to the current project gallery.

See PRIVACY-REVIEW.md for findings and the remaining content review.
