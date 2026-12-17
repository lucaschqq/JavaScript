const list = document.querySelector("#cart-list");
const shelfList = document.querySelector("#shelf");
const shelfTitle = document.querySelector("#shelf-title");

function showCart(cart) {
  list.replaceChildren();

  if (cart.length === 0) {
    const message = document.createElement("li");
    message.textContent = "Your cart is empty";
    list.append(message);
    return;
  }

  cart.forEach(function (item) {
    const line = document.createElement("li");
    line.textContent = item.name + " RM" + item.price;
    if (item.price <= 10) {
      line.classList.add("bargain");
    }
    list.append(line);
  });
}

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
];

showCart(cart);

function showShelf(cart, maxPrice) {
  shelfList.replaceChildren();

  const matches = cart.filter(function (item) {
    return item.price <= maxPrice;
  });

  shelfTitle.textContent = "Bargains (" + matches.length + ")";

  if (matches.length === 0) {
    const message = document.createElement("li");
    message.textContent = "No bargains today";
    shelfList.append(message);
    return;
  }

  matches.forEach(function (item) {
    const line = document.createElement("li");
    line.textContent = item.name + " RM" + item.price;
    shelfList.append(line);
  });
}


function showShelf(cart, maxPrice) {
  const shelfList = document.querySelector("#shelf");
  const shelfTitle = document.querySelector("#shelf-title");

  shelfList.innerHTML = "";

  const bargains = cart.filter((item) => item.price <= maxPrice);

  shelfTitle.textContent = `Bargains (${bargains.length})`;

  if (bargains.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.textContent = "No bargains today";
    shelfList.appendChild(emptyLi);
    return;
  }

  for (const item of bargains) {
    const li = document.createElement("li");
    li.textContent = `${item.name} RM${item.price}`;
    shelfList.appendChild(li);
  }
}