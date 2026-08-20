import { createRestaurantImage } from './image.js';

export function createHomePage() {
	const page = document.createElement('section');
	page.classList.add('home-page');

	const image = createRestaurantImage();
	const overlay = document.createElement('div');
	overlay.classList.add('hero__overlay');

	const eyebrow = document.createElement('p');
	eyebrow.classList.add('eyebrow');
	eyebrow.textContent = 'Torre del Mar · Mediterranean kitchen';

	const title = document.createElement('h1');
	title.textContent = 'Mar y Mesa';

	const description = document.createElement('p');
	description.classList.add('hero__description');
	description.textContent = 'Food from the coast, fire from the kitchen, and a table waiting by the sea.';

	const menuButton = document.createElement('button');
	menuButton.classList.add('primary-button');
	menuButton.type = 'button';
	menuButton.dataset.goTo = 'menu';
	menuButton.textContent = 'Explore the menu';

	overlay.append(eyebrow, title, description, menuButton);
	page.append(image, overlay);
	return page;
}
