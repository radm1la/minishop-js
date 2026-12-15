import { View } from "./views/view.js";

export class Router {
    constructor(root, routes) {
        this.root = root;
        this.routes = routes;
        this.current = null;
    }

    start(){
        window.addEventListener('hashchange',()=> this.navigate());
        this.navigate();
    }

    async navigate(){
        //მაგ: "#/product/5" -> "product/5" -> name = "product", param = "5"
        const [name='',parem] = location.hash.slice(2).split('/');
        const ViewClass = this.routes[name] ?? this.routes[''];
        const view = new ViewClass(this.root,parem);

        if(!(view instanceof View)){
            throw Error('Route must point to View');
        }

        this.current?.destroy();
        this.current = view;
        this.highlightLink(name);
        await view.render();
    }

    highlightLink(name){
        const section = name === 'product' ? '': name;
        document.querySelectorAll('.navbar nav a').forEach((link)=>{
            link.classList.toggle('active', link.getAttribute('href') === `#/${section}`);
        })
    }


}