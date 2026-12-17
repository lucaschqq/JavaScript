# Temperature converter: my answers

## 1. What was the output of the required tests, before the extra rules?
       1.86
       2.32.222222
       3.32
       4.null

## 2. What was the output of the six calls in "Extra rules"?
        1.212
        2.-40
        3.-459.67
        4.null
        5.null
        6.null

## 3. A classmate's version gives 86 for `temperatureConverter(30, "C")`, but a wrong result for `temperatureConverter(90, "F")`. What does it return, and which line is wrong? Why is the first formula correct without brackets?

```js
function temperatureConverter(temperature, unit) {
  if (unit === "C") {
    return temperature * 9 / 5 + 32;
  }
  if (unit === "F") {
    return temperature - 32 * 5 / 9;
  }
  return null;
}
```
return temperature -32 * 5 / 9; is wrong because there is no bracket or parentheses, the line return temperature * 9 / 5 + 32 works because multiplication and division have a higher order compared to addition.


## 4. Why is 0 a valid input for your function, but not for the shop function below?

Your function accepts a temperature of 0: `temperatureConverter(0, "C")` returns 32.

The function below calculates what a customer pays in an online shop. `unitPrice` is the price
of one item, and `quantity` is the number of items in the order. Delivery costs RM5, and it is
free when the order is RM50 or more. For a quantity of 0, the function returns `null`, not a
price.

```js
function calculateOrderTotal(unitPrice, quantity) {
  if (quantity <= 0) {
    return null;
  }

  const subtotal = unitPrice * quantity;

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```

Both functions get the number 0. Explain why 0 is a real input for one function, and why the
other function rejects it.


 0 in celsius is a possible and real thing however a 0 in terms of quantity means that it is empty,  therefore getting a null.
