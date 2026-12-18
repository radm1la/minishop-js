import { Router } from './router.js';
import { ProductsView } from './views/ProductsView.js';
import { ProductView } from './views/ProductView.js';
import { CartView } from './views/CartView.js';
import { LoginView } from './views/LoginView.js';
import { getCart, onCartChange, reloadCart } from './services/cart.service.js';
import { STORAGE_KEYS } from './config/constants.js';
import { getTheme, setTheme, toggleTheme } from './services/theme.service.js';

setTheme(getTheme());

(() => {
  const routes = {
    '': ProductsView,
    product: ProductView,
    cart: CartView,
    login: LoginView,
  };

  const updateCartCount = (cart) => {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) cartCount.textContent = String(cart.count);
  };

  document.addEventListener('DOMContentLoaded', () => {
    // theme changing
    const themeBtn = document.querySelector('#theme-toggle');

    const updateThemeButton = (theme) => {
      if (themeBtn) themeBtn.textContent = theme === 'dark' ? 'Light' : 'Dark';
    };

    updateThemeButton(getTheme());

    themeBtn?.addEventListener('click', () => {
      updateThemeButton(toggleTheme());
    });

    // back to top button
    const backToTopBtn = document.getElementById('back-to-top');

    const updateBackToTopVisibility = () => {
      if (backToTopBtn) {
        backToTopBtn.hidden = window.scrollY <= 300;
      }
    };

    window.addEventListener('scroll', updateBackToTopVisibility, {
      passive: true,
    });

    backToTopBtn?.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });

    updateBackToTopVisibility();

    // keyboard events
    const handleKeydown = (event) => {
      if (event.key === 'Escape' && location.hash.startsWith('#/product/')) {
        location.hash = '#/';
      }
    };

    document.addEventListener('keydown', handleKeydown);

    // cart related logic
    updateCartCount(getCart());
    onCartChange(updateCartCount);

    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEYS.cart) {
        reloadCart();
      }
    });

    new Router(document.getElementById('app'), routes).start();
  });
})();
