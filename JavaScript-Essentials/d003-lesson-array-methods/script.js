const cart = [];

function isPen(item) {
  return item.name === "pen";
}

console.log(cart.map(isPen));
console.log(cart.filter(isPen));
console.log(cart.find(isPen));
console.log(cart.findIndex(isPen));
console.log(cart.some(isPen));
