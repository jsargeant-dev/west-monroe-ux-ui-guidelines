# West Monroe UX/UI Guidelines

This folder is the packaged, deployable version of the West Monroe UX/UI brand guidelines for humans and LLMs.

Use `index.html` as the human-facing page.

Use `llms.txt` or `llm.txt` as the LLM entrypoint. Both files contain the same guidance.

Use the files in `brand/`, `assets/`, and `examples/` as direct machine-readable sources:

- `brand/brand-spec.json`
- `brand/tokens.json`
- `brand/tokens.css`
- `brand/llm-instructions.md`
- `brand/component-spec.json`
- `brand/logo-spec.json`
- `brand/color-spec.json`
- `brand/typography-spec.json`
- `brand/surface-composition-spec.json`
- `assets/asset-manifest.json`
- `examples/proposal.html`
- `examples/nav-hero-footer.html`

Load IBM Plex Sans from Google Fonts when web access is available:

`https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap`

If Google Fonts cannot be loaded, use an approved self-hosted IBM Plex Sans equivalent.

The previous HTML files are reference sources. This folder is the one to use for the packaged guideline site.
