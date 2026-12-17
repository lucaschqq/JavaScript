# Array methods: my answers

## 1. A classmate wants an array with the name of each item: `[ 'pen', 'bag' ]`. What does this code print? Why? Which method must they use?

```js
const cart = [
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
];

the code will print undefined because .foreach will always returned undefined.They should use .map() instead because it returns a new array following the return.

const names = cart.forEach(function (item) {
  return item.name;
});

console.log(names);
```


## 2. A classmate wants the price of the first item that costs less than RM10. What does this code print? Why? Which method must they use?

```js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "pencil", price: 8 },
];

const cheap = cart.filter(function (item) {
  return item.price < 10;
});

console.log(cheap.price);

```
it will print pen and pencil because .filter() will return an array with each item that is true. find() should be used instead so that it stops after it gets the first matching object.

## 3. A classmate wants the labels of the items of RM10 or less: `[ 'pen RM5' ]`. They put `map` before `filter`. What does this code print? Why? What do they change?

```js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
];

const labels = cart
  .map(function (item) {
    return item.name + " RM" + item.price;
  })
  .filter(function (label) {
    return label.price <= 10;
  });

console.log(labels);
```

it will print an empty array,map() converts each item object into a string like "pen RM5". Strings do not have a .price property, so label.price is undefined, and undefined <= 10 will turn out  to false for every element.they should put .filter first then only .map so that it can check the item.price while the item is still an object.

## 4. `getPrice` must return the price of the item with the name `name`. What do the two calls print? What must the function do when the item is not in the cart?

```js
function getPrice(cart, name) {
  const found = cart.find(function (item) {
    return item.name === name;
  });
  return found.price;
}

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
];

console.log(getPrice(cart, "pen"));
console.log(getPrice(cart, "ruler"));
```
getPrice for pen will print 5 but for getPrice ruler it prints undefined because ruler isnt in the array.


## 5. The receipt must show the names as `notebook, pen, bag`. A classmate writes this code. What does it print? What do they change?

```js
const names = ["notebook", "pen", "bag"];
console.log(names.toString());
```
it will print notebook,pen,bag they need to put names.join (", ") so that it will come out the way it is in the array with the " and space between the , .

## 6. `showBargains(cart, maxPrice)` returns one line with every item that costs `maxPrice` or less, for example `pen RM5, pencil RM8`, or `No bargains today` when there are none. A classmate's version keeps the items with `item.price < maxPrice`. Which call in this table gives a wrong result with their version? What does it return?

The cart is notebook RM12, pen RM5, bag RM30 and pencil RM8.

| Call | Result |
| --- | --- |
| `showBargains(cart, 10)` | `pen RM5, pencil RM8` |
| `showBargains(cart, 12)` | `notebook RM12, pen RM5, pencil RM8` |
| `showBargains(cart, 4)` | `No bargains today` |
| `showBargains([], 10)` | `No bargains today` |

showBargains (cart, 12) will only return pen and pencil because he uses item.price < maxPrice he should instead use item.price <= maxPrice.

## 7. In the challenge, `makeSaleCart(cart, discount)` returns a new cart in which each item costs `discount` less, and it must not change `cart`. A classmate writes this version. What are the three lines of output? Which rule does it break, and why?

```js
function makeSaleCart(cart, discount) {
  return cart.map(function (item) {
    item.price = item.price - discount;
    return item;
  });
}

const cart = [{ name: "pen", price: 5 }];
const saleCart = makeSaleCart(cart, 1);

console.log(cart[0].price);
console.log(saleCart === cart);
console.log(saleCart[0] === cart[0]);
```

it will return 4, false and true .it breaks the rule that makeSaleCart must not change cart, map() returns a new array, each element inside cart is an object reference. Mutating item.price = item.price - discount modifies the original object inside cart, instead return a new object { ...item, price: item.price - discount }.