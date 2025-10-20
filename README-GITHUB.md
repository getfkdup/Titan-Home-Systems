# Titan Home Systems — GitHub Pages

This folder is ready to publish on **GitHub Pages**.

## Quick publish (no command line)
1. Go to https://github.com/new and create a repo (e.g., `titan-home-systems`).
2. Upload all files from this folder (including `.nojekyll`).
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source = Deploy from a branch**.
5. Set **Branch = `main`** (or `master`) and **Folder = `/ (root)`**, then **Save**.
6. Wait ~1 minute. Your site will appear at: `https://<your-username>.github.io/titan-home-systems/`

## Optional: custom domain
1. In **Settings → Pages**, add your domain (e.g., `titanhomesystems.com`).
2. Create DNS `A` records to GitHub Pages IPs and a `CNAME` to `<username>.github.io`.
3. Put a file named `CNAME` in the repo root containing your domain.

## Dev notes
- `.nojekyll` prevents Jekyll from rewriting assets.
- `404.html` is included for nicer broken-link handling.
