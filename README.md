# mapmunk-site

The coming-soon page at [mapmunk.com](https://mapmunk.com).

- **Published from the `live` branch** with GitHub Pages. Whatever is pushed to `live` is what visitors see.
- `index.html` is the whole page: markup, styles and script in one file, written by hand, with no build step. Edit it directly.
- The road in the scene is the path of the Mapmunk symbol, unit for unit. When the scene turns flat it becomes the logo.
- `fonts/` holds Barlow and Barlow Condensed (SIL Open Font License, see `fonts/OFL.txt`). The page loads nothing from other sites and sets no cookies.
- `og.png` is the picture shown when the link is shared. `email/mapmunk-icon.png` is the icon used in e-mail signatures.

## Sign-ups

The form sends each address to a Google Apps Script web app bound to the “Mapmunk sign-ups” spreadsheet in the Mapmunk Google Workspace. Its code is in `backend/Code.gs`; the address of the web app is the `SIGNUP_URL` constant in `index.html`.

After changing `backend/Code.gs`, paste it into the script editor and publish a new version under Deploy → Manage deployments. The address stays the same.
