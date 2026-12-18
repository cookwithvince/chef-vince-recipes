const italianContainer = document.getElementById('italian-recipes');
const koreanContainer = document.getElementById('korean-recipes');
const searchInput = document.getElementById('search');
const noResults = document.getElementById('no-results');
const dialog = document.getElementById('recipe-dialog');
const dialogContent = document.getElementById('dialog-content');

function makeCard(recipe, index) {
  const card = document.createElement('article');
  card.className = 'recipe-card';
  const image = document.createElement('img');
  image.className = 'recipe-image';
  image.src = recipe.image;
  image.alt = recipe.name;
  image.loading = 'lazy';
  const copy = document.createElement('div');
  copy.className = 'recipe-copy';
  const tag = document.createElement('div');
  tag.className = 'tag';
  tag.textContent = recipe.cuisine;
  const title = document.createElement('h3');
  title.textContent = recipe.name;
  const desc = document.createElement('p');
  desc.textContent = recipe.subtitle;
  const meta = document.createElement('div');
  meta.className = 'meta';
  meta.textContent = `Prep ${recipe.prep} · Cook ${recipe.cook}`;
  const button = document.createElement('button');
  button.className = 'details-button';
  button.textContent = 'View recipe →';
  button.addEventListener('click', () => showRecipe(recipe));
  copy.append(tag, title, desc, meta, button);
  card.append(image, copy);
  return card;
}

function showRecipe(recipe) {
  dialogContent.replaceChildren();
  const heading = document.createElement('div');
  heading.className = 'dialog-heading';
  const label = document.createElement('p');
  label.className = 'eyebrow';
  label.textContent = recipe.cuisine;
  const title = document.createElement('h2');
  title.textContent = recipe.name;
  const subtitle = document.createElement('p');
  subtitle.className = 'dialog-subtitle';
  subtitle.textContent = `${recipe.subtitle} · Prep ${recipe.prep} · Cook ${recipe.cook}${recipe.servings ? ' · ' + recipe.servings : ''}`;
  heading.append(label, title, subtitle);

  const image = document.createElement('img');
  image.className = 'dialog-image';
  image.src = recipe.image;
  image.alt = recipe.name;

  const columns = document.createElement('div');
  columns.className = 'recipe-details';
  const ingredientSection = document.createElement('section');
  const ingredientTitle = document.createElement('h3');
  ingredientTitle.textContent = 'Ingredients';
  const ingredientList = document.createElement('ul');
  recipe.ingredients.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    ingredientList.append(li);
  });
  ingredientSection.append(ingredientTitle, ingredientList);

  const stepsSection = document.createElement('section');
  const stepsTitle = document.createElement('h3');
  stepsTitle.textContent = 'Instructions';
  const stepsList = document.createElement('ol');
  recipe.steps.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    stepsList.append(li);
  });
  stepsSection.append(stepsTitle, stepsList);
  columns.append(ingredientSection, stepsSection);
  dialogContent.append(heading, image, columns);
  dialog.showModal();
}

function renderRecipes() {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = recipes.filter(recipe =>
    [recipe.name, recipe.subtitle, recipe.cuisine, ...recipe.ingredients].join(' ').toLowerCase().includes(term)
  );
  italianContainer.replaceChildren();
  koreanContainer.replaceChildren();
  const italian = filtered.filter(r => r.cuisine === 'Italian');
  const korean = filtered.filter(r => r.cuisine === 'Korean');
  italian.forEach((r, i) => italianContainer.append(makeCard(r, i)));
  korean.forEach((r, i) => koreanContainer.append(makeCard(r, i)));
  if (!italian.length) italianContainer.innerHTML = '<p class="empty-message">No Italian recipes match your search.</p>';
  if (!korean.length) koreanContainer.innerHTML = '<p class="empty-message">No Korean recipes match your search.</p>';
  noResults.hidden = filtered.length > 0;
  document.getElementById('results-count').textContent = `${filtered.length} of ${recipes.length} recipes`;
}
searchInput.addEventListener('input', renderRecipes);
document.getElementById('close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.getElementById('year').textContent = new Date().getFullYear();
renderRecipes();
