import torreDelMar from './image.png';

export function createRestaurantImage() {
	const image = document.createElement('img');
	image.src = torreDelMar;
	image.alt = 'The dining terrace at Mar y Mesa';
	image.classList.add('restaurant-image');
	return image;
}