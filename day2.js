// Problem 6: Reverse a String  [Easy]
// Description: Write a function reverseString(str) that returns the reverse of a given string.
// Example:
// Input: 'hello'   → Output: 'olleh'Input: 'world'   → Output: 'dlrow'
// Hint: Use split(''), reverse(), and join('').

function reverseString(str) {
    const reverse = str.split('').reverse().join('')
    return reverse
}
// console.log(reverseString("face"));
// Problem 7: Count Vowels in a String  [Easy]
// Description: Write a function countVowels(str) that counts and returns the number of vowels (a, e, i, o, u) in a string.
// Example:
// Input: 'hello'   → Output: 2Input: 'javascript' → Output: 3
// Hint: Use a loop or match() with a regular expression.
function countVowels(str) {
    const vowel = str.match(/[aeiou]/gi).length
    return vowel
}
// console.log(countVowels("hello"));
//  Check Palindrome  [Easy]
// Description: Write a function isPalindrome(str) that returns true if the string reads the same forwards and backwards.
// Example:
// Input: 'racecar'  → Output: trueInput: 'hello'    → Output: false
// Hint: Compare the string to its reverse.
function isPalindrome(str) {
    const reverse = str.split('').reverse().join('')
    const isPalindrome = str === reverse
    return isPalindrome
}

// console.log(isPalindrome('madam'));
// Problem 9: Capitalize First Letter of Each Word  [Easy]
// Description: Write a function titleCase(str) that capitalizes the first letter of every word in a string.
// Example:
// Input: 'hello world'  → Output: 'Hello World'
// Hint: Use split(' '), map(), and join(' ').

function titleCase(str) {
    const capitalize = str.split(' ').map(s => (s.split('')[0].toUpperCase() + s.slice(1)))
    const capitalizeWord = capitalize.join(' ')
    return capitalizeWord
}
// console.log(titleCase("hello world"));
// Problem 10: Count Occurrences of a Character  [Easy]
// Description: Write a function countChar(str, char) that returns how many times a character appears in a string.
// Example:
// Input: 'banana', 'a'  → Output: 3
// Hint: Use split(char).length - 1 or a loop.
function countChar(str, char) {
    const count = str.split(char).length - 1;
    return count
}
// console.log(countChar("tama","t"));
function countChar(str, char) {
    let charCount = 0;
    for (i = 0; i < str.length; i++) {
        if (str[i] === char) {
            charCount++;
        }
    }
    return charCount
}
// console.log(countChar("banana","a"));