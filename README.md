# ELEISON — website guide

ELEISON is a small static website built with plain HTML, CSS, and JavaScript. It does not need a database, a server, a package manager, or a paid hosting plan. The design uses a cool near-white background, periwinkle blue, pale pink details, Times New Roman typography, and a small abstract mark inspired by the geometric lettering on the supplied Xenosystems cover.

## Preview it on your computer

1. Download and unzip the website folder.
2. Open `index.html` in a browser. This is the landing page; there is no separate index tab.
3. Use the navigation in the top bar to move between Writings, Clothing, and About.

For a more realistic local preview, open the folder in Visual Studio Code and use its Live Server extension. This is optional; there is no build step.

## Personalize the site

Open `index.html` in a text editor and replace the sample writing titles, clothing project names, descriptions, and About text with your own material.

The landing page is the section with `id="home"`. Keep it short if you want to preserve the minimal design.

## Add a writing

The Writings section is inside `index.html`. Duplicate an `<article class="entry-row"> ... </article>` block and update its date, title, and description.

For a full article hosted on this site, copy `writings/article-template.html` to a new file such as `writings/my-article.html`. Replace its title, date, subtitle, and body. Then make the matching title in the Writings list a link, for example:

```html
<h2><a href="writings/my-article.html">My article title</a></h2>
```

## Add clothing photographs

1. Create a folder named `images` inside `assets` (so the path is `assets/images/`).
2. Copy your image into that folder, for example `jacket-study.jpg`.
3. In the Clothing section, replace an image placeholder block with:

```html
<img class="project-image" src="assets/images/jacket-study.jpg" alt="Front view of jacket study">
```

The `project-image` CSS rule is already included. Use a descriptive `alt` value and keep image files reasonably compressed so the site loads quickly.

## Change the appearance

At the top of `styles.css`, edit the color variables under `:root`:

- `--paper`: the main near-white background.
- `--blue` and `--blue-deep`: the periwinkle accents.
- `--pink`, `--pink-soft`, and `--pink-deep`: the pale pink accents.

The main typeface is Times New Roman. The small abstract logo is `assets/mark.svg`; you can edit its vector paths or replace it with another SVG.

## Publish with GitHub Pages (free)

1. Create or sign in to a GitHub account at https://github.com/.
2. Create a new **public** repository. A convenient repository name is `yourusername.github.io` (replace `yourusername` with your GitHub username).
3. Upload the contents of this folder to the repository. Make sure `index.html`, `styles.css`, and `script.js` are at the top level of the repository, not inside an extra nested folder.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and `/ (root)` folder, then save.
7. The site address will be `https://yourusername.github.io` once deployment finishes.

Official guide: https://docs.github.com/en/pages/quickstart

A custom domain such as `yourname.com` is optional. You can add one later in the repository's Pages settings and follow GitHub's DNS instructions.

## Update the live site later

The simplest method is directly on GitHub:

1. Open your repository and select `index.html` or `styles.css`.
2. Click the pencil/edit icon.
3. Make your changes and choose **Commit changes**.
4. GitHub Pages republishes the site after the commit.

For larger updates, edit the files locally in VS Code, then upload the changed files to GitHub. You can also use GitHub Desktop to manage changes without using command-line Git.

## Important notes

- This is a static site. It has no login system, private member area, content management panel, or database.
- Treat anything you upload as public. Do not publish private documents, home addresses, school schedules, or images that reveal information you do not want public.
- Keep a local backup of the website folder before making major edits.
- To add another tab, add a link with `data-tab-link` in the header and a matching section with `data-tab-panel` in `index.html`.
