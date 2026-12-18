import { STORAGE_KEYS } from "../config/constants.js";
import { getFromStorage,setToStorage } from "./storage.service.js"
import { Cart } from "../models/Cart.js";

const subscribers = new Set();
const cart = new Cart(getFromStorage(STORAGE_KEYS.cart,[]));

export function getCart() {
    return cart;
}

export function saveCart(){
    setToStorage(STORAGE_KEYS.cart,cart);

    for(let s of subscribers){
        s(cart);
    }
}

export function onCartChange(subscriber) {
  subscribers.add(subscriber);
  return () => subscribers.delete(subscriber); 
}

