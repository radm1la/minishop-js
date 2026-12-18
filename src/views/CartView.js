import { getCart } from '../services/cart.service.js';
import { View } from './View.js';
import { saveCart } from '../services/cart.service.js';
import { formattPrice } from '../utils/priceFormatter.js';
import { act } from 'react';

function createCartRow(item) {
  return `
    <div class="cart-row" data-product-id="${item.id}">
      <img class="thumb" src="${item.image}" alt="${item.title}" />
      <span class="cart-row__title">${item.title}</span>
      <div class="cart-row__qty">
        <button class="btn btn--ghost" type="button" data-action="dec" aria-label="Decrease quantity">&minus;</button>
        <span>${item.quantity}</span>
        <button class="btn btn--ghost" type="button" data-action="inc" aria-label="Increase quantity">+</button>
      </div>
      <span class="cart-row__price">${formattPrice(item.price * item.quantity)}</span>
      <button class="btn btn--ghost" type="button" data-action="remove">Remove</button>
    </div>
  `;
}

function fakeCheckout() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ orderId: Math.floor(Math.random() * 10000) }), 1000);
  });
}

export class CartView extends View {
  async render() {
    const cart = getCart();


    if (cart.items.length === 0) {
      this.root.replaceChildren(this.createStatus('Your cart is empty.'));
      return;
    }

    //rendering
    const heading = document.createElement('h1');
    heading.textContent = 'Your cart';

    const summery = document

    const cartList = document.createElement('div');
    cartList.className = 'cart-list';
    cartList.innerHTML = getCart().items.map(createCartRow).join('');

    const summary = document.createElement('div');
    summary.className = 'cart-summary';
    summary.innerHTML = `
      <p class="cart-summary__total">Total: ${formattPrice(cart.total)}</p>
      <div class="cart-summary__actions">
        <button class="btn btn--ghost" type="button" data-action="clear">Clear cart</button>
        <button class="btn" type="button" data-action="checkout">Checkout</button>
      </div>
    `;


    this.root.replaceChildren(heading, cartList, summary);

    //one listener fro cartlist & summ
    const handleClick = (event) => {
      const btn = event.target.closest('[data-action]');
      if (!btn) return;

      const action = btn.dataset.action;
      if (action === 'clear') {
        cart.clear();
        saveCart();
        this.render();
        return;
      }

      if (action === 'checkout') {
        btn.disabled = true;
        btn.textContent = 'Proccessing...';

        fakeCheckout().then((res) => {
          cart.clear();
          saveCart();
          this.root.replaceChildren(
            this.createStatus(`Order #${res.orderId} confirmed!`)
          )
        })
          .catch((err) => {
            this, this.showError(err.message, true);
          })
        return;
      }

      const row = btn.closest('.cart-row');
      if (!row) return;

      const id = Number(row.dataset.productId);
      const pr = cart.findProductById(id);
      if (!pr) return;

      if (action === 'inc') {
        cart.setQuantity(id, pr.quantity + 1);
      } else if (action === 'dec') {
        cart.setQuantity(id, pr.quantity - 1);
      } else if (action === 'remove') {
        cart.remove(id);
      }

      saveCart();
      this.render();
    }

    cartList.addEventListener('click',handleClick);
    summary.addEventListener('click',handleClick);
  }
}
