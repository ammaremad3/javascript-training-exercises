// const person = {
//   name: "Ammar",
//   age: 22,
//   email: "ammar@example.com"
// };


// const jsonString = JSON.stringify(person);
// console.log("JSON String:", jsonString);


// const parsedPerson = JSON.parse(jsonString);
// console.log("Parsed Object:", parsedPerson);

// const countProperties = (obj) => Object.keys(obj).length;

// console.log("Properties count:", countProperties(person)); 

// const library = {
//   books: [
//     { title: "Clean Code", author: "Robert C. Martin", publicationDate: "2008-08-01" },
//     { title: "The Pragmatic Programmer", author: "Andrew Hunt", publicationDate: "1999-10-20" },
//     { title: "You Don't Know JS", author: "Kyle Simpson", publicationDate: "2014-12-27" }
//   ]
// };

// const getBookTitles = (data) => data.books.map((book) => book.title);

// console.log("Book Titles:", getBookTitles(library));


 const classroom = {
   students: [
     { name: "Tariq", grade: 88 },
     { name: "Layla", grade: 94 },
     { name: "Zaid", grade: 76 }
   ]
 };

// const getAverageProperty = (data, prop) => {
//   const list = data.students;
//   const total = list.reduce((sum, item) => sum + item[prop], 0);
//   return Number((total / list.length).toFixed(2));
// };

// console.log("Average Grade:", getAverageProperty(classroom, "grade")); 


// const store = {
//   products: [
//     { name: "Keyboard", price: 45, quantity: 3 },
//     { name: "Mouse", price: 25, quantity: 4 },
//     { name: "Monitor", price: 200, quantity: 2 }
//   ]
// };

// const calculateTotalRevenue = (data) =>
//   data.products.reduce((total, item) => total + item.price * item.quantity, 0);

// console.log("Total Revenue:", calculateTotalRevenue(store)); 


const sortByProperty = (data, prop) =>
  [...data.students].sort((a, b) => a[prop] - b[prop]);

console.log("Sorted by grade:", sortByProperty(classroom, "grade"));


// const worldData = {
//   cities: [
//     { name: "Amman", population: 4000000, country: "Jordan" },
//     { name: "Tokyo", population: 37400000, country: "Japan" },
//     { name: "Cairo", population: 21300000, country: "Egypt" }
//   ]
// };

// const getCitiesByPopulationDesc = (data) =>
//   [...data.cities]
//     .sort((a, b) => b.population - a.population)
//     .map((city) => city.name);

// console.log("Cities (Desc):", getCitiesByPopulationDesc(worldData));
// // ['Tokyo', 'Cairo', 'Amman']