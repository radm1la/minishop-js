import { View } from "./view.js";

export class ProductsView extends View{
    async render(){
        this.root.innerHTML = '<h1>PROOODUCCCTS</h1>';
    }
}