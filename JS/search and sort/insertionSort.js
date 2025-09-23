function insertion(arr){

    for (let i = 0; i < arr.length; i++) {
        let ctr = i;
        for (let j = i-1; j > -1; j--) {
            if(arr[ctr] < arr[j]){
                let temp = arr[ctr];
                arr[ctr] = arr[j];
                arr[j] = temp;
                ctr--;
            } else {break;} 
        }
        
    }
}


let arr = [5,2,4,1]

insertion(arr);

console.log(arr)

arr = [2, -1, 3, 4]
insertion(arr);
console.log(arr);

arr = [13, -7, 0, 45, 65, -12, 29, 87, 34, 1]
insertion(arr);
console.log(arr);

arr = [95, 23, 48, -3, 66, 10, 0, 21, 9, 37]
insertion(arr);
console.log(arr);

arr = [100, 99, 98, 97, 96, 95, 94, 93, 92]
insertion(arr);
console.log(arr);

arr = [-50, 25, 33, 18, 0, -9, 40, 11, -21, 54]
insertion(arr);
console.log(arr);

arr = [9, 15, 16, 8, 4, -4, 2, 0, 20, 5, 6]
insertion(arr);
console.log(arr);


arr = [9,1,2,3,4,5];
insertion(arr);
console.log(arr);