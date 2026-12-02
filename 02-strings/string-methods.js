const text = "Welcome to Orange";

// 1. Output: WELCOME TO ORANGE
console.log(text.toUpperCase());

// 2. Output: TO
console.log(text.slice(8, 10).toUpperCase());

// 3. Output: Hello from Orange
console.log(text.replace("Welcome to", "Hello from"));

// 4. Output: welcome to orange
console.log(text.toLowerCase());

// 5. Output: 17
console.log(text.length);

// 6. Output: Welcome to “Orange”
console.log(text.replace("Orange", '“Orange”')); // أو باستخدام \"Orange\"

// 7. Output: Welcome to Orange Jordan

console.log(`Welcome to Orange ${"Jordan"}`); //  باستخدام القوالب النصية (Template literals)
function replaceFirstLetter(word) {
    let firstLetter = word.slice(0, 1);
    let rest = word.slice(1).replaceAll(firstLetter, "*");
    return firstLetter + rest;
}

console.log(replaceFirstLetter("ammar"));
const numbers = [10, 20, 30];
numbers[0] = 100;
console.log(numbers);