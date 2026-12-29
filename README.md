# Portfolio

A bilingual developer portfolio built with React and TypeScript. The default
interface uses neutral Spanish. Switch to English with the ES/EN controls.
The four project cards describe Nexo, SeatFlow, Physics Lab and Forma and
link to their live demos and GitHub repositories. The header and footer link to
the author's GitHub profile, LinkedIn profile and this repository.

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

- At 320, 768 and 1440 px, expect one, two and four columns without overflow.
- Use Tab and Enter to select English and follow **View projects** to the
  projects heading. Switch back to Spanish and check the page title.
- Review the copy and illustrations in `src/main.tsx` before publishing.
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
