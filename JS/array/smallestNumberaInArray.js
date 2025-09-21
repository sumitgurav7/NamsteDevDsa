function smallestNumberInArray(arr) {
    let smallest = Infinity;
    for(let i = 0; i < arr.length; i++) {
        if(arr[i] < smallest) {
            smallest = arr[i];
        }
    }
    return smallest;
 
}

let a = [10, 3, 5, 2, 7, 6, 9];
console.log(smallestNumberInArray(a));
console.log(smallestNumberInArray([-10, -3, -5, -2, -7, -6, -9]));
console.log(smallestNumberInArray([1.5, 2.3, 0.7, 4.6, 3.9]));
console.log(smallestNumberInArray([42]));
console.log(smallestNumberInArray([]));