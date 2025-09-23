function mergesort(arr = []){
    if(arr.length <=1){
        return arr;
    }
    let mid = Math.floor(arr.length/2);
    let firstHalf = arr.slice(0, mid);
    let secondHalf = arr.slice(mid, arr.length);
    let firstSorted = mergesort(firstHalf);
    let secondSorted = mergesort(secondHalf);
    return mergeSorted(firstSorted, secondSorted);    
}

function mergeSorted(arr1 = [], arr2 = []){
    let sorted = [];
    let p1 = 0;
    let p2 = 0;
    for(let i = 0; i< arr1.length + arr2.length; i++){
        if(p1 === arr1.length && p2 === arr2.length){
            break;
        }
        if(arr1[p1] <= arr2[p2] || p2 == arr2.length ){
            sorted.push(arr1[p1]);
            p1++;
        }else if(arr1[p1] >= arr2[p2] || p1 == arr1.length){
            sorted.push(arr2[p2]);
            p2++;
        }
        
    }
    return sorted;
}



let arr = [5,2,4,1]

arr =mergesort(arr);

console.log(arr)
arr = [5,1,1,2,0,0];
arr = mergesort(arr);
console.log(arr);


arr = [2, -1, 3, 4]
arr = mergesort(arr);
console.log(arr);

arr = [13, -7, 0, 45, 65, -12, 29, 87, 34, 1]
arr = mergesort(arr);
console.log(arr);

arr = [95, 23, 48, -3, 66, 10, 0, 21, 9, 37]
arr = mergesort(arr);
console.log(arr);

arr = [100, 99, 98, 97, 96, 95, 94, 93, 92]
arr = mergesort(arr);
console.log(arr);

arr = [-50, 25, 33, 18, 0, -9, 40, 11, -21, 54]
arr = mergesort(arr);
console.log(arr);

arr = [9, 15, 16, 8, 4, -4, 2, 0, 20, 5, 6]
arr = mergesort(arr);
console.log(arr);


arr = [9,1,2,3,4,5];
arr = mergesort(arr);
console.log(arr);