// const reverseString = (str) => [...str].reverse().join("");

// console.log(reverseString("ammar")); 

// const isPalindrome = (str) => {
//   const clean = str.toLowerCase();
//   return clean === [...clean].reverse().join("");
// };

// console.log(isPalindrome("Level")); 

// const fizzBuzz = (n) =>
//   `${n % 3 === 0 ? "Fizz" : ""}${n % 5 === 0 ? "Buzz" : ""}` || n;

// console.log(fizzBuzz(15)); 

// const countChar = (str, target) =>
//   [...str.toLowerCase()].filter((ch) => ch === target.toLowerCase()).length;

// console.log(countChar("JavaScript", "a")); 
// //arrays 
// const removeDuplicates = (arr) => [...new Set(arr)];

// console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); 

// const twoSum = (nums, target) => {
//   const seen = new Map();

//   for (const [index, num] of nums.entries()) {
//     const complement = target - num;
//     if (seen.has(complement)) {
//       return [seen.get(complement), index];
//     }
//     seen.set(num, index);
//   }
// };

// console.log(twoSum([2, 7, 11, 15], 9)); 

// const findMax = (arr) => Math.max(...arr);
// const findMin = (arr) => Math.min(...arr);

// console.log(findMax([14, 88, 32, 95, 41])); 
// console.log(findMin([14, 88, 32, 95, 41])); 

// const doubleEvens = (arr) =>
//   arr.filter((n) => n % 2 === 0).map((n) => n * 2);

// console.log(doubleEvens([1, 2, 3, 4, 5, 6])); 

//new quastions
const numberToDigits = (num) => [...`${Math.abs(num)}`].map(Number);

console.log(numberToDigits(12345)); 
console.log(numberToDigits(-907)); 

const filterOutValues = (arr, ...valuesToRemove) =>
  arr.filter((item) => !valuesToRemove.includes(item));

console.log(filterOutValues([1, 2, 3, 1, 2, 3], 2, 3));       
console.log(filterOutValues(["a", "b", "c", "d"], "b", "d")); 




const measureExecutionTime = (fn) => {
  const start = performance.now();
  fn();
  const end = performance.now();

  const duration = Math.round(end - start);
  console.log(`${duration} ms`);
};

measureExecutionTime(() => {
  let sum = 0;
  for (let i = 0; i < 1_000_000; i++) {
    sum += i;
  }
}); 