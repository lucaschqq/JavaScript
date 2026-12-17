# DOM manipulation challenge: my answers

## 1. After Part 1, what does the Console show for the elements that you logged? What does the Elements panel show inside `<div id="container">`?
 
console

<h1 id="heading">Challenge</h1>
<p id="description">Starting description</p>
<div id="box">Box</div>
<p id="removable-note">Remove this note with JavaScript.</p>

element

<div id="box" class="is-blue">Box</div> 
<button type="button">Click Me</button>

## 2. What was the output of the seven calls in "Extra rules"? What does the page show after them?

     1. addButton("Save") → 2 
     2.addButton("") → 2
     3.addButton("Cancel") → 3 
     4.removeById("box") → true 
     5.removeById("box") → false 
     6.removeById("removable-note") → false 
     7. removeById("heading") → true 


## 3. A classmate wants to turn the box blue. The CSS has the rule `#box.is-blue { background: blue; }`. The box stays red, and the Console shows no error. Why? What do they change?

```js
const box = document.querySelector("#box");
box.classList.add(".is-blue");
```
the box.classList.add(".is-blue") should be changed to ("is-blue") without the dot because putting the dot there makes it not match with the Css.


## 4. A classmate wants to remove the note `<p id="removable-note">`. What happens when this code runs? Why? What do they change?

```js
const notes = document.querySelectorAll("#removable-note");
notes.remove();
```
What happens: It throws a TypeError: notes.remove is not a function (stopping script execution at that line).
Why: document.querySelectorAll() returns a NodeList, not a single Element. A NodeList does not have a .remove() method (individual elements do).
What to change: Use querySelector() for a single element, or loop over notes if selecting multiple elements:

## 5. A classmate writes this code to change the heading `<h1 id="heading">`. What does the Console show? Why? What do they change?

```js
const heading = document.querySelector("heading");
heading.textContent = "DOM Manipulation Challenge";
```

it will show a typeerror because the document.querySelector("heading"); does not have a # it should be document.querySelector("#heading"); without the # it does not read it as an id that connects it with the html.