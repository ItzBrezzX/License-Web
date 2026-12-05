# Brezz License

Public licensing and permissions website for Brezz Minecraft projects.

## Deploy on GitHub Pages

1. Create a **public** GitHub repository, for example `brezz-license`.
2. Upload all files and folders from this package to the repository root.
   Keep `.github/workflows/pages.yml` and `.nojekyll`.
3. Open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Open the **Actions** tab and wait for `Deploy Brezz License to GitHub Pages` to finish.
6. Your public website will be available at:
   `https://YOUR-GITHUB-USERNAME.github.io/REPOSITORY-NAME/`

Every push to the `main` branch automatically redeploys the site.

## Local preview

This is a static website. You can open `index.html` directly, or serve this folder with any static HTTP server.

## Live project data

The Most Downloaded Projects section reads public project data from the Modrinth API for the `KingBrezz` profile. It needs an internet connection.

## External assets

The Minecraft Seven font, platform icons, profile avatar, and license badges are loaded from their configured external URLs. They need an internet connection.

## Licensing notice

Each project’s actual published license controls that project. The general permissions information on this website does not replace or override the license attached to an individual project.
