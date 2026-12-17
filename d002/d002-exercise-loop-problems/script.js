function sumArray(numbers) {
  let subtotal = 0;

  for (let index = 0; index < numbers.length; index += 1) {
    if (typeof numbers[index] === "number") {
      subtotal = subtotal + numbers[index];
    }
  }

  return subtotal;
}

function sumEvenNumbers(numbers) {
  let total = 0;

  for (let index = 0; index < numbers.length; index += 1) {
    if (typeof numbers[index] === "number" && numbers[index] % 2 === 0) {
      total = total + numbers[index];
    }
  }

  return total;
}

function concatenateStrings(strings) {
  let text = "";

  for (let index = 0; index < strings.length; index += 1) {
    if (index > 0) {
      text = text + " ";
    }
    text = text + strings[index];
  }

  return text;
}

function countSpecificLetterFrequency(letters, specificLetter) {
  if (typeof specificLetter !== "string") {
    return null;
  }

  let same = 0;

  for (let index = 0; index < letters.length; index += 1) {
    if (letters[index] === specificLetter) {
      same = same + 1;
    }
  }

  return same;
}


console.log(sumArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); // 55
console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); // 30
console.log(concatenateStrings(["Hello", "World", "in", "JavaScript"])); // HelloWorldinJavaScript
console.log(
  countSpecificLetterFrequency(["a", "b", "a", "c", "b", "a", "d"], "a"),
); // 3
console.log(sumArray([1, "2", 3]));
console.log(sumArray(["a", "b"]));
console.log(sumEvenNumbers([2, "4", 6]));
console.log(sumEvenNumbers([-4, 3, "8"]));
console.log(concatenateStrings(["Hello", "World", "in", "JavaScript"]));
console.log(concatenateStrings(["one"]));
console.log(concatenateStrings([]));
console.log(countSpecificLetterFrequency(["a", "b", "a"], 1));
console.log(countSpecificLetterFrequency([], "a"));

