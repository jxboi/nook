# Nook

A visual memory of your home. Know what you own and where it is.

The first slice is being built: adding, putting away, finding, moving and removing work with sample data and a pretend camera. Start with [vision](docs/vision.md), [design rules](docs/design.md), [first slice](docs/first-slice.md), and [agent workflow](docs/agent-workflow.md). Both Codex and Claude Code use the same project contract. Product decisions and current blockers live in `docs/`.

## Start work

Open this folder in Codex or run `claude` here.

```sh
npm install
npm run dev         # open the address it prints, at phone size
npm run typecheck
npm test            # the rules, without a browser
npx playwright install chromium   # once, for the browser tests
npm run test:e2e    # the real app at 390x844 and 320x568
```

Add `?reader=slow` or `?reader=fail` to the address to see a slow or failed recognition, or `?scene=charger` (unsure), `?scene=tape` or `?scene=empty` to change what the pretend camera sees first.

No real household photos, secrets or paid APIs are needed to run or test it.

## Published copy

Once the Pages source in the repository settings is set to GitHub Actions, every change to `main` is tested, built and published at https://jxboi.github.io/nook/ by `.github/workflows/pages.yml`. Anyone with the address can open it. It holds only the sample home; whatever someone adds stays in their own browser.
