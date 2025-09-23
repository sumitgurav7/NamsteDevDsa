function selection(arr){
    for (let i = 0; i < arr.length; i++) {
        let smallestElemnt = i;
        let isSwappable = false;
        for (let j  = i+1; j   < arr.length; j++) {
            if(arr[smallestElemnt] > arr[j] ){
                smallestElemnt = j;
                isSwappable = true;
            }            
        }
        if(isSwappable){
            let temp = arr[i];
            arr[i] = arr[smallestElemnt];
            arr[smallestElemnt] = temp  
        }
             
    }
}

let arr = [5,2,4,1]

selection(arr);

console.log(arr)

arr = [2, -1, 3, 4]
selection(arr);
console.log(arr);

arr = [13, -7, 0, 45, 65, -12, 29, 87, 34, 1]
selection(arr);
console.log(arr);

arr = [95, 23, 48, -3, 66, 10, 0, 21, 9, 37]
selection(arr);
console.log(arr);

arr = [100, 99, 98, 97, 96, 95, 94, 93, 92]
selection(arr);
console.log(arr);

arr = [-50, 25, 33, 18, 0, -9, 40, 11, -21, 54]
selection(arr);
console.log(arr);

arr = [9, 15, 16, 8, 4, -4, 2, 0, 20, 5, 6]
selection(arr);
console.log(arr);


arr = [9,1,2,3,4,5];
selection(arr);
console.log(arr);