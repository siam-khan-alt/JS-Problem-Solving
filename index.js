// Problem 1: Reverse a String
const reverseString = str => str.split("").reverse().join("");

// Problem 2: Count Vowels
const countVowels = str => {
    const vowels = "aeiouAEIOU";
    return str.split("").filter(char => vowels.includes(char)).length;
};

// Problem 3: Check for Palindrome
const isPalindrome = str => str === str.split("").reverse().join("");

// Problem 4: Find the Maximum Number
const findMax = arr => Math.max(...arr);

// Problem 5: Remove Duplicates from an Array
const removeDuplicates = arr => [...new Set(arr)];

// Problem 6: Sum of All Numbers in an Array
const sumArray = arr => arr.reduce((total, num) => total + num, 0);

// Problem 7: Find Even Numbers in an Array
const findEvenNumbers = arr => arr.filter(num => num % 2 === 0);

// Problem 8: Capitalize First Letter of Each Word
const capitalizeWords = str => 
    str.split(" ").map(word => word[0].toUpperCase() + word.slice(1)).join(" ");

// Problem 9: Find the Factorial of a Number
const factorial = n => {
    let res = 1;
    for (let i = 1; i <= n; i++) res *= i;
    return res;
};

// Problem 10: PingPong Challenge
const pingPong = () => {
    for (let i = 1; i <= 20; i++) {
        if (i % 3 === 0 && i % 5 === 0) console.log("PingPong");
        else if (i % 3 === 0) console.log("Ping");
        else if (i % 5 === 0) console.log("Pong");
        else console.log(i);
    }
};