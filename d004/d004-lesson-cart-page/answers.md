# Changing the page with JavaScript: my answers

## 1. A classmate wants to add a line to the list `<ul id="cart-list">`. What happens when this code runs? Why? What do they change?

```js
const list = document.querySelector("cart-list");
const line = document.createElement("li");
line.textContent = "ruler RM3";
list.append(line);
```
it will come back with typeerror because the ("cart-list"); does not have a # which will not make it look for the class id in the html, it should be const list = document.querySelector("#cart-list");.

## 2. A classmate wants to show "eraser RM2" as a new line in the list `<ul id="cart-list">`. The page shows no new line, and the Console shows no error. Why? What do they add?

```js
const list = document.querySelector("#cart-list");
const line = document.createElement("li");
line.textContent = "eraser RM2";
console.log(line.textContent);
```
it doesnt show any error because creating an element with document.createElement("li") only builds it in memory calling console.log(line.textContent) prints "eraser RM2" doesnt cause any error but  the new <li> isnt inserted into #cart-list on the page. they need to add list.append(line).


## 3. The page has a list `<ul id="cart-list">` with three `<li>` elements. A classmate wants all three lines to get the class `bargain`, but only the first one gets it. Why? How do they give the class to all three?

```js
const line = document.querySelector("#cart-list li");
line.classList.add("bargain");
```
this is because document.querySelector("#cart-list li") only matches and returns the first <li> inside #cart-list, so only that first item gets shown.it needs to use .forEach so that all matching elements are shown 
const lines = document.querySelectorAll("#cart-list li");
lines.forEach(function (line) {
  line.classList.add("bargain");
});


## 4. A customer types their name in a form, and the page shows it in a heading. A classmate's code is below. The customer types `<b>Ali</b>`. What does the heading show? Why?

```js
const title = document.querySelector("#title");
const customerName = "<b>Ali</b>";
title.textContent = "Welcome, " + customerName;
```
it will show literally "Welcome, <b>Ali</b>" because .textContent will read it literally instead of reading it as html tags that make it bold.

## 5. This function shows the names of the items in the list `<ul id="cart-list">`. The page starts with an empty list. How many lines does the list show after the three calls? Why? What do they change, so that the list shows only the items of the last call?

```js
const list = document.querySelector("#cart-list");

function showNames(names) {
  names.forEach(function (name) {
    const line = document.createElement("li");
    line.textContent = name;
    list.append(line);
  });
}

showNames(["pen", "bag"]);
showNames(["pen"]);
showNames(["ruler", "pencil"]);
```
the list will show 5 lines which is ("pen", "bag", "pen", "ruler", "pencil") because showNames() appends new
elements to list on every call without clearing existing items first.he should clear list at the start of showNames() before appending the new items so only the latest call's items appear.

const list = document.querySelector("#cart-list");

function showNames(names) {
  list.replaceChildren();

  names.forEach(function (name) {
    const line = document.createElement("li");
    line.textContent = name;
    list.append(line);
  });
}

showNames(["pen", "bag"]);
showNames(["pen"]);
showNames(["ruler", "pencil"]); // Shows only: ruler, pencil (2 lines)

## 6. In the challenge, `showShelf(cart, maxPrice)` shows each item that costs `maxPrice` or less in the list `#shelf`, and changes the heading `#shelf-title` to `Bargains (2)`, with the number of items on the shelf. A classmate's version writes the heading with this line. Which calls in this table give a wrong heading with their version? What do they show?

```js
shelfTitle.textContent = "Bargains (" + cart.length + ")";
```

The cart is notebook RM12, pen RM5, bag RM30 and pencil RM8.

| Call | The shelf shows | The heading |
| --- | --- | --- |
| `showShelf(cart, 10)` | pen RM5, pencil RM8 | `Bargains (2)` |
| `showShelf(cart, 4)` | No bargains today | `Bargains (0)` |
| `showShelf([], 10)` | No bargains today | `Bargains (0)` |
| `showShelf(cart, 30)` | all four items | `Bargains (4)` |

the cart has 4 items,using cart.length will always remain 4 even when fewer items cost maxPrice or less.showShelf(cart, 10), showShelf(cart, 4), and showShelf(cart, 30) gives a wrong heading.showShelf(cart, 10) shows Bargains (4) instead of Bargains (2) .showShelf(cart, 4) shows Bargains (4) instead of Bargains (0).showShelf(cart, 30) shows Bargains (4)—which matches by coincidence here because all 4 items in cart cost 30 or less (12, 5, 30, 8), even though it counted cart.length rather than the filtered bargains.
