export const navButtons = document.querySelectorAll('[data-page]');

export function setActiveNavigation(activePage) {
  navButtons.forEach((button) => {
    const isActive = button.dataset.page === activePage;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}