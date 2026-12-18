export class Cart {
    #products = [];//{ id, title, price, image, quantity }

    constructor(products=[]) {
        this.#products = products.map((pr)=> ({...pr}));
    }

    get items() {
        return this.#products.map((pr)=> ({...pr}));
    }

    get count(){
        return this.#products.reduce((sum,pr)=> sum + pr.quantity,0);
    }

    get total(){
        return this.#products.reduce((sum,pr)=> sum+ pr.quantity * pr.price,0);
    }

    add(pr,quantity=1){
        const prInCart = this.findProductById(pr.id);
        if(prInCart){
            prInCart.quantity += quantity;
        }else{
            this.#products.push({...pr,quantity});
        }

    }

    remove(id){
        const index = this.#products.findIndex((pr)=> pr.id === id);
        if(index !== -1){
            this.#products.splice(index,1);
        }
    }

    clear(){
        this.#products.splice(0);
    }

    setQuantity(id,quantity){
        if(quantity < 1){
            this.remove(id);
            return;
        }
        const pr = this.findProductById(id);
        if(pr){
            pr.quantity = quantity;
        }
    }

    findProductById(id){
        return this.#products.find((pr)=> pr.id === id);
    }

    toJSON(){
        return this.#products;
    }

}