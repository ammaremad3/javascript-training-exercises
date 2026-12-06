// function strToArray(str) {
//   return str.trim().split(" ");
// }

// console.log(strToArray("jordan amman zarqa ")); 

// function numberToString(num) {
//   return "*".repeat(7) + num.toString().slice(7);
// }

// console.log(numberToString("0790977204")); 

// function emailSafe(email) {
//   let parts = email.split("@"); 
//   let name = parts[0].slice(0, Math.ceil(parts[0].length / 2)); 
//   return name + "...@" + parts[1]; 
// }
// console.log(emailSafe("john.doe@example.com")); 


// function capitafirstLetter(str) {
//   return str.charAt(0).toUpperCase() + str.slice(1);
// }
// console.log(capitafirstLetter("ammar emad ")); 

// function captalzieifsirstLetter(str) {
//   return str.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
// }
// console.log(captalzieifsirstLetter("ammar emad "));

// function flipNumber(num) {
//   return parseInt(num.toString().split("").reverse().join(""));
// }
// console.log(flipNumber(12345)); // Output: 54321


// function swapWay1(a, b) {
//   [a, b] = [b, a];
//   return `a=${a}, b=${b}`;
// }

// function swapWay2(a, b) {
//   let temp = a;
//   a = b;
//   b = temp;
//   return `a=${a}, b=${b}`;
// }

// function swapWay3(a, b) {
//     a = a + b;
//     b = a - b
//     a = a - b;
//     return `a=${a}, b=${b}`;
// }

// console.log(swapWay1(3, 4));
// console.log(swapWay2(3, 4)); 
// console.log(swapWay3(3, 4)); 



// function removeIndex(str , index) {
//   return str.slice(0, index) + str.slice(index + 1);
// } 
//      console.log(removeIndex("ammar", 2));

//      function mergeStrings(str1, str2) {
//         return str1.slice(1) + str2.slice(1);
//       }
//       console.log(mergeStrings("ammar", "emad"));


//       function checkCharacters(str , char) {
// return str[0] === char || str[str.length - 1] === char;
//       }
//       console.log(checkCharacters("emmae", "e"));

    
// function stringToArray(str) {
//   return str.split(" ").map(letter => letter.slice(0, 1).toUpperCase() + letter.slice(1));
// }   
// console.log(stringToArray("ammar emad")); 

// function reorderAlphabetically(str) {
//   return str.toLowerCase().split("").sort().join("");
// }
// console.log(reorderAlphabetically("ammar emad"));
const user = {
    name: "Ahmad",
    age: null
};

console.log(Object.hasOwn(user, "age"));
console.log(Object.hasOwn(user, "city"));