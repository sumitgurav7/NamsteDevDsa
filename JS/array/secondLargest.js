function secondLargest(arr) {
    let largest = -Infinity;
    let secondLargest = -Infinity;

    if(arr.length < 2) {
        return 'Array should have at least two numbers'; // Not enough elements to find the second largest
    }

    for(let i = 0; i < arr.length; i++) {
        if(arr[i] > largest) {
            secondLargest = largest;
            largest = arr[i];
        } else if(arr[i] > secondLargest && arr[i] !== largest) {
            secondLargest = arr[i];
        }
    } 

    if(secondLargest === -Infinity) {
        return 'No second largest found';
    }


    return secondLargest;

}

let a = [10, 3, 5, 2, 7, 6, 9];
console.log(secondLargest(a));
console.log(secondLargest([10]));
console.log(secondLargest([10, 10, 10]));
console.log(secondLargest([-10, -3, -5, -2, -7, -6, -9])); 
console.log(secondLargest([1.5, 2.3, 0.7, 4.6, 3.9]));
console.log(secondLargest([42]));
console.log(secondLargest([]));
console.log(secondLargest([5, 5, 4, 4, 3, 3, 2, 2, 1, 1]));
