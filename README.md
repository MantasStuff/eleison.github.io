# Personal Archive — setup and editing guide

This is a small static website built with plain HTML, CSS, and JavaScript. It does not need a database, a server, a package manager, or a paid hosting plan. The design takes broad inspiration from the supplied cover: cool near-white space, periwinkle geometry, compact technical labels, and an editorial/archival feel. It uses Times New Roman for the main typography and a monospace face for small interface labels.

## 1. Preview it on your computer

1. Download and unzip the website folder.
2. Open `index.html` in a browser (double-clicking it is enough).
3. Click the tabs at the top to move between Index, Writings, Clothing, Updates, and About.

For a more realistic local preview, open the folder in Visual Studio Code and use its Live Server extension. This is optional; there is no build step.

## 2. Personalize the site first

Open `index.html` in a text editor and search for these placeholders:

- `YOUR NAME` — replace with the name or title you want displayed.
- `Your Name` — replace the browser title and footer name too.
- `you@example.com` — replace with a public contact email, or remove the contact row.
- Sample writing titles, clothing project names, dates, descriptions, and update entries — replace these with your own material.

The sample writing titles are plain text until you have a real destination. When you publish an article, you can wrap its title in a link such as `<a href="writings/my-article.html">A study in complexity</a>` and point it to an article page, PDF, or external page.

## 3. Add a writing

The Writings section is inside `index.html`. Find the comment `Replace these sample entries with your own` and duplicate an `<article class="entry-row"> ... </article>` block. Update its date, title, description, type, and link.

For a full article hosted on this site, copy `writings/article-template.html` to a new file such as `writings/my-article.html`. Replace its title, date, subtitle, and body. Then wrap the matching title in the Writings list with a link: `<a href="writings/my-article.html">My article title</a>`. The template already links back to the main site.

## 4. Add clothing or project photographs

1. Create a folder named `images` inside `assets` (so the path is `assets/images/`).
2. Copy your image into that folder, for example `jacket-study.jpg`.
3. In the Clothing section, replace a placeholder `<div class="image-placeholder ..."> ... </div>` with:

```html
<img class="project-image" src="assets/images/jacket-study.jpg" alt="Front view of jacket study">
```

The `project-image` CSS rule is already included in `styles.css`, so the image will use the same dimensions and crop as the placeholders.

Use a descriptive `alt` value so the image is understandable to visitors using screen readers. Keep image files reasonably compressed so the site loads quickly.

## 5. Change the colors and typography

At the top of `styles.css`, edit the color variables under `:root`:

- `--paper`: the main cool white/gray background.
- `--blue`: the soft periwinkle accent.
- `--blue-deep`: darker blue for links and small details.
- `--pink`: pale pink, best used sparingly.

The main typeface is set by `--serif`. It currently uses Times New Roman. Small labels use `--mono` for a technical, index-like contrast.

## 6. Publish it with GitHub Pages (free)

1. Create or sign in to a GitHub account at https://github.com/.
2. Create a new **public** repository. A convenient repository name is `yourusername.github.io` (replace `yourusername` with your GitHub username).
3. Upload the contents of this folder to the repository. Make sure `index.html`, `styles.css`, and `script.js` are at the top level of the repository, not inside an extra nested folder.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and `/ (root)` folder, then save.
7. Wait for the deployment to finish. The site address will be `https://yourusername.github.io`.

GitHub's official documentation: https://docs.github.com/en/pages/quickstart

A custom domain such as `yourname.com` is optional. You can add one later in the repository's Pages settings and follow GitHub's DNS instructions. You do not need to buy a domain to use the site.

## 7. Update the live site later

The simplest method is directly on GitHub:

1. Open your repository and select `index.html` or `styles.css`.
2. Click the pencil/edit icon.
3. Make your changes and choose **Commit changes**.
4. GitHub Pages automatically rebuilds the site after the commit. GitHub notes that a change can take up to 10 minutes to appear; refresh the site after deployment completes.

For larger updates, edit the files locally in VS Code, then upload the changed files to GitHub. You can also use GitHub Desktop to manage changes without using command-line Git.

## 8. Important notes

- This is a static site. There is no login system, private member area, content management panel, or database.
- Treat anything you upload as public. Do not publish private documents, home addresses, school schedules, or images that reveal information you do not want public.
- Keep a local backup of the website folder before making major edits.
- To add a completely new tab, you will need to add a navigation link and a matching `<section data-tab-panel="...">` in `index.html`.
