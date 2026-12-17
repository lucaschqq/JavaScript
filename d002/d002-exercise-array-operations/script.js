const favoriteFoods = [
  "pizza",
  "sushi",
  "nasi lemak",
  "roti canai",
  "ice cream",
];

function printItems(items) {
if (items.length == 0 ){
  console.log ("No items");
  return;
}


 for (let index = 0; index < items.length; index ++)  {
  console.log (index + 1 + ". " + items[index]);
 }
}
 
printItems(favoriteFoods);

// Apply push, pop, shift, unshift, splice, and slice in the required order.
// Print each returned value and the array state after every operation.

console.log(favoriteFoods.push ("laksa"))
printItems(favoriteFoods);

console.log(favoriteFoods.pop ())
printItems(favoriteFoods);

console.log(favoriteFoods.shift ())
printItems(favoriteFoods);

console.log(favoriteFoods.unshift("cendol"))
printItems(favoriteFoods);

console.log(favoriteFoods.splice (1,1))
printItems(favoriteFoods);

const selectedFoods=favoriteFoods.slice (0,3)
console.log (selectedFoods);
printItems(favoriteFoods);

console.log (selectedFoods);
console.log (favoriteFoods);

const snacks = ["satay", "kuih"];
console.log(snacks.pop());
console.log(snacks.shift());
console.log(snacks.pop());
printItems(snacks);

const drinks = ["teh tarik", "kopi", "sirap", "milo"];
console.log(drinks.splice(1, 2));
printItems(drinks);
console.log(drinks.slice(0, 5));


