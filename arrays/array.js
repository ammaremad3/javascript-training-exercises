// let names = ["Coding", "Academy", "By", "Orange"];

// let arr1 = [...names];
// arr1.push("Jordan");
// console.log(arr1);

// console.log(names.slice(0, 2));

// let arr3 = [...names];
// arr3.unshift("Welcome", "To");
// console.log(arr3);

// let arr4 = [...names];
// arr4.shift();
// console.log(arr4);

// console.log(names.join(" "));

// console.log(names);

// let arr7 = [...names];
// arr7.splice(1, 2); 
// console.log(arr7);

// var fruit = ["banana", "apple", "orange", "watermelon"];
// var vegetables = ["carrot", "tomato", "pepper", "lettuce"];

// vegetables.pop(); 
// fruit.shift(); 

// let orangeIndex = fruit.indexOf("orange"); 


// fruit.push(orangeIndex); 

// let vegLength = vegetables.length; 


// vegetables.push(vegLength); 

// let food = fruit.concat(vegetables); 


// food.splice(4, 2); 

// food.reverse(); 

// let foodString = food.join(","); 
// console.log(foodString); 
function greet() {
    return "Hello";
}

const a = greet;
const b = greet();

console.log(typeof a);
console.log(typeof b);