// ================================
// Problem 1: Reverse a String
// ================================
function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("hello"));


// ================================
// Problem 2: Count Vowels
// ================================
function countVowels(str) {
  let vowels = ["a", "e", "i", "o", "u"];
  return str
    .toLowerCase()
    .split("")
    .filter(char => vowels.includes(char)).length;
}

console.log(countVowels("programming"));


// ================================
// Problem 3: Palindrome 
// ================================
function isPalindrome(str) {
  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));


// ================================
// Problem 4: Find Maximum 
// ================================
function findMax(arr) {
  return Math.max(...arr);
}

console.log(findMax([5, 1, 9, 3]));


// ================================
// Problem 5: Remove Duplicates
// ================================
function removeDuplicates(arr) {
  return [...new Set(arr)];
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));


// ================================
// Problem 6: Sum of Array
// ================================
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

console.log(sumArray([1, 2, 3, 4]));


// ================================
// Problem 7: Find Even Numbers
// ================================
function findEvenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
}

console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));


// ================================
// Problem 8: Capitalize Words 
// ================================
function capitalizeWords(str) {
  return str
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

console.log(capitalizeWords("hello world"));


// ================================
// Problem 9: Factorial 
// ================================
function factorial(num) {
  let result = 1;

  while (num > 0) {
    result *= num;
    num--;
  }
  return result;
}

console.log(factorial(5));


// ================================
// Problem 10: PingPong
// ================================
function pingPong() {
  for (let i = 1; i <= 20; i++) {
    let output =
      i % 15 === 0 ? "PingPong" :
      i % 3 === 0 ? "Ping" :
      i % 5 === 0 ? "Pong" :
      i;

    console.log(output);
  }
}

pingPong();
