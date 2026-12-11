function calculateMemberTotal(unitPrice, quantity, isMember) {
if (quantity <=0) {
    return null;
}
else if (quantity >=10) {
    unitPrice -=1;
}

let deliveryFee = 0; 
if (!isMember && unitPrice*quantity <50) {
    deliveryFee=5;
}

return unitPrice*quantity+deliveryFee
}


console.log(calculateMemberTotal(12, 3, false));
console.log(calculateMemberTotal(12, 3, true));
console.log(calculateMemberTotal(12, 0, true));
console.log(calculateMemberTotal(6, 9, false));
console.log(calculateMemberTotal(6, 10, false));
console.log(calculateMemberTotal(5, 10, false));
console.log(calculateMemberTotal(5, 10, true));

