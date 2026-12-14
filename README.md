# Ramesh S — Portfolio Website

A responsive, single-page portfolio website built with plain HTML, CSS, and JavaScript. It has no build step and no framework dependency.

## Run locally

1. Extract the ZIP file.
2. Open `index.html` in a browser.
3. For a local development server, open a terminal in this folder and run:

   ```bash
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000`.

## Personalize before publishing

Open `script.js` and replace the LinkedIn URL in the `PROFILE` object with your exact profile URL:

```js
const PROFILE = {
  linkedin: 'https://www.linkedin.com/in/your-profile/'
};
```

Review the project descriptions and skill list to make sure they match what you are comfortable discussing in an interview. AdaptiveRAG AI is intentionally marked as in progress because detailed implementation information was not included in the portfolio brief.

## Publish with GitHub Pages

1. Create a GitHub repository, for example `ramesh-portfolio`.
2. Upload the contents of this folder (the `index.html` file must be at the repository root).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. GitHub Pages will provide your public website URL after deployment.

## Files

- `index.html` — page content and structure
- `styles.css` — responsive layout and visual design
- `script.js` — navigation, project filters, detail dialogs, and scroll effects
- `assets/favicon.svg` — site icon
