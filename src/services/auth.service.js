import { Toast } from "../components/Toast.js";
import { STORAGE_KEYS } from "../config/constants.js";

let authToken = null;

export function setToken(token,username){
    authToken = token;
    sessionStorage.setItem(STORAGE_KEYS.username,username);
}

export function getToken(){
    return authToken;
}

export function logout(){
    authToken = null;
    sessionStorage.removeItem(STORAGE_KEYS.username);
    new Toast('You logged out, Bye Bye!').show();
}

export function getUsername(){
    return sessionStorage.getItem(STORAGE_KEYS.username);
}



