# JointBrex website

## Before publishing
1. Find and replace `YOUR-DEPLOYED-DOMAIN` in all .html files, `sitemap.xml` and `robots.txt` with your real address without `https://` (for a project site include the repository path, e.g. `name.github.io/repo`). Until then these are placeholders, not live URLs.
2. Open the order page and hero image and confirm both work. They were not verified when this site was built.
3. Compare the real product label, price and refund terms with the site and update the "unverified" wording.
4. Add a contact method to `contact.html`.

## Publish with GitHub Pages
1. Extract the ZIP. Uploading the ZIP itself will not publish the site.
2. Open the extracted folder.
3. Upload its contents (including `.nojekyll`) to the repository root.
4. Confirm `index.html` is at the root.
5. Open the repository Settings.
6. Go to Pages.
7. Choose "Deploy from a branch".
8. Select your branch, usually `main`.
9. Select `/ (root)`.
10. Save and wait for deployment.

On a project site, `robots.txt` sits under the project path and does not control crawling of the whole github.io host.
