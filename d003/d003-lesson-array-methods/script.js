const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
];

function makeSaleCart(cart, discount) {
  const result = [];

  for (const item of cart) {
    let newPrice = item.price - discount;
    if (newPrice < 0) {
      newPrice = 0;
    }

    result.push({
      name: item.name,
      price: newPrice,
    });
  }

  return result;
}


console.log(makeSaleCart(cart, 1));
console.log(makeSaleCart(cart, 6));
console.log(makeSaleCart(cart, 0));
console.log(makeSaleCart([], 6));
console.log(cart);