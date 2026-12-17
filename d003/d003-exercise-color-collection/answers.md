# Color collection methods: my answers

## 1. For each task in Part 2, which method did you use, and what was the output?

| Task | Method | Output |
| --- | --- | --- |
| 1. pink |.find()  |"pink"  |
| 2. gray |.findIndex ()  |4  |
| 3. black | .some() | true |
| 4. uppercase | .map () |["AQUA","RED","BLUE","PINK","GRAY","CYAN","BLACK"]  |
| 5. one string | .join(", ") |"aqua,red,blue"  |

## 2. What was the output of the seven calls in "Extra rules"?
      1.findColor(shortColors, "pink") → "pink"
      2.findColor(shortColors, "Pink") → "pink"
      3.findColor(shortColors, "brown") → "not found"
      4.findColor([], "red") → "not found"
      5.colorsLongerThan(colors, 5) → ["yellow", "purple", "orange"]
      6.colorsLongerThan(colors, 6) → []
      7.colorsLongerThan(shortColors, 4) → []

## 3. A classmate must remove every size with more than four characters from `sizes`. What does this code print? Which size is wrong, and why? Give two ways to fix it.

```js
const sizes = ["small", "large", "medium", "tiny"];

for (let index = 0; index < sizes.length; index += 1) {
  if (sizes[index].length > 4) {
    sizes.splice(index, 1);
  }
}

console.log(sizes);
```
it will print large and tiny,large will be kept in the array because when sizes.splice (index,1) removes small, large will be the new index 0 and since the splice is (index,1) large being the new index 0 itll be skipped.It can be fixed if the splice is changed to (index,0).

## 4. A classmate wants to print "Black is in the palette" when the palette has the color black. What does this code print? Why? Which method must they use?

```js
const palette = ["black", "white"];

const hasBlack = palette.filter(function (color) {
  return color === "black";
});

if (hasBlack === true) {
  console.log("Black is in the palette");
} else {
  console.log("No black");
}
```
it will print no black because using .filter returns a new array of matches,.some() should be used instead because if it finds an element that is true it will return a boolean which is either true or false matching the condition if (hasBlack === true).
