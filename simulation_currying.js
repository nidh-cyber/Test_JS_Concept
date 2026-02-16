function curry (fn){
    return function curried(...args){
        if(args.length>=fn.length){
            return fn(...args);
        }
        return function(...nextarg){
            return curried(...args,...nextarg);
        };
    };
}
const sum=(a,b,c)=>a+b+c;
const curiedSum=curry(sum);

console.log(curiedSum(1)(2)(3));
console.log(curiedSum(1,2)(3));
console.log(curiedSum(1,2,3));


