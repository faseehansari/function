console.log("Task 01");

function add(a, b) {
    let sum = a + b;
    return sum
}

console.log(add(2, 3)); // 5
console.log(add(10, 5)); // 15


console.log("Task 02");
function multiply(a, b) {
    let multiply = a * b;
    return multiply
}

console.log(multiply(2, 4)); // 8
console.log(multiply(5, 3)); // 15

console.log("Task 03");
function greet(name) {
    return `Hello, ${name}`
}

console.log(greet("Ali"));
// Hello Ali

console.log(greet("Ahmed"));
// Hello Ahmed

console.log("Task 04");

function isEven(num) {
    //   if(num == 1 % 2){
        //     return true
        //   }else{
            //     return false
            //   }
 return num % 2 === 0;
}

console.log(isEven(8)); // true
console.log(isEven(7)); // false

console.log("Task 05");
function countItems(arr) {
    
    return arr.length
}

console.log(countItems([1, 2, 3 , 4])); // 4
console.log(countItems(["a", "b"])); // 2

console.log("Task 06");
function bigger(a, b) {
  if(a > b){
    return a
  }else{
    return b
  }
}

console.log(bigger(5, 110)); // 110
console.log(bigger(5, 10)); // 10
console.log(bigger(20, 3)); // 20
