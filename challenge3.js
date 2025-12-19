// Challenge 3: Even or Odd Checker File: challenge3.js Task: 
// Create a program that checks whether numbers from 1 to 20 are even or odd.
//  Requirements:

// Use a for loop to iterate from 1 to 20
// For each number, check if it's even or odd using the modulus operator
// Log each number with its classification ( console.log(number) )
// At the end, log the count of even and odd numbers
// Here should be the expected output:

// 1 is odd 2 is even 3 is odd ... 20 is even

let evenCount = 0;
let oddCount = 0;
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {  
        console.log(`${i} is even`);
        evenCount++;
    } else {
        console.log(`${i} is odd`);
        oddCount++;
    }
}
console.log(`Total even numbers: ${evenCount}`);
console.log(`Total odd numbers: ${oddCount}`);