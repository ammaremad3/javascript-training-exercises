function generateRangeError() {
  const arr = new Array(-5);
}

function generateReferenceError() {
  console.log(nonExistentVariable);
}

function generateURIError() {
  decodeURIComponent("%");
}

function generateTypeError() {
  const num = 42;
  num.toUpperCase();
}

function generateEvalError() {
  throw new EvalError("Invalid use of eval()");
}
const errorFunctions = [
  generateRangeError,
  generateReferenceError,
  generateURIError,
  generateTypeError,
  generateEvalError
];

errorFunctions.forEach((fn) => {
  try {
    fn();
  } catch (error) {
    console.log(`Caught [${error.name}]: ${error.message}`);
  }
});

function square(num) {
  if (typeof num !== "number" || Number.isNaN(num)) {
    throw "argument is not a number";
  }
  return num * num;
}

try {
  console.log(square(5));       
  console.log(square("hello")); 
} catch (error) {
  console.log("Error:", error); 
}