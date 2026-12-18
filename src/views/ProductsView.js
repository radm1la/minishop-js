import { View } from './View.js';
import { getCategories, getProducts } from '../api/api.js';
import { Product } from '../models/Product.js';
import { createProductCard } from '../components/productCard.js';
import { debounce } from '../utils/debounce.js';
import { getCart, saveCart } from '../services/cart.service.js';

export class ProductsView extends View {
    products = [];
    categories = [];
    searchInput = null;
    selectedCategory = null;
    sortOption = null;

    renderGrid(list) {
        if (list.length === 0) {
            this.grid.replaceChildren(this.createStatus('No products found.'));
            return;
        }

        this.grid.replaceChildren(...list.map((p) => createProductCard(p)));
    }

    applyFilters() {
        const searchQuery = this.searchInput.value.trim().toLowerCase();
        const category = this.selectedCategory.value;
        const sort = this.sortOption.value;

        const result = this.products.filter((pr) =>
            (category === 'all' || pr.category === category) &&
            pr.title.toLowerCase().includes(searchQuery)
        )

        switch (sort) {
            case 'price-asc':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                result.sort((a, b) => (b.rating.rate - a.rating?.rate));
                break;
            default:
                break;
        }

        this.renderGrid(result);
    }

    async render() {
        this.showLoading();
        try {
            const [rawProducts, categories] = await Promise.all([
                getProducts(),
                getCategories(),
            ]);

            this.products = rawProducts.map((pr) => Product.fromApi(pr));
            this.categories = categories;

            const heading = document.createElement('h1');
            heading.textContent = 'All Products';

            //toolbar
            const toolbar = document.createElement('div');
            toolbar.className = 'toolbar';

            toolbar.innerHTML = `
        <input class="field" type="search" placeholder="Search products..." aria-label="Search products" />
            <select class="field" aria-label="Category">
                <option value="all">All categories</option>
                ${this.categories.map((cat) => `<option value="${cat}">${cat}</option>`).join('')}
             </select>
             <select class="field" aria-label="Sort">
                <option value="default">Sort by</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="rating">Rating</option>
             </select>
            `;

            //filtering
            const searchInput = toolbar.querySelector('input[type="search"]');
            const selectedCategory = toolbar.querySelector('select[aria-label="Category"]');
            const sortOption = toolbar.querySelector('select[aria-label="Sort"]');

            this.searchInput = searchInput;
            this.selectedCategory = selectedCategory;
            this.sortOption = sortOption;

            //event listeners of filtering
            const debounceSearch = debounce(()=> this.applyFilters(),250);

            searchInput.addEventListener('input', debounceSearch);
            selectedCategory.addEventListener('change', () => this.applyFilters());
            sortOption.addEventListener('change', () => this.applyFilters());

            //building temaplate
            this.grid = document.createElement('div');
            this.grid.className = 'grid';

            //click on buttons
            this.grid.addEventListener('click', (event) => {
                const btn = event.target.closest('[data-product-id]');
                if (!btn) return;

                const id = Number(btn.dataset.productId);
                const targetProduct = this.products.find((pr) => pr.id === id);
                if (!targetProduct) return;

                getCart().add(targetProduct.toCartItem());
                saveCart();
                console.log(getCart().count);
            });


            this.root.replaceChildren(heading, toolbar, this.grid);
            this.renderGrid(this.products);
        } catch (error) {
            this.showError(error.message);
        }
    }
}
