/**
 * Problem Statement:
Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same. Then return the number of unique elements in nums.


Consider the number of unique elements of nums to be k. To get accepted, you need to do the following things:

Change the array nums such that the first k elements of nums contain the unique elements in the order they were present in nums initially. The remaining elements of nums are not important, as well as the size of nums. eturn k.

Examples:
Example 1:
Input: nums = [1,1,2]

Output: 2, nums = [1,2,_]

Explanation: Your function should return k = 2, with the first two elements of nums being 1 and 2 respectively. It does not matter what you leave beyond the returned k (hence they are underscores).

Example 2:
Input: nums = [0,0,1,1,1,2,2,3,3,4]

Output: 5, nums = [0,1,2,3,4,_,_,_,_,_]

Explanation: Your function should return k = 5, with the first five elements of nums being 0, 1, 2, 3, and 4 respectively. It does not matter what you leave beyond the returned k (hence they are underscores).

Constraints:
1 ≤ nums.length ≤ 3 * 104

-100 ≤ nums[i] ≤ 100

nums is sorted in non-decreasing order.

Important Points:
Non-decreasing order:

The array is sorted such that elements can stay the same or increase: nums[i] <= nums[i+1].

Examples:

Valid: [1, 1, 2, 3, 3, 5]

Invalid: [3, 2, 1] (this is decreasing).

In-place:

You must modify the given nums array itself.

You are not allowed to use extra arrays for storing the result.
 */


function removeDuplicates(arr=[]){
    let ctr = 0;
    for(let i = 0; i<arr.length; i++){
        if(arr[i] === '_'){break}
        if(arr[i] === arr[i+1]){
            ctr = shiftArrayIndex(i+1, arr, ctr);
            i = i-1;
        }
    }
    return {count: arr.length - ctr, arr}
}

function removeDuplicates(arr=[]){
    let ctr = 0;
    for(let i = 1; i<arr.length; i++){
        
        if(arr[i] !== arr[ctr]){
            ctr++
            arr[ctr]=arr[i];
            
        }
    }
    return {count: ctr, arr: arr.splice(0,ctr)}
}

function shiftArrayIndex(index = 0, arr = [], ctr){
    for(let i = index; i < arr.length-1; i++){
        arr[i] = arr[i+1];
    }
    arr[arr.length-1] = '_';
    ctr++;
    return ctr;
}

let a = [0,0,1,1,1,2,2,3,3,4];
console.log(removeDuplicates(a));

a = [1,1,2];
console.log(removeDuplicates(a));

a = [1, 1, 2, 3, 3, 5];
console.log(removeDuplicates(a));
