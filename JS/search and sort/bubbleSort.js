let arr = [5,2,4,1]

function bubble(arr = []){
    let len =  arr.length;
    let isSwapping = true;
    while(len > -1 && isSwapping){
        isSwapping = false;
        for (let index = 0; index < len; index++) {
            if(arr[index] > arr[index+1]){
                let temp = arr[index];
                arr[index] = arr[index+1];
                arr[index+1] = temp;
                isSwapping = true
            }            
        }
        console.log(len);
        len--;
    }
}

//bubble(arr);

// console.log(arr)

// arr = [2, -1, 3, 4]
// bubble(arr);
// console.log(arr);

// arr = [13, -7, 0, 45, 65, -12, 29, 87, 34, 1]
// bubble(arr);
// console.log(arr);

// arr = [95, 23, 48, -3, 66, 10, 0, 21, 9, 37]
// bubble(arr);
// console.log(arr);

// arr = [100, 99, 98, 97, 96, 95, 94, 93, 92]
// bubble(arr);
// console.log(arr);

// arr = [-50, 25, 33, 18, 0, -9, 40, 11, -21, 54]
// bubble(arr);
// console.log(arr);

// arr = [9, 15, 16, 8, 4, -4, 2, 0, 20, 5, 6]
// bubble(arr);
// console.log(arr);


arr = [9,1,2,3,4,5];
bubble(arr);
console.log(arr);
