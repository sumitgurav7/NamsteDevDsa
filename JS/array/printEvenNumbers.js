/**
 * 
 * @param {list} arr
 * @returns {list} even numbers from the given list 
 */
function printEevenNumbers(arr) {
    let evenNums = [];
    for(let i = 0; i < arr.length; i++) {
        if(arr[i] % 2 === 0) {
            evenNums.push(arr[i]);
        }
    }
    return evenNums;
}

let a = [10, 3, 5, 2, 7, 6, 9];
console.log(printEevenNumbers(a));