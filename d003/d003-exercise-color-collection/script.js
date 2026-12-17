const colors = [
  "red",
  "green",
  "blue",
  "yellow",
  "pink",
  "purple",
  "gray",
  "orange",
  "cyan",
  "white",
];

colors.forEach(function (color) {
  console.log(color);
});


function colorLengthGreaterThanFour(color) {
  if (color.length > 4) {
    return true;
  }
  else {
    return false;
  }
}

const splicedColors = colors.slice();
for (let index = splicedColors.length - 1; index >= 0; index -= 1) {
  if (colorLengthGreaterThanFour(splicedColors[index])) {
    splicedColors.splice(index, 1);
  }
}

const shortColors = colors.filter(function (color) {
  return !colorLengthGreaterThanFour(color);
});

console.log(splicedColors);
console.log(shortColors);
console.log(colors);

shortColors.push("black");
shortColors.unshift("aqua");

const selectedColors = shortColors.slice(0, 3);

selectedColors.forEach(function (color) {
  console.log(color);
});

console.log(
  shortColors.find(function (color) {
    return color === "pink";
  })
);

console.log(
  shortColors.findIndex(function (color) {
    return color === "gray";
  })
);

console.log(
  shortColors.some(function (color) {
    return color === "black";
  })
);

console.log(
  shortColors.map(function (color) {
    return color.toUpperCase();
  })
);

console.log(selectedColors.join(", "));

function findColor(list, name) {
  const target = name.toLowerCase();
  const match = list.find(function (color) {
    return color.toLowerCase() === target;
  });
  return match !== undefined ? match : "not found";
}

function colorsLongerThan(list, length) {
  return list.filter(function (color) {
    return color.length > length;
  });
}

console.log(findColor(shortColors, "pink"));
console.log(findColor(shortColors, "Pink"));
console.log(findColor(shortColors, "brown"));
console.log(findColor([], "red"));
console.log(colorsLongerThan(colors, 5));
console.log(colorsLongerThan(colors, 6));
console.log(colorsLongerThan(shortColors, 4));