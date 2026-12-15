import { View } from "./view.js";

export class ProductView extends View{
    async render(){
        this.root.innerHTML = ''
    }
}