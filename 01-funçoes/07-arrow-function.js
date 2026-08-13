// tradicional
function multiuplicar(a ,b){
    return a * b;
}

// anonima
const multiuplicaranomima = function (a,b){
    return a * b;

}
// arrow function
const multiuplicarArrow = (a,b) => {
    return a * b;

};
console.log(multiuplicar)(5, 7); ;
console.log(multiuplicaranomima)(5, 7); 
console.log(multiuplicarArrow)(5, 7);   