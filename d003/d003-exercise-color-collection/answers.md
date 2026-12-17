# Color collection methods: my answers

## 1. For each task in Part 2, which method did you use, and what was the output?

| Task | Method | Output |
| --- | --- | --- |
| 1. pink |  |  |
| 2. gray |  |  |
| 3. black |  |  |
| 4. uppercase |  |  |
| 5. one string |  |  |

## 2. What was the output of the seven calls in "Extra rules"?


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

