# Portfolio

A bilingual full-stack developer portfolio built with React and TypeScript.
The default interface uses neutral Spanish. Switch to English with the ES/EN
controls. The landing page presents a developer and systems architect
positioning, a progressive capabilities list (frontend, backend and data,
infrastructure and automation, testing, data and AI) that reveals on scroll, a
compact education list, and four project cards for Nexo, SeatFlow, Physics Lab
and Forma with their stacks, live demos and GitHub repositories. The hero and footer offer a `mailto:` contact link next to
the author's GitHub profile, LinkedIn profile and portfolio repository.

## Run locally

Use Node.js 22.13+ (22.x) and npm 10 on Linux x64 with glibc.
Add `--offline` to `npm ci` only if the packages are cached.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run preview
```

Open http://127.0.0.1:5178/. Stop the preview with Ctrl+C before running tests
or starting `npm run dev` on the same port. To build without the browser tests,
use `npm run build`.

## Verify the landing page

`npm test` checks types, builds `dist/`, verifies the Spanish render and tests
the production page in Chromium. Set `CHROME_BIN` if the executable is not
available as `chromium` on the PATH.

- At 320, 768 and 1440 px, expect one, two and four project columns without
  overflow, along with the responsive capabilities list and education list.
  Scroll to the capabilities section and confirm the rows and tags reveal
  progressively; the hero atom spins in 3D like a top: its three orbits split
  into back and front halves so the nucleus sits centered between them, while
  flat-filled electrons travel along the orbits with depth-based size and
  occlusion. The dotted guide advances its dashes while the axes turn slowly.
  Project graphics animate according to their subject: Nexo flows data through
  its links and pulses nodes, SeatFlow waves seats and pulses the selected pair,
  Physics Lab sends the ball along the trajectory with the dashed comparison
  curve advancing, and Forma floats its shapes while the rectangle changes
  corner radius. With reduced motion enabled the capabilities are visible
  immediately and all atom, guide and project animations stay still.
- Use Tab and Enter to select English, check that the hero, capabilities and
  education switch copy, and confirm the next Tab lands on the contact
  `mailto:` link. Switch back to Spanish and check the page title includes
  `Portafolio · Desarrollador y arquitecto de sistemas`.
- Review the bilingual copy, capabilities, education, project stacks and
  illustrations in `src/main.tsx` before publishing.
  The responsive styles and color palette are in `src/style.css`.

## Deploy from GitHub

### AWS Amplify Gen 3

Connect `portfolio` using the [GitHub deployment guide](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-your-app-app.html#_deploy_from_github).
Select `main` for production and `./` as the root. After you connect the repository,
pushes to `main` trigger a deployment. The root [amplify.jsonc](amplify.jsonc)
runs the following commands on Node.js 24 and publishes only `dist/`:

```sh
npm ci --ignore-scripts --no-audit --no-fund
node --test tests/render.test.mjs && npm run build
```

This gate tests the initial render without a browser. Run `npm test` locally for Chromium coverage.

### Original Amplify Hosting

Connect `portfolio` to [Amplify Hosting](https://docs.aws.amazon.com/amplify/hosting/userguide/setting-up-GitHub-access.html).
Grant the GitHub App access only to the selected repository, choose `main`,
use the repository root and an Amazon Linux 2023 image with Node.js 22.13+ (22.x).
Keep automatic builds enabled and choose **Save and deploy** for the first build.

After setup, each push to `main` runs `amplify.yml`: a clean install, the browser-free render test
and a production build. Only `dist/` is published. Run the full Chromium suite locally before pushing.
