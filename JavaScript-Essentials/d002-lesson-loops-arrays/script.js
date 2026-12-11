const prices = [12, 5, 30, 8];
const budget = 40;

let total = 55;
while (total > budget) {
  const removed = prices.pop();
  console.log("Removed", removed);
  total = total - removed;
}

console.log(prices); // [ 12, 5 ]
console.log(total); // 17
