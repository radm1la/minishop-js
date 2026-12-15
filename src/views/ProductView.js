import { View } from "./View.js";

export class ProductView extends View{
    async render(){
        this.root.innerHTML = ''
    }
}