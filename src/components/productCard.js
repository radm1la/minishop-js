import { Product } from '../models/Product.js';

export function createProductCard(product) {
  if (!(product instanceof Product)) {
    throw new Error('Product must be instance of Product');
  }

  const cardElem = document.createElement('article');
  cardElem.className = 'card';

  //mouse events
  cardElem.addEventListener('mouseenter', () => {
    cardElem.classList.add('is-hovered');
  });
  cardElem.addEventListener('mouseleave', () => {
    cardElem.classList.remove('is-hovered');
  });

  const img = document.createElement('img');
  img.src = product.image;
  img.alt = `${product.title} Image`;
  img.className = 'thumb';
  img.loading = 'lazy';

  const h3 = document.createElement('h3');
  h3.className = 'card__title';
  h3.textContent = product.title;

  const link = document.createElement('a');
  link.href = `#/product/${product.id}`;
  link.append(img, h3);
  link.addEventListener('click', (event) => {
    event.stopPropagation();
  });

  const p = document.createElement('p');
  p.className = 'price';
  p.textContent = product.formattedPrice;

  const button = document.createElement('button');
  button.className = 'btn';
  button.type = 'button';
  button.dataset.productId = product.id;
  button.textContent = 'Add to cart';

  cardElem.append(link, p, button);

  return cardElem;
}
