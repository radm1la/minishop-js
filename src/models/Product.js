import { formattPrice } from '../utils/priceFormatter.js';

export class Product {
  #price = 0;

  constructor({ id, title, price, description, category, image, rating }) {
    this.id = id;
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
