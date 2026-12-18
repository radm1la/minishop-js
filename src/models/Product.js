import { formattPrice } from '../utils/priceFormatter.js';

/**
 * @typedef {Object} ProductData
 * @property {number} id
 * @property {string} title
 * @property {number} price
 * @property {string} description
 * @property {string} category
 * @property {string} image
 * @property {{ rate: number, count: number }} rating
 */

export class Product {
  #price = 0;

  /** @param {ProductData} data */
  constructor({ id, title, price, description, category, image, rating }) {
    Object.defineProperty(this, 'id', {
      value: id,
      writable: false,
      enumerable: true,
      configurable: false,
    });

    this.title = title;
    this.price = price;
    this.description = description;
    this.category = category;
    this.image = image;
    this.rating = rating;
  }

  get price() {
    return this.#price;
  }

  set price(val) {
    if (typeof val !== 'number' || val < 0 || isNaN(val)) {
      throw new Error('Price must be a positive number.');
    }

    this.#price = val;
  }

  get formattedPrice() {
    return formattPrice(this.#price);
  }

  /**
   * @param {ProductData} data
   * @returns {Product}
   */
  static fromApi(data) {
    return new Product(data);
  }

  toCartItem() {
    return {
      id: this.id,
      title: this.title,
      price: this.price,
      image: this.image,
    };
  }
}
