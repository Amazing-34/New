let a = 5;
let b = 10;

// Swap the values of a and b
let temp = a; // Store the value of a in a temporary variable
a = b;        // Assign the value of b to a
b = temp;     // Assign the value of temp (original a) to b

console.log("a:", a); // Output: a: 10
console.log("b:", b); // Output: b: 5