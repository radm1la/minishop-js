import { Router } from './router.js';
import { ProductsView } from './views/ProductsView.js';
import { ProductView } from './views/ProductView.js';
import { CartView } from './views/CartView.js';
import { LoginView } from './views/LoginView.js';

const routes = {
  '': ProductsView,
  product: ProductView,
  cart: CartView,
  login: LoginView,
};

document.addEventListener('DOMContentLoaded', async () => {
  new Router(document.getElementById('app'), routes).start();
});
