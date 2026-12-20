# Deploying ajumiai.com (GitHub Actions to Namecheap)

Workflow: `.github/workflows/deploy.yml`

| Event | What runs |
| --- | --- |
| Pull request | install, lint (informational), tests, `next build` |
| Push to `main` or manual run | the above, then deploy to Namecheap |

The shared host cannot run `next build` (out of memory), so CI builds the app and
uploads the compiled `.next` folder plus the tracked source files over SSH.
After the upload it restarts the app and checks that the live site serves the new
build. If it does not, the previous build is restored automatically.

## One-time setup

1. **GitHub secret** (Settings > Secrets and variables > Actions > New repository secret)
   - `SSH_PRIVATE_KEY`: the full private key, including the
     `-----BEGIN OPENSSH PRIVATE KEY-----` and `-----END ...-----` lines.
   - Optional `SSH_KNOWN_HOSTS`: output of `ssh-keyscan -p 21098 premium329.web-hosting.com`
     to pin the server's host key. Without it the key is fetched at run time.
2. **Namecheap (already done)**: cPanel > Manage Shell has SSH access enabled, and the
   matching public key (`github_actions_deploy`) is imported and authorized
   under cPanel > Manage SSH Keys.

Until the secret exists, the deploy job prints a warning and skips.

## What a deploy touches

- Uploads the tracked source files into `/home/ajumvlyo/ajumiai-app`.
- Uploads the build to `.next.new`, then swaps it in (the old build stays in `.next.old`).
- Runs `npm install` only when `package-lock.json` changed.
- Restarts the app via `tmp/restart.txt`.
- Never touches `data/seo.json`, `node_modules`, or the environment variables set in
  cPanel > Setup Node.js App.

Environment variables (API keys, `JWT_SECRET`, ...) stay in cPanel, not in GitHub.

## Rolling back by hand

SSH in (or use the cPanel terminal) and run:

```bash
cd ~/ajumiai-app && mv .next .next.failed && mv .next.old .next && touch tmp/restart.txt
```

## Revoking access

cPanel > Manage SSH Keys > `github_actions_deploy` > Manage > Deauthorize (or Delete).
Then delete the `SSH_PRIVATE_KEY` secret in GitHub.

The key gives shell access as the cPanel user, so treat it like a password.
Do not use the cPanel Git "Deploy HEAD" feature for this app any more: CI now owns
the files in `ajumiai-app`.
