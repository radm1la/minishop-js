import { API_BASE_URL } from './config/constants.js';
import { Router } from './router.js';
import { CartView } from './views/cartView.js';
import { LoginView } from './views/loginView.js';
import { ProductsView } from './views/productsView.js';
import { ProductView } from './views/productView.js';

const routes = {
  '': ProductsView,
  product: ProductView,
  cart: CartView,
  login: LoginView
}

document.addEventListener('DOMContentLoaded', () => {
  new Router(document.getElementById('app'), routes).start();
});



