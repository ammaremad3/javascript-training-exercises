// // Exercise 1
//  function evenNumbers(params) {
//     let evenNumbers = [];
//     for (let i = 1; i <= params; i++) {
//         if (i % 2 === 0) {
//             evenNumbers.push(i);

//         }
//     }

// //    let j = 1;
// //     while (j <= 50) {
// //         if (j % 2 === 0) {
// //             evenNumbers.push(j);
// //         }
// //         j++;
// //     }
//     return evenNumbers;
// }

// console.log(evenNumbers(50));

//  // Exercise
//  function evenNumbers(params) {
//     let evenNumbers = [];
//     for (let i = 1; i <= params; i++) {
//         if (i % 2 === 0) {
//             evenNumbers.push(i);
//             evenNumbers.push(i);
//         }
//     }
//     return evenNumbers;
// }
// Exercise 3
//  function evenAndOddNumbers(params) {
//     let evenAndOddNumbers = [];
//     for (let i = 1; i <= params; i++) {
//         if (i % 2 === 0) {
//             evenAndOddNumbers.push(i);

//         }
//     }

//         let j = 1;
//      while (j <= 50) {
//          if (j % 2 === 1) {
//              evenAndOddNumbers.push(j);
//          }
//          j++;
//      }
//     return evenAndOddNumbers;
// }
// console.log(evenAndOddNumbers(50));

// function FizzBuzz(params) {
//     let fizzbuzz = [];
//     for (let i = 1; i <= params; i++) {
//         if (i % 3 === 0 && i % 5 === 0) {
//             fizzbuzz.push("FizzBuzz");
//         } else if (i % 3 === 0) {
//             fizzbuzz   .push("Fizz");
//         } else if (i % 5 === 0) {
//             fizzbuzz.push("Buzz");
//         } else {
//             fizzbuzz.push(i);

//         }
//     }
//     return fizzbuzz;
// }
// console.log(FizzBuzz(100));
//

//   function fizzBuzz(num) {
//     if (num % 3 === 0 && num % 5 === 0) {
//         return "FizzBuzz";
//     } else if (num % 3 === 0) {
//         return "Fizz";
//     } else if (num % 5 === 0) {
//         return "Buzz";
//     } else {
//         return num;
//     }
// }

// let results = [];
// for (let i = 1; i <= 100; i++) {
//     results.push(fizzBuzz(i));

// console.log(results);

// }
// Exercise 6
  function fizzBuzz(num) {
     if (num > 10) {
         return;
     }
     if (num % 3 === 0 && num % 5 === 0) {
         console.log("FizzBuzz");
     } else if (num % 3 === 0) {
                 console.log("Fizz");
     } else if (num % 5 === 0) {
         console.log("Buzz");
     } else {
         console.log(num);
     }
function rotateArray(arr, k) {
let n = arr.length;
for (let i = 0; i < k; i++) {
    let lastElement = arr[n - 1];
    for (let j = n - 1; j > 0; j--) {
        arr[j] = arr[j - 1];
    }
    arr[0] = lastElement;
}
return arr;
}
console.log(rotateArray([1, 2, 3, 4, 5], 2)); }
 fizzBuzz(1);

// Exercise 7
// function bankNotes(amount, banknotes) {
//   let result = [];
//   for (let i = 0; i < banknotes.length; i++) {
//     let currentNote = banknotes[i];
//     while (amount >= currentNote) {
//       amount -= currentNote;
//       result.push(currentNote);
//     }
//   }
//   return result;
// }
// console.log(bankNotes(57, [25, 10, 5, 1]));
// function countChar(str, char) {
//   let count = 0;
//   let lowerStr = str.toLowerCase();
//   let lowerChar = char.toLowerCase();
//   for (let i = 0; i < lowerStr.length; i++) {
//     if (lowerStr[i] === lowerChar) {
//       count++;
//     }
//   }
//   return count;
// }


// for (let i = 0; i <= 20; i++) {
//     console.log(i);
// }


// for (let i = 3; i <= 29; i++) {
//     if (i % 2 !== 0) {
//         console.log(i);
//     }
// }


// for (let i = 12; i >= -14; i--) {
//     if (i % 2 === 0) {
//         console.log(i);
//     }
// }


// for (let i = 50; i >= 20; i--) {
//     if (i % 3 === 0) {
//         console.log(i);
//     }
// }
// let str = 'CodingAcademy';
// let arr = [7, 500, 'KH404', 'black', 36];
// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
// }
// for (let i = str.length - 1; i >= 0; i--) {
//     console.log(str[i]);
// }
// let numbers = [7, 23, 18, 9, -13, 38, -10, 12, 0, 124];
// let evenNumbers = [];
// let oddNumbers = [];
// for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] % 2 === 0) {
//         evenNumbers.push(numbers[i]);
//     } else {
//         oddNumbers.push(numbers[i]);
//     }
// }
// console.log("Even numbers:", evenNumbers);
// console.log("Odd numbers:", oddNumbers);

// function generateMeal(numMeals) {
//     const proteins = ['chicken', 'pork', 'tofu', 'beef', 'fish', 'beans'];
//     const grains = ['rice', 'pasta', 'corn', 'potato', 'quinoa', 'crackers'];
//     const vegetables = ['peas', 'green beans', 'kale', 'edamame', 'broccoli', 'asparagus'];
//     const beverages = ['juice', 'milk', 'water', 'soy milk', 'soda', 'tea'];
//     const desserts = ['apple', 'banana', 'more kale', 'ice cream', 'chocolate', 'kiwi'];

//     const meals = [];

//     while (meals.length < numMeals) {
//         const protein = proteins[Math.floor(Math.random() * proteins.length)];
//         const grain = grains[Math.floor(Math.random() * grains.length)];
//         const vegetable = vegetables[Math.floor(Math.random() * vegetables.length)];
//         const beverage = beverages[Math.floor(Math.random() * beverages.length)];
//         const dessert = desserts[Math.floor(Math.random() * desserts.length)];

//         const isDuplicate = meals.some(meal =>
//             meal.protein === protein &&
//             meal.grain === grain &&
//             meal.vegetable === vegetable &&
//             meal.beverage === beverage &&
//             meal.dessert === dessert
//         );

//         if (!isDuplicate) {
//             meals.push({ protein, grain, vegetable, beverage, dessert });
//         }
//     }

//     return meals;
// }

// console.log(generateMeal(5));



