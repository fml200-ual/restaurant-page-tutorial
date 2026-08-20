const dishes = [
  { name: 'Charred octopus', description: 'Smoked potato, paprika oil, preserved lemon', price: '19' },
  { name: 'Sea bass crudo', description: 'Citrus, green olive, fennel, sea salt', price: '17' },
  { name: 'Garden rice', description: 'Saffron, artichoke, roasted pepper, aioli', price: '22' },
  { name: 'Catch of the day', description: 'Wood-fired vegetables, herbs, burnt lemon', price: '28' },
  { name: 'Iberian pork', description: 'Fig glaze, crispy potatoes, watercress', price: '26' },
  { name: 'Olive oil cake', description: 'Orange blossom, almond, cultured cream', price: '10' },
];

export function createMenuPage() {
  const page = document.createElement('section');
  page.classList.add('inner-page', 'menu-page');

  const heading = document.createElement('div');
  heading.classList.add('page-heading');
  heading.innerHTML = '<p class="eyebrow">From sea and soil</p><h1>Our menu</h1><p>A short, seasonal menu made for long lunches.</p>';

  const dishList = document.createElement('div');
  dishList.classList.add('dish-list');

  dishes.forEach((dish) => {
    const item = document.createElement('article');
    item.classList.add('dish');
    item.innerHTML = `<div><h2>${dish.name}</h2><p>${dish.description}</p></div><span>€${dish.price}</span>`;
    dishList.appendChild(item);
  });

  page.append(heading, dishList);
  return page;
}