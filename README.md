# Vince's Recipe Table

A simple, responsive Italian and Korean recipe website built with plain HTML, CSS, and JavaScript. It can be hosted free with GitHub Pages.

## Preview locally
Open `index.html` in a browser.

## Add recipes
Edit `recipes.js`. Add objects to the `recipes` array using this format:

```js
{
  cuisine: "Italian", // or "Korean"
  name: "Recipe name",
  description: "Short description",
  time: "30 minutes",
  image: "assets/images/recipe-photo.jpg"
}
```

Place each photo in `assets/images/` and make sure the image path matches.

## Publish with GitHub Pages
1. Create a new GitHub repository, for example `vinc e-recipe-table` (without the space).
2. Upload all files and folders from this project to the repository's main branch.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then click **Save**.
6. Wait for GitHub to publish the site. The Pages URL will appear in that settings section.

No build step or framework is required.
