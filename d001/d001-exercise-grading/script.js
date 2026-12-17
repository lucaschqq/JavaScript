function determineGrade(score) {

if (score <0) {
  return null
}
else if (score >100) {
  return null
}
else if (typeof score !== "number") {
  return null
}
  
 else if (score >=95) {
  return "A+"
}
 else  if (score >= 90) {
    return "A"
  }
  else if (score >= 80) {
    return "B"
  }
  else if (score >=70) {
    return "C"
  }
  else if (score >= 60) {
    return "D"
  }
else if (score <60) {
  return "F"
}




}

const testScores = [90, 89, 80, 79, 70, 69, 60, 59, -1, 101, "eighty"];

for (const score of testScores) {
  console.log(determineGrade(score));
}

console.log(determineGrade(95));
console.log(determineGrade(94.5));
console.log(determineGrade(89.5));
console.log(determineGrade(59.5));
console.log(determineGrade(100.5));
console.log(determineGrade("85"));
