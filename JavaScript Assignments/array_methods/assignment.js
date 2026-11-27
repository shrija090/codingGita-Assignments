```javascript
// ===============
// PUSH()
// ===============

// 1
const colors1 = ["Red", "Blue", "Green"];

colors1.push("Yellow", "Purple");

console.log(colors1);

// 2
const numbers1 = [];

numbers1.push(5);
numbers1.push(10);
numbers1.push(15);

console.log(numbers1);

// 3
const items = ["Pen", "Book"];

items.push("Eraser", "Scale");

console.log(items);

// 4
// push() adds new elements at the end of an array.

// 5
// Yes, push() modifies the original array.


// ===============
// POP()
// ===============

// 1
const numbers2 = [10, 20, 30, 40, 50];

let removed1 = numbers2.pop();
let removed2 = numbers2.pop();

console.log(numbers2);
console.log(removed1);
console.log(removed2);

// 2
const colors2 = ["Red", "Blue", "Green"];

let removed3 = colors2.pop();

console.log(colors2);
console.log(removed3);

// 3
const numbers3 = [100, 200, 300, 400];

let removed4 = numbers3.pop();

console.log(removed4);
console.log(numbers3);

// 4
// pop() returns the last removed element.

// 5
// Calling pop() on an empty array returns undefined.


// ===============
// UNSHIFT()
// ===============

// 1
const languages1 = ["CSS", "JavaScript"];

languages1.unshift("HTML");

console.log(languages1);

// 2
const numbers4 = [20, 30];

numbers4.unshift(5, 10);

console.log(numbers4);

// 3
const cities1 = [];

cities1.unshift("Ahmedabad");
cities1.unshift("Surat");
cities1.unshift("Rajkot");

console.log(cities1);

// 4
// unshift() adds new elements at the beginning of an array.

// 5
// Yes, unshift() can add multiple elements at the same time.


// ===============
// SHIFT()
// ===============

// 1
const cities2 = ["Ahmedabad", "Surat", "Rajkot", "Vadodara"];

let removed5 = cities2.shift();

console.log(cities2);
console.log(removed5);

// 2
const numbers5 = [10, 20, 30, 40];

let removed6 = numbers5.shift();
let removed7 = numbers5.shift();

console.log(numbers5);
console.log(removed6);
console.log(removed7);

// 3
const fruits1 = ["Apple", "Banana", "Mango"];

let removed8 = fruits1.shift();

console.log(removed8);
console.log(fruits1);

// 4
// shift() removes the first element, whereas pop() removes the last element.

// 5
// shift() returns the removed first element.


// ===============
// INDEXOF()
// ===============

// 1
const fruits2 = ["Apple", "Banana", "Mango", "Orange", "Grapes", "Pineapple"];

console.log(fruits2.indexOf("Mango"));
console.log(fruits2.indexOf("Watermelon"));

// 2
const letters1 = ["A", "B", "C", "B", "D"];

console.log(letters1.indexOf("B"));

// 3
const students1 = ["Rahul", "Jenil", "Mahir", "Arjun"];

console.log(students1.indexOf("Jenil"));

// 4
// indexOf() returns -1 if the element is not found.

// 5
// It returns the index of the first occurrence of the element.


// ===============
// LASTINDEXOF()
// ===============

// 1
const numbers6 = [10, 20, 30, 20, 40, 20];

console.log(numbers6.lastIndexOf(20));

// 2
const letters2 = ["X", "Y", "Z", "Y", "X"];

console.log(letters2.lastIndexOf("Y"));
console.log(letters2.lastIndexOf("X"));

// 3
const numbers7 = [5, 10, 15, 10, 20];

console.log(numbers7.lastIndexOf(10));

// 4
// indexOf() returns the first occurrence, whereas lastIndexOf() returns the last occurrence.

// 5
// We use lastIndexOf() when we want to find the last occurrence of an element.


// ===============
// INCLUDES()
// ===============

// 1
const friends = ["Rahul", "Jenil", "Mahir", "Arjun"];

if (friends.includes("Jenil")) {
    console.log("Name is present");
} else {
    console.log("Name is not present");
}

// 2
const numbers8 = [11, 22, 33, 44];

console.log(numbers8.includes(33));
console.log(numbers8.includes(55));

// 3
const subjects1 = ["JavaScript", "Python", "HTML", "CSS"];

console.log(subjects1.includes("Python"));
console.log(subjects1.includes("Maths"));

// 4
// includes() returns true if an element is found and false if it is not found.

// 5
// Yes, includes() works with both numbers and strings.


// ===============
// REVERSE()
// ===============

// 1
const numbers9 = [10, 20, 30, 40, 50];

console.log("Before:", numbers9);

numbers9.reverse();

console.log("After:", numbers9);

// 2
const letters3 = ["A", "B", "C", "D"];

letters3.reverse();

console.log(letters3);

// 3
const cities3 = ["Ahmedabad", "Surat", "Rajkot", "Vadodara"];

cities3.reverse();

console.log(cities3);

// 4
// reverse() modifies the original array.

// 5
// In-place means that the original array is modified directly instead of creating a new array.


// ===============
// SORT()
// ===============

// 1
const students2 = ["Rahul", "Jenil", "Mahir", "Arjun", "Karan"];

students2.sort();

console.log(students2);

// 2
const animals = ["Dog", "Cat", "Elephant", "Ant"];

animals.sort();

console.log(animals);

// 3
const numbers10 = [40, 100, 5, 25];

numbers10.sort();

console.log(numbers10);

// 4
// sort() converts numbers into strings and sorts them alphabetically by default, which can produce an unexpected numerical order.

// 5
// Yes, sort() modifies the original array.


// ===============
// JOIN()
// ===============

// 1
const languages2 = ["JavaScript", "Python", "Java", "C++"];

let result1 = languages2.join(" | ");

console.log(result1);

// 2
const languages3 = ["HTML", "CSS", "JavaScript"];

let result2 = languages3.join(" - ");

console.log(result2);

// 3
const subjects2 = ["Maths", "Science", "Computer"];

let result3 = subjects2.join(" / ");

console.log(result3);

// 4
// If no separator is passed, join() uses a comma (,) by default.

// 5
// join() returns a string.


// ===============
// CONCAT()
// ===============

// 1
const arr1 = [10, 20, 30];
const arr2 = [40, 50, 60];

const result4 = arr1.concat(arr2);

console.log(result4);
console.log(arr1);
console.log(arr2);

// 2
const arr3 = [1, 2];
const arr4 = [3, 4];

const result5 = arr3.concat(arr4);

console.log(result5);

// 3
const arr5 = [1, 2];
const arr6 = [3, 4];
const arr7 = [5, 6];

const result6 = arr5.concat(arr6, arr7);

console.log(result6);

// 4
// No, concat() does not modify the original arrays. It returns a new array.

// 5
// Yes, multiple arrays can be combined using one concat() call.


// ===============
// SLICE()
// ===============

// 1
const numbers11 = [5, 10, 15, 20, 25, 30];

const result7 = numbers11.slice(2, 5);

console.log(result7);

// 2
const numbers12 = [10, 20, 30, 40, 50];

const result8 = numbers12.slice(1, 4);

console.log(result8);
console.log(numbers12);

// 3
const numbers13 = [10, 20, 30, 40, 50, 60];

const result9 = numbers13.slice(0, 3);

console.log(result9);

// 4
// No, slice() does not modify the original array.

// 5
// If the second argument is omitted, slice() extracts elements from the starting index to the end of the array.


// ===============
// SPLICE()
// ===============

// 1
const students3 = ["Jenil", "Mahir", "Arjun"];

students3.splice(1, 0, "Krishna");

console.log(students3);

// 2
const numbers14 = [10, 20, 30, 40, 50];

numbers14.splice(1, 2, 25);

console.log(numbers14);

// 3
const numbers15 = [100, 200, 300];

numbers15.splice(1, 1, 250);

console.log(numbers15);

// 4
// slice() extracts elements without changing the original array, whereas splice() can add, remove, or replace elements in the original array.

// 5
// Yes, splice() modifies the original array.


// ===============
// TOSTRING()
// ===============

// 1
const movies = ["Avatar", "Titanic", "Frozen", "Inception"];

let result10 = movies.toString();

console.log(result10);

// 2
const numbers16 = [1, 2, 3, 4];

let result11 = numbers16.toString();

console.log(result11);

// 3
const subjects3 = ["Maths", "Science", "Computer"];

let result12 = subjects3.toString();

console.log(result12);

// 4
// toString() converts an array into a comma-separated string, whereas join() allows us to choose a separator.

// 5
// toString() uses a comma (,) as the default separator.


// ===============
// FILL()
// ===============

// 1
const numbers17 = [1, 2, 3, 4, 5, 6];

numbers17.fill(10);

console.log(numbers17);

// 2
const numbers18 = [1, 2, 3, 4, 5];

numbers18.fill(0);

console.log(numbers18);

// 3
const values = [1, 2, 3, 4];

values.fill("Hello");

console.log(values);

// 4
// Yes, fill() modifies the original array.

// 5
// Yes, fill() can change only a part of an array by specifying the start and end indexes.
```