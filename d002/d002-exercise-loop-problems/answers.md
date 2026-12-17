# Array and loop problems: my answers

## 1. What was the output of the required tests, before the extra rules?
       1.55
       2.30
       3.HelloWorldinJavaScript
       4.3

## 2. What was the output of the nine calls in "Extra rules"?
       1.4
       2.0
       3.8
       4.-4
       5.Hello World in JavaScript
       6."one"
       7.""
       8.null
       9.0

## 3. A classmate's `sumArray` must return the sum of all the numbers in the array. What does `sumArray([1, 2, 3])` print with this version? In which iteration does it go wrong, and why? Which character do you change to fix it?

```js
function sumArray(numbers) {
  let total = 0;
  for (let index = 0; index <= numbers.length; index += 1) {
    total = total + numbers[index];
  }
  return total;
}

console.log(sumArray([1, 2, 3]));
```

it goes wrong atindex <= numbers.length and should be changed to index < numbers.length because putting the = will make it read it one extra time.


## 4. A classmate's function must return how many items of `letters` are exactly the same as `specificLetter`. What happens when you call it? Why? How do you fix it?

```js
function countSpecificLetterFrequency(letters, specificLetter) {
  for (let index = 0; index < letters.length; index += 1) {
    let count = 0;
    if (letters[index] === specificLetter) {
      count = count + 1;
    }
  }
  return count;
}

console.log(countSpecificLetterFrequency(["a", "b", "a"], "a"));
```
let count = 0 be above the loop.