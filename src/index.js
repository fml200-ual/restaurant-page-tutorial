import './styles.css';
import { createHomePage } from './content.js';
import { createMenuPage } from './menu.js';
import { createContactPage } from './contact.js';
import { navButtons, setActiveNavigation } from './nav.js';

const content = document.querySelector('#content');
const pages = {
	home: createHomePage,
	menu: createMenuPage,
	contact: createContactPage,
};

function renderPage(pageName) {
	const createPage = pages[pageName] ?? pages.home;
	content.replaceChildren(createPage());
	setActiveNavigation(pageName);
}

navButtons.forEach((button) => {
	button.addEventListener('click', () => renderPage(button.dataset.page));
});

content.addEventListener('click', (event) => {
	const target = event.target.closest('[data-go-to]');
	if (target) renderPage(target.dataset.goTo);
});

document.querySelector('.brand').addEventListener('click', (event) => {
	event.preventDefault();
	renderPage('home');
});

renderPage('home');