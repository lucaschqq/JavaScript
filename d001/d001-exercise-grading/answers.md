# Grading system: my answers

## 1. What was the output of the required tests, before the extra rules?
       1.A
       2.B
       3.B
       4.C
       5.C
       6.D
       7.D
       8.F
       9.null
       10.null
       11.null


## 2. What was the output of the six calls in "Extra rules"?
       1.A+
       2.A
       3.B
       4.F
       5.null
       6.null

## 3. A classmate wrote the checks from the lowest grade up. Which grades can this function return? Give one score that gets a wrong grade, and explain why.

```js
function determineGrade(score) {
  if (score >= 60) {
    return "D";
  }
  if (score >= 70) {
    return "C";
  }
  if (score >= 80) {
    return "B";
  }
  if (score >= 90) {
    return "A";
  }
  return "F";
}
```

This function can only return a D or an F because every score that is higher than 70 is still >=60.
