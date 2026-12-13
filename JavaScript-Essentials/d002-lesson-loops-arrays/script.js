function collectBargains(prices, maxPrice) {
  const bargains = [];

  for (const price of prices) {
    if (price <= maxPrice) {
      bargains.push(price);
    }
  }

  return bargains;
}

const prices = [12, 5, 30, 8];
console.log(collectBargains(prices, 10));
console.log(collectBargains(prices, 12));
console.log(collectBargains(prices, 4));
console.log(collectBargains([], 10));
console.log(prices);