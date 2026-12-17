// Problem 1: Swap Two Variables  [Easy]
// Description: Write a function that swaps the values of two variables without using a third variable.

function swap(a, b) {
    [a, b] = [b, a]
    return [a, b]
}
// console.log(swap(5, 10))

// array destructuring or arithmetic operators.
//  take an array and then assign the values in reverse order.

// concatenate the values keep that in variable a and then 
// subtract the second value from total0 that's the value of second one and later......
function swap2(a, b) {
    a = a + b;
    b = a - b;
    a = a - b
    return [a, b]
}

// console.log(swap2(10,8));

// Problem 2: Check Even or Odd  [Easy]
// Description: Write a function isEven(n) that returns true if a number is even, and false if it is odd.

function isEven(x) {
    if (x % 2 === 0) {
        return true
    }
    return false
}

// console.log(isEven(21));

// modulus operator it checks if the number is even or odd. It check if the remainder is 0 it's even and if there's remainder it's odd.

// Problem 3: Find the Largest of Three Numbers  [Easy]
// Description: Write a function largest(a, b, c) that returns the largest of three numbers.
// Example:
// Input: 3, 7, 5  → Output: 7
// Hint: Use Math.max() or if-else conditions.

function Largest(a, b, c) {
    const max = Math.max(a, b, c)
    return max
}
// console.log(Largest(10,14,28));

function Largest(a, b, c) {
    if (a > b & a > c) {
        return a
    }
    else if (b > a & b > c) {
        return b
    }
    else {
        return c
    }
}
// console.log(Largest(10,14,28));

//  Celsius to Fahrenheit  [Easy]
// Description: Write a function toFahrenheit(celsius) that converts a Celsius temperature to Fahrenheit.
// Example:
// Input: 0   → Output: 32Input: 100 → Output: 212
// Hint: Formula: (C × 9/5) + 32

function toFahrenheit(celsius) {
    const c = celsius
    const f = (c * (9 / 5)) + 32
    return f
}

// console.log(toFahrenheit(24));
// I use the Fahrenheit conversion formula. First, I multiply the Celsius value by 9/5, then add 32, and return the result.



// Problem 5: Check Positive, Negative or Zero  [Easy]
// Description: Write a function checkSign(n) that returns 'positive', 'negative', or 'zero' based on the value of n.
// Example:
// Input: -5  → Output: 'negative'Input: 0   → Output: 'zero'
// Hint: Use if-else if-else statements.

function checkSign(n) {
    if (n > 0) {
        return "positive"
    }
    else if (n < 0) {
        return "negative"
    }
    else { return "zero" }
}
// console.log(checkSign(0));
