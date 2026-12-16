import { View } from './View.js';

export class CartView extends View {
  async render() {
    this.root.innerHTML = 'CAAART';
  }
}
