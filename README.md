# ELEISON — setup and editing guide

This is a small static website built with plain HTML, CSS, and JavaScript. It does not need a database, a server, a package manager, or a paid hosting plan. The design uses a cool near-white background, periwinkle blue, pale pink details, Times New Roman typography, and a custom geometric sigil with subtle lunar and esoteric references.

## 1. Preview it on your computer

1. Download and unzip the website folder.
2. Open `index.html` in a browser (double-clicking it is enough). The site is titled ELEISON.
3. Select the tabs at the top to move between Index, Writings, Clothing, Updates, and About.

For a more realistic local preview, open the folder in Visual Studio Code and use its Live Server extension. This is optional; there is no build step.

## 2. Personalize the site

Open `index.html` in a text editor and replace these placeholders:

- Sample writing titles, clothing project names, dates, descriptions, and update entries — replace these with your own material.

The sample writing titles are plain text until you give them a destination. When you publish an article, wrap its title in a link such as `<a href="writings/my-article.html">A study in complexity</a>` and point it to an article page, PDF, or external page.

## 3. Add a writing

The Writings section is inside `index.html`. Find the comment `Duplicate an entry row to add a new writing` and duplicate an `<article class="entry-row"> ... </article>` block. Update its date, title, description, type, and link.

For a full article hosted on this site, copy `writings/article-template.html` to a new file such as `writings/my-article.html`. Replace its title, date, subtitle, and body. Then wrap the matching title in the Writings list with a link: `<a href="writings/my-article.html">My article title</a>`. The template already links back to the main site.

## 4. Add clothing or project photographs

1. Create a folder named `images` inside `assets` (so the path is `assets/images/`).
2. Copy your image into that folder, for example `jacket-study.jpg`.
3. In the Clothing section, replace a placeholder `<div class="image-placeholder ..."> ... </div>` with:

```html
<img class="project-image" src="assets/images/jacket-study.jpg" alt="Front view of jacket study">
```

The `project-image` CSS rule is already included in `styles.css`, so the image will use the same dimensions and crop as the placeholders.

Use a descriptive `alt` value so the site is understandable to visitors using screen readers. Keep image files reasonably compressed so the site loads quickly.

## 5. Change the colors and typography

At the top of `styles.css`, edit the color variables under `:root`:

- `--paper`: the main near-white background.
- `--blue`: the periwinkle accent used in the sigil and links.
- `--blue-deep`: darker blue for small details.
- `--pink` and `--pink-deep`: pale pink and its darker accent.

The main typeface is Times New Roman. Small interface labels use Courier New for a technical/index-like contrast.

The central sigil is an inline SVG in `index.html`. To change its geometry, edit the `<svg class="hero-sigil">` element. The small browser icon is `assets/mark.svg`.

## 6. Publish it with GitHub Pages (free)

1. Create or sign in to a GitHub account at https://github.com/.
2. Create a new **public** repository. A convenient repository name is `yourusername.github.io` (replace `yourusername` with your GitHub username).
3. Upload the contents of this folder to the repository. Make sure `index.html`, `styles.css`, and `script.js` are at the top level of the repository, not inside an extra nested folder.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and `/ (root)` folder, then save.
7. The site address will be `https://yourusername.github.io` once deployment finishes.

GitHub's official documentation: https://docs.github.com/en/pages/quickstart

A custom domain such as `yourname.com` is optional. You can add one later in the repository's Pages settings and follow GitHub's DNS instructions. You do not need to buy a domain to use the site.

## 7. Update the live site later

The simplest method is directly on GitHub:

1. Open your repository and select `index.html` or `styles.css`.
2. Click the pencil/edit icon.
3. Make your changes and choose **Commit changes**.
4. GitHub Pages automatically republishes the site after the commit. A change may take a few minutes to appear; refresh after deployment finishes.

For larger updates, edit the files locally in VS Code, then upload the changed files to GitHub. You can also use GitHub Desktop to manage changes without using command-line Git.

## 8. Important notes

- This is a static site. There is no login system, private member area, content management panel, or database.
- Treat anything you upload as public. Do not publish private documents, home addresses, school schedules, or images that reveal information you do not want public.
- Keep a local backup of the website folder before making major edits.
- To add a completely new tab, add a navigation link and a matching `<section data-tab-panel="...">` in `index.html`.
