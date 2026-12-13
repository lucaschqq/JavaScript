# Basic calculator: my answers

## 1. What was the output of the required tests, before the extra rules?
       1.15
       2.5
       3.50
       4.2
       5.null
       6.null
## 2. What was the output of the five calls in "Extra rules"?
       1.7.5
       2.5
       3.Cannot divide by zero
       4.Unknown operation
       5.Unknown operation

## 3. A classmate checks for zero first. What does `basicCalculator(10, 0, "add")` return? Is that right? Where must the check for zero go?

```js
function basicCalculator(firstNumber, secondNumber, operation) {
  if (secondNumber === 0) {
    return null;
  }
  if (operation === "add") {
    return firstNumber + secondNumber;
  }
  if (operation === "subtract") {
    return firstNumber - secondNumber;
  }
  if (operation === "multiply") {
    return firstNumber * secondNumber;
  }
  if (operation === "divide") {
    return firstNumber / secondNumber;
  }
  return null;
}
```
The check for zero should go in the divide section.

