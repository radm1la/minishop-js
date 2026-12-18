export function debounce(func,delay = 250){
    //closure
    let timer;

    return (...args)=>{
        clearTimeout(timer);
        timer = setTimeout(()=> func(...args,delay));
    }
}