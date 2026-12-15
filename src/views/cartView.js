import { View } from "./view.js";

export class CartView extends View{
    async render(){
        this.root.innerHTML = ''
    }
}