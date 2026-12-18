import { getProductById } from '../api/api.js';
import { Product } from '../models/Product.js';
import { View } from './View.js';
import { saveCart, getCart } from '../services/cart.service.js';

function renderStars(rate) {
  const roundedRate = Math.round(rate);
  let resStr = '';
  for (let i = 1; i <= 5; i++) {
    resStr += i <= roundedRate ? '★' : '☆';
  }

  return resStr;
}

export class ProductView extends View {
  async render() {
    this.showLoading();
    try {
      const product = Product.fromApi(await getProductById(this.parem));

      //rendering
      const linkToMain = document.createElement('a');
      linkToMain.href = '#/';
      linkToMain.className = 'back-link';
      linkToMain.textContent = '← Back to products';

      const section = document.createElement('section');
      section.className = 'detail';
      section.innerHTML = `
        <img class="thumb" src="${product.image}" alt="${product.title}" />
        <div>
          <p class="detail__category">${product.category}</p>
          <h1>${product.title}</h1>
          <p class="muted">
            <span class="stars">${renderStars(product.rating.rate)}</span>
            ${product.rating.rate} / 5 (${product.rating.count} reviews)
          </p>
          <p class="price detail__price">${product.formattedPrice}</p>
          <p>${product.description}</p>
          <div class="detail__buy">
            <input class="field" type="number" value="1" min="1" aria-label="Quantity" />
            <button class="btn" type="button" data-action="add">Add to cart</button>
          </div>
        </div>
      `;

      const qtyInput = section.querySelector('input[type="number"]');
      const addBtn = section.querySelector('[data-action="add"]');


      addBtn.addEventListener('click', () => {
        let qty = Number(qtyInput.value);
        if (isNaN(qty) || qty < 1) qty = 1;

        getCart().add(product.toCartItem(), qty);
        saveCart();
      });

      this.root.replaceChildren(linkToMain, section);
    }
    catch (err) {
      this.showError(err.message, true);
    }
  }
}
