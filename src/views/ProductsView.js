import { View } from './View.js';
import { getCategories, getProducts } from '../api/api.js';
import { Product } from '../models/Product.js';
import { createProductCard } from '../components/productCard.js';

export class ProductsView extends View {
  products = [];
  categories = [];
  async render() {
    this.showLoading();
    try {
      const [rawProducts, categories] = await Promise.all([
        getProducts(),
        getCategories(),
      ]);

      const products = rawProducts.map((pr) => Product.fromApi(pr));
      this.products = products;
      this.categories = categories;

      const heading = document.createElement('h1');
      heading.textContent = 'All Products';

      const grid = document.createElement('div');
      grid.className = 'grid';

      const cards = this.products.map((pr) => createProductCard(pr));
      grid.append(...cards);

      this.root.replaceChildren(heading, grid);
    } catch (error) {
      this.showError(error.message);
    }
  }
}
