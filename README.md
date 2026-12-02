# George Staines | Engineering portfolio

An Astro and TypeScript portfolio with static pages, Markdown case studies and a manual GitHub Pages release workflow.

## Run locally

Use Node **24.22.3** and pnpm **11.25.0**. Run the commands from this directory.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local portfolio](http://127.0.0.1:4321/). The development server binds to loopback. Local review material, when available in this checkout, is shown only in preview and stays out of Git. A checkout containing just the public site source has the home, projects, about, CV and contact pages, with project pages added as content is approved.

```sh
pnpm check
pnpm build
pnpm check:links
pnpm preview
```

Use the same `PORTFOLIO_BASE` for the build and link check to exercise a Pages project path, such as `/Portfolio`. With no base, the site runs at `/`.

## Maintain the content

- Add an approved case study under `src/content/projects/`, using a lowercase, hyphenated filename for its URL slug. See [the case study guide](docs/case-studies.md).
- Add cleared, optimised images under `public/images/` and reference them in a project’s `image` field, with a caption, dimensions and descriptive alt text.
- Set a project’s `sourceCode.url` to its public GitHub repository or the directory containing the relevant code. Use `sourceCode.label` when the link covers only part of the project. Verify the destination in a signed-out browser before release.
- Add approved professional contact links in `src/lib/site.ts`. To enable the PDF download, place the reviewed PDF at `src/content/george-staines-cv.pdf` and set `cvApproved` there.
- Use `pnpm check`, `pnpm build` and `pnpm check:links` after editing. Check screenshots and keyboard navigation if the layout changes.

## Publish an approved release

The Pages workflow runs only when manually dispatched from the default branch and the confirmation input is selected. Build and deployment are separate jobs. The Pages configuration action supplies the origin and base path automatically for account sites, project sites and future custom domains.

1. Review the proposed Markdown, links, PDF and media before adding them to the public repository. Include at least one approved featured project.
2. Enable **GitHub Actions** as the Pages source in the target repository’s **Settings → Pages**. Use the `github-pages` environment for deployment restrictions.
3. Merge the approved source and content through the repository’s normal review process. Run **Publish approved portfolio** on the default branch and select the confirmation checkbox.
4. Verify the URL returned by the deploy job, including a directly opened project route and the CV link if enabled.

To rehearse release locally in a clean checkout with approved content, use the environment variables below. The values shown are the project-site example. For an account site, set the base to `/`.

```powershell
$env:PORTFOLIO_RELEASE_APPROVED = 'yes'
$env:PORTFOLIO_ORIGIN = 'https://gstaines199.github.io'
$env:PORTFOLIO_BASE = '/Portfolio'
pnpm build:release
pnpm check:links --release
```

Release output is written to `dist/`. Review output is written to `.preview-dist/` and marks all pages `noindex`. A project Pages site does not control the domain-root robots file. The site also sets index directives at the page level.

[Astro’s GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/) · [GitHub’s Pages source settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-a-github-pages-site)
