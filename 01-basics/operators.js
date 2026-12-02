//  Cash flow ratio
function cashFlowRatio(cash, currentLiabilities) {
    return cash / currentLiabilities;
}
console.log(cashFlowRatio(1000, 500)); 


//  Net income
function netIncome(revenues, expenses) {
    return revenues - expenses;
}
console.log(netIncome(1000, 500)); 

//  Total assets
function totalAssets(liabilities, equity) {
    return liabilities + equity;
}
console.log(totalAssets(1000, 500)); 


//  Net income (using profit margin and sales)
function netIncomeFromMargin(profit, sales) {
    return profit * sales;
}
console.log(netIncomeFromMargin(1000, 500)); 


//  Average
function average(num1, num2, num3) {
    return (num1 + num2 + num3) / 3;
}
console.log(average(7, 9, 2)); 


// Discount
function discount(price, discountPercent) {
    return price - (price * (discountPercent / 100));
}
console.log(discount(150, 30)); 

// Age limit
function ageLimit(age) {
    return age > 18 && age < 30;
}
console.log(ageLimit(20)); 


//  Exponential
function exponential(num1, num2) {
    return num1 ** num2; 
}
console.log(exponential(2, 3)); 


// Remainder
function remainder(num1, num2) {
    return num1 % num2;
}
console.log(remainder(10, 4)); 