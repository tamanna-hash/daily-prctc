//  Find the Sum of an Array  [Easy]
// Description: Write a function sumArray(arr) that returns the sum of all numbers in an array.
// Example:
// Input: [1, 2, 3, 4, 5]  → Output: 15
// Hint: Use reduce() or a for loop.
function sumArray(arr) {
    const sum = arr.reduce((acc, cur) => acc + cur, 0)
    return sum
}
// console.log(sumArray([1, 2, 3, 4, 5]));

function sumArray(arr) {
    let sum = 0
    for (i of arr) {
        sum = sum + i;
    }
    return sum
}
// console.log(sumArray([1,2,3,4,5]));

// Problem 12: Find Maximum Value in Array  [Easy]
// Description: Write a function findMax(arr) that returns the largest number in an array without using Math.max().
// Example:
// Input: [3, 1, 7, 2, 9]  → Output: 9
// Hint: Loop through and track the largest value found.
function findMax(arr) {
    const max = Math.max(...arr)
    return max
}
// console.log(findMax([3, 1, 7, 2, 9]))
function findMax(arr) {
    let max = arr[0]

    for (i = 0; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i]
        }
    }
    return max
}
// console.log(findMax([3, 1, 27, 2, 9]))

// Problem 13: Remove Duplicates from Array  [Easy]
// Description: Write a function removeDuplicates(arr) that returns a new array with duplicate values removed.
// Example:
// Input: [1, 2, 2, 3, 3, 4]  → Output: [1, 2, 3, 4]
// Hint: Use Set or filter() with indexOf().
// function removeDuplicates(arr){
//     const unique =new Set(arr)
//     return [...unique]
// }

function removeDuplicates(arr) {
    const unique = arr.filter((item, index) => {
        return arr.indexOf(item) === index
    })
    return unique
}
// console.log(removeDuplicates([1,5, 2, 2, 3, 3, 4]));
// Problem 14: Flatten a Nested Array  [Medium]
// Description: Write a function flattenArray(arr) that flattens one level of a nested array.
// Example:
// Input: [1, [2, 3], [4, 5]]  → Output: [1, 2, 3, 4, 5]
// Hint: Use flat() or reduce() with concat().


// function flattenArray(arr){
//     const flattened = arr.flat()
//     return flattened
// }
function flattenArray(arr) {
    const flattened = arr.reduce((acc, cur) => {
        return acc.concat(cur)
    }, [])
    return flattened
}

// console.log(flattenArray([1, [2, 3], [4, 5]]));
// Problem 15: Chunk an Array  [Medium]
// Description: Write a function chunkArray(arr, size) that splits an array into chunks of a given size.
// Example:
// Input: [1,2,3,4,5], 2  → Output: [[1,2],[3,4],[5]]
// Hint: Use a while loop with slice().
function chunkArray(arr, size) {
    const result = []
    let i = 0;
    while (i < arr.length) {
        result.push(arr.slice(i, i + size));
        i += size;
    }
    return result
}
console.log(chunkArray([1, 2, 3, 4, 5], 3));