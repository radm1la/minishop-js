import { Cart } from '../models/Cart.js';
import { describe, it, expect, beforeEach } from '@jest/globals';

describe('Cart', () => {
  let cart;

  const product = {
    id: 1,
    title: 'Test product',
    price: 10,
    image: 'test.jpg',
  };

  beforeEach(() => {
    cart = new Cart();
  });

  it('starts empty', () => {
    expect(cart.total).toBe(0);
    expect(cart.items).toHaveLength(0);
    expect(cart.count).toBe(0);
  });

  it('adds a product', () => {
    cart.add(product);

    expect(cart.count).toBe(1);
    expect(cart.items).toHaveLength(1);
  });

  it('calculates total', () => {
    cart.add(product, 3);

    expect(cart.total).toBe(30);
  });

  it('combines quantities of the same product', () => {
    cart.add(product);
    cart.add(product);

    expect(cart.count).toBe(2);
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].quantity).toBe(2);
  });

  it('removes a product', () => {
    cart.add(product);
    cart.remove(product.id);

    expect(cart.items).toHaveLength(0);
    expect(cart.count).toBe(0);
  });

  it('changes product quantity', () => {
    cart.add(product);
    cart.setQuantity(product.id, 5);

    expect(cart.count).toBe(5);
    expect(cart.total).toBe(50);
  });

  it('clears the cart', () => {
    cart.add(product, 3);
    cart.clear();

    expect(cart.items).toHaveLength(0);
    expect(cart.count).toBe(0);
    expect(cart.total).toBe(0);
  });
});
